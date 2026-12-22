'use strict'

const html = `<style>*{-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;box-sizing:border-box}.btn{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:12px;min-width:56px;height:52px;display:inline-flex;justify-content:center;align-items:center;font-size:22px;margin:3px;color:#fff;cursor:pointer}.btn:active{transform:scale(.92);background:rgba(255,255,255,.22)}button{background:#2ecc71;border:0;border-radius:10px;padding:10px 18px;font-weight:bold;cursor:pointer}input{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;color:#fff;padding:10px;font-size:16px;text-align:center}</style>
<body style="margin:0;background:transparent;font-family:Arial,sans-serif;color:#eee;touch-action:manipulation">
<div style="width:100%;max-width:620px;margin:auto;padding:16px">
<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:16px;overflow:hidden">
<div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.12);display:flex;justify-content:space-between;align-items:center">
<div><div style="font-size:11px;letter-spacing:1.5px;color:rgba(255,255,255,.45)">SCRLXRD GAMES</div><div style="font-size:21px;font-weight:bold;color:#fff">Suit</div></div>
<div id="hud" style="font-size:16px;font-weight:bold;color:#2ecc71"></div></div>
<div style="padding:18px;text-align:center"><div style="font-size:64px" id="vs">✊ 🤖</div><div style="margin-top:16px"><div class="btn" onclick="play(0)">✊</div><div class="btn" onclick="play(1)">✋</div><div class="btn" onclick="play(2)">✌️</div></div><div style="color:#aaa;margin-top:8px">Batu • Kertas • Gunting</div></div>
</div></div>
<script>const E=['✊','✋','✌️'];let ps=0,bs=0;const H=document.getElementById('hud'),V=document.getElementById('vs');
H.textContent='0 : 0';
function play(p){let b=Math.floor(Math.random()*3);V.textContent=E[p]+' '+E[b];
if(p===b)H.textContent='Seri • '+ps+' : '+bs;
else if((p-b+3)%3===1){ps++;H.textContent='Kamu menang • '+ps+' : '+bs}
else{bs++;H.textContent='Bot menang • '+ps+' : '+bs}}</script></body>`

let handler = async (m, { conn }) => {
  const { sendAiRichHtml } = await import('scrlxrd-baileys')
  await sendAiRichHtml(conn, m.chat, html, { text: 'Suit' })
}
handler.help = ['Suit']
handler.tags = ['game']
handler.command = /^(suit|suisut)$/i
module.exports = handler
