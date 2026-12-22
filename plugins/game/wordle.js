'use strict'

const html = `<style>*{-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;box-sizing:border-box}.btn{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:12px;min-width:56px;height:52px;display:inline-flex;justify-content:center;align-items:center;font-size:22px;margin:3px;color:#fff;cursor:pointer}.btn:active{transform:scale(.92);background:rgba(255,255,255,.22)}button{background:#2ecc71;border:0;border-radius:10px;padding:10px 18px;font-weight:bold;cursor:pointer}input{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;color:#fff;padding:10px;font-size:16px;text-align:center}</style>
<body style="margin:0;background:transparent;font-family:Arial,sans-serif;color:#eee;touch-action:manipulation">
<div style="width:100%;max-width:620px;margin:auto;padding:16px">
<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:16px;overflow:hidden">
<div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.12);display:flex;justify-content:space-between;align-items:center">
<div><div style="font-size:11px;letter-spacing:1.5px;color:rgba(255,255,255,.45)">SCRLXRD GAMES</div><div style="font-size:21px;font-weight:bold;color:#fff">Wordle</div></div>
<div id="hud" style="font-size:16px;font-weight:bold;color:#2ecc71"></div></div>
<div style="padding:18px;text-align:center"><div id="rows"></div><div style="margin-top:12px"><input id="in" maxlength="5" placeholder="5 huruf" style="text-transform:uppercase;width:140px"> <button onclick="guess()">Tebak</button></div></div>
</div></div>
<script>const W=['BUKU?','MAKAN','MINUM','KOPI?','HUJAN','BULAN','PAGI?','SORE?','MALAM','CINTA','RINDU','SENJA','PULAU','LAUT?','GUNUNG'.slice(0,5),'BUNGA','DAUN?','AKAR?','BATU?','PASIR'].map(w=>w.replace('?','A'));
const ans=W[Math.floor(Math.random()*W.length)];let tries=0;const R=document.getElementById('rows'),H=document.getElementById('hud');H.textContent='6 kesempatan';
function guess(){let v=document.getElementById('in').value.toUpperCase().trim();if(v.length!==5||tries>=6)return;tries++;
R.innerHTML+='<div style="display:flex;gap:5px;justify-content:center;margin:4px">'+v.split('').map((ch,i)=>'<div style="width:46px;height:46px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:bold;background:'+(ch===ans[i]?'#2ecc71':ans.includes(ch)?'#f1c40f':'rgba(255,255,255,.15)')+'">'+ch+'</div>').join('')+'</div>';
document.getElementById('in').value='';
if(v===ans)H.textContent='Benar! 🎉';else if(tries>=6)H.textContent='Jawabannya '+ans}</script></body>`

let handler = async (m, { conn }) => {
  const { sendAiRichHtml } = await import('scrlxrd-baileys')
  await sendAiRichHtml(conn, m.chat, html, { text: 'Wordle' })
}
handler.help = ['Wordle']
handler.tags = ['game']
handler.command = /^(wordle)$/i
module.exports = handler
