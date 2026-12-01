$ErrorActionPreference='Stop'
$tokenSecure=Read-Host 'Paste BotFather token (input hidden)' -AsSecureString
$ptr=[Runtime.InteropServices.Marshal]::SecureStringToBSTR($tokenSecure)
try {
  $token=[Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr)
  $hookPath=Join-Path $PSScriptRoot '.wrangler\telegram-webhook-secret.txt'
  $hookSecret=(Get-Content -LiteralPath $hookPath -Raw).Trim()
  $body=@{url='https://mindo56nvk.kulidayrik.workers.dev/tg/webhook';secret_token=$hookSecret;allowed_updates=@('message','edited_message')}|ConvertTo-Json -Compress
  Invoke-RestMethod -Method Post -Uri "https://api.telegram.org/bot$token/setWebhook" -ContentType 'application/json' -Body $body | ConvertTo-Json -Compress
} finally {
  [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr)
  Remove-Variable token,tokenSecure,hookSecret -ErrorAction SilentlyContinue
}
