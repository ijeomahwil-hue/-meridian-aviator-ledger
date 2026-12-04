const express = require('express');
const path = require('path');
const app = express();
app.use(express.json({limit:'100kb'}));
app.use(express.static(path.join(__dirname, 'public')));
app.post('/api/send-analysis', async (req, res) => {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return res.status(500).json({error:'Server is missing TELEGRAM_BOT_TOKEN. Add it in Render Environment.'});
  const {chatId, rounds} = req.body || {};
  if (!chatId || !Array.isArray(rounds) || rounds.length === 0)
    return res.status(400).json({error:'A Telegram Chat ID and at least one recorded round are required.'});
  const values = rounds.map(r => Number(r.value)).filter(v => Number.isFinite(v) && v >= 1);
  if (!values.length) return res.status(400).json({error:'No valid recorded multipliers were supplied.'});
  const avg = values.reduce((a,b)=>a+b,0)/values.length;
  const high = Math.max(...values);
  const below2 = values.filter(v=>v<2).length;
  const message = [
    '📊 Meridian Ledger — Aviator session analysis',
    `Rounds recorded: ${values.length}`,
    `Historical average: ${avg.toFixed(2)}x`,
    `Highest recorded: ${high.toFixed(2)}x`,
    `Below 2.00x: ${below2} (${(below2/values.length*100).toFixed(1)}%)`,
    '',
    'Note: Aviator outcomes are random. This is a historical summary, not a prediction.'
  ].join('\n');
  try {
    const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({chat_id:chatId, text:message})
    });
    const result = await tg.json();
    if (!tg.ok || !result.ok) return res.status(502).json({error:result.description || 'Telegram rejected the message. Check the Chat ID and ensure you started the bot.'});
    return res.json({ok:true});
  } catch (err) {
    return res.status(502).json({error:'Could not reach Telegram. Please try again.'});
  }
});
const port = process.env.PORT || 10000;
app.listen(port, '0.0.0.0', () => console.log(`Meridian Ledger listening on ${port}`));
