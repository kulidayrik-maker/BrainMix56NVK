const CONTEXT = `Проєкт Mindo — навчальна гра для 5-А НВК №56. Є Live-вікторини й режими (класика, команди, гонка, пограбування, втеча від робота, заморозка, король гори, ялинка, сніжки), предмети з окремими островами та вчителями, острівні подарунки/цукерки, магазин аватарів з одягом/питомцями/аурами, мідкоїни M, щоденні нагороди, рейтинги, боси, завдання дня. Нові ідеї мають пасувати до навчання, бути безкоштовними для учнів і без азартних покупок за реальні гроші.`;
const MAX_IDEAS = 200;
const enc = new TextEncoder();
const json = (body, status=200) => new Response(JSON.stringify(body), {status,headers:{'content-type':'application/json; charset=utf-8'}});
const esc = s => String(s||'').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));

async function telegram(env, method, data) {
  if (!env.TG_TOKEN) throw new Error('TG_TOKEN is not configured');
  const res = await fetch(`https://api.telegram.org/bot${env.TG_TOKEN}/${method}`, {method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)});
  if (!res.ok) throw new Error(`Telegram API ${method} failed: ${res.status}`);
  return res.json();
}
async function reply(env, chat, text, messageId) {
  return telegram(env,'sendMessage',{chat_id:chat,text,parse_mode:'HTML',...(messageId?{reply_parameters:{message_id:messageId}}:{})});
}
async function readIdeas(env) { return JSON.parse(await env.BM.get('idea-bot:queue')||'[]'); }
async function saveIdea(env, idea) { const list=await readIdeas(env);list.unshift(idea);await env.BM.put('idea-bot:queue',JSON.stringify(list.slice(0,MAX_IDEAS))); }

function decide(text, queue) {
  const idea=text.replace(/^\s*(?:\/idea(?:@\w+)?|ідея)\s*/i,'').trim();
  if (idea.length<8) return {ok:false,answer:'Напиши ідею трохи докладніше — хоча б одним реченням.'};
  if (idea.length>700) return {ok:false,answer:'Скороти ідею до 700 символів, будь ласка.'};
  const norm=idea.toLocaleLowerCase('uk');
  if(queue.some(x=>x.text.toLocaleLowerCase('uk')===norm))return {ok:false,answer:'Ця ідея вже є у списку. Запропонуй інше покращення 🙂'};
  const relevant=/(mindo|гра|ігри|віктор|live|урок|навчан|предмет|острів|остров|нагород|мідкоїн|монет|питом|одяг|аватар|учител|учнів|рейтинг|бос|сніж|режим|магазин|анім|питань|клас)/i.test(norm);
  if(!relevant)return {ok:false,answer:'Вибач, ця ідея поки не схожа на покращення Mindo. Придумай щось для гри, уроків або островів 🙂'};
  return {ok:true,text:idea,answer:'Твоя ідея для Mindo мені сподобалася! Я додав її до списку пропозицій для Codex. Коли він підхопить її в роботі, ти отримаєш відповідь тут ✨'};
}

export async function handleIdeasBot(request, env, url) {
  if (!env.BM) return json({error:'KV binding BM is not configured'},503);
  if (url.pathname==='/tg/ideas') {
    const key=url.searchParams.get('key')||'';
    if(!env.IDEA_REVIEW_KEY||key!==env.IDEA_REVIEW_KEY)return json({error:'Unauthorized'},401);
    return json({context:CONTEXT,ideas:await readIdeas(env)});
  }
  if(url.pathname!=='/tg/webhook'||request.method!=='POST')return json({error:'Not found'},404);
  const supplied=request.headers.get('X-Telegram-Bot-Api-Secret-Token')||'';
  if(!env.TG_WEBHOOK_SECRET||supplied!==env.TG_WEBHOOK_SECRET)return json({error:'Unauthorized'},401);
  const update=await request.json().catch(()=>null),msg=update?.message||update?.edited_message;
  if(!msg?.text)return json({ok:true});
  const text=msg.text.trim(),chat=msg.chat?.id,user=msg.from;
  if(!chat||!user||user.is_bot)return json({ok:true});
  const command=text.split(/\s/,1)[0].split('@')[0].toLowerCase();
  if(command==='/start'||command==='/help'){
    await reply(env,chat,`Привіт, @${esc(user.username||user.first_name||'друже')}! Я збираю ідеї для Mindo.\n\nНадішли <code>/idea твоя ідея</code> — перевірю її, відповім у цій групі та збережу доречні пропозиції для Codex.\n\nВласник може надіслати оголошення командою <code>/updatetext текст</code>.\n\n${esc(CONTEXT)}`,msg.message_id);return json({ok:true});
  }
  if(command==='/ideas'){
    const ideas=await readIdeas(env),items=ideas.slice(0,8).map((x,i)=>`${i+1}. ${esc(x.text)} — @${esc(x.username||x.name)}`).join('\n');
    await reply(env,chat,ideas.length?`Останні ідеї для Mindo:\n${items}`:'Поки що ідей немає. Напиши /idea і свою пропозицію.',msg.message_id);return json({ok:true});
  }
  if(command==='/updatetext'){
    if(String(user.id)!==String(env.TG_OWNER_ID)){await reply(env,chat,'Ця команда доступна лише власнику бота.',msg.message_id);return json({ok:true})}
    const announcement=text.replace(/^\/updatetext(?:@\w+)?\s*/i,'').trim();
    if(!announcement){await reply(env,chat,'Використання: <code>/updatetext текст оголошення</code>',msg.message_id);return json({ok:true})}
    if(announcement.length>3500){await reply(env,chat,'Скороти оголошення до 3500 символів.',msg.message_id);return json({ok:true})}
    const group=await env.BM.get('idea-bot:target-group');
    if(!group){await reply(env,chat,'Спочатку надішли в потрібній групі хоча б одну ідею командою <code>/idea текст</code> — так я збережу адресу групи.',msg.message_id);return json({ok:true})}
    await telegram(env,'sendMessage',{chat_id:group,text:`📢 Оновлення Mindo\n\n${announcement}`});
    await reply(env,chat,'✅ Повідомлення надіслано в групу з ідеями.',msg.message_id);return json({ok:true});
  }
  if(command!=='/idea'&&!/^ідея\b/i.test(text))return json({ok:true});
  if(['group','supergroup'].includes(msg.chat.type))await env.BM.put('idea-bot:target-group',String(chat));
  const queue=await readIdeas(env),result=decide(text,queue),tag=user.username?`@${esc(user.username)}`:esc(user.first_name||'друже');
  if(result.ok){await saveIdea(env,{id:update.update_id,text:result.text,username:user.username||'',name:user.first_name||'',userId:user.id,chatId:chat,createdAt:new Date().toISOString()});await reply(env,chat,`Привіт, ${tag}! ${result.answer}`,msg.message_id);if(env.TG_OWNER_ID)await reply(env,env.TG_OWNER_ID,`💡 Нова ідея для Mindo від ${tag}:\n${esc(result.text)}\n\nКонтекст проєкту: ${esc(CONTEXT)}`)}
  else await reply(env,chat,`Привіт, ${tag}! ${result.answer}`,msg.message_id);
  return json({ok:true});
}
