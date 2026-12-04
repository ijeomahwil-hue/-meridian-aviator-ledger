MERIDIAN LEDGER — RENDER VERSION

Repository files:
- server.js
- package.json
- public/index.html

Render Web Service settings:
- Runtime: Node
- Build Command: npm install
- Start Command: npm start

After creating the service, open its Environment settings and add:
Key: TELEGRAM_BOT_TOKEN
Value: your BotFather token

Never put the token in public HTML, GitHub, or a chat message.
Save the environment variable and redeploy.

Use the Telegram bot's numeric chat ID in the dashboard after you have sent /start to the bot.

This app records completed multipliers locally in the browser and sends a historical summary to Telegram. It does not read live Aviator results or predict future rounds. Outcomes are random.
