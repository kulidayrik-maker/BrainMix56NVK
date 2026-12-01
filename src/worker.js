export {Game} from './game.js';
import {onRequest} from './api.js';
import {handleIdeasBot} from './ideas-bot.js';
export default {
  async fetch(request, env) {
    const u = new URL(request.url);
    if (u.pathname.startsWith('/tg/')) return handleIdeasBot(request, env, u);
    if (u.pathname.startsWith('/api/'))
      return onRequest({request, env, params: {path: u.pathname.slice(5).split('/')}});
    return env.ASSETS.fetch(request);
  }
};
