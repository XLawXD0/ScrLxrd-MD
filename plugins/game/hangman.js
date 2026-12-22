'use strict'

const html = `<style>*{-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;box-sizing:border-box}.btn{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:12px;min-width:56px;height:52px;display:inline-flex;justify-content:center;align-items:center;font-size:22px;margin:3px;color:#fff;cursor:pointer}.btn:active{transform:scale(.92);background:rgba(255,255,255,.22)}button{background:#2ecc71;border:0;border-radius:10px;padding:10px 18px;font-weight:bold;cursor:pointer}input{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;color:#fff;padding:10px;font-size:16px;text-align:center}</style>
<body style="margin:0;background:transparent;font-family:Arial,sans-serif;color:#eee;touch-action:manipulation">
<div style="width:100%;max-width:620px;margin:auto;padding:16px">
<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:16px;overflow:hidden">
<div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.12);display:flex;justify-content:space-between;align-items:center">
<div><div style="font-size:11px;letter-spacing:1.5px;color:rgba(255,255,255,.45)">SCRLXRD GAMES</div><div style="font-size:21px;font-weight:bold;color:#fff">Hangman</div></div>
<div id="hud" style="font-size:16px;font-weight:bold;color:#2ecc71"></div></div>
<div style="padding:18px;text-align:center"><div id="word" style="font-size:34px;letter-spacing:8px;font-weight:bold"></div><div id="keys" style="margin-top:16px"></div></div>
</div></div>
<script>const W=['KUCING','GAJAH','PISANG','SEPEDA','GUNUNG','PANTAI','BINTANG','MANGGA','KERETA','HARIMAU'];
const ans=W[Math.floor(Math.random()*W.length)];let got=new Set(),wrong=0;
const H=document.getElementById('hud'),WD=document.getElementById('word'),K=document.getElementById('keys');
function draw(){WD.textContent=ans.split('').map(ch=>got.has(ch)?ch:'_').join(' ');
H.textContent='❤️'.repeat(6-wrong);
if(ans.split('').every(ch=>got.has(ch)))H.textContent='Menang! 🎉';
if(wrong>=6){WD.textContent=ans;H.textContent='Game Over'}}
K.innerHTML='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(ch=>'<div class="btn" style="min-width:42px;height:42px;font-size:16px" onclick="pick(this,\''+ch+'\')">'+ch+'</div>').join('');
function pick(el,ch){if(el.style.opacity||wrong>=6)return;el.style.opacity=.25;
if(ans.includes(ch))got.add(ch);else wrong++;draw()}
draw();</script></body>`

let handler = async (m, { conn }) => {
  const { sendAiRichHtml } = await import('scrlxrd-baileys')
  await sendAiRichHtml(conn, m.chat, html, { text: 'Hangman' })
}
handler.help = ['Hangman']
handler.tags = ['game']
handler.command = /^(hangman|gantung)$/i
module.exports = handler
