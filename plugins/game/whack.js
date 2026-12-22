'use strict'

const html = `<style>*{-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;box-sizing:border-box}.btn{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:12px;min-width:56px;height:52px;display:inline-flex;justify-content:center;align-items:center;font-size:22px;margin:3px;color:#fff;cursor:pointer}.btn:active{transform:scale(.92);background:rgba(255,255,255,.22)}button{background:#2ecc71;border:0;border-radius:10px;padding:10px 18px;font-weight:bold;cursor:pointer}input{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;color:#fff;padding:10px;font-size:16px;text-align:center}</style>
<body style="margin:0;background:transparent;font-family:Arial,sans-serif;color:#eee;touch-action:manipulation">
<div style="width:100%;max-width:620px;margin:auto;padding:16px">
<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:16px;overflow:hidden">
<div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.12);display:flex;justify-content:space-between;align-items:center">
<div><div style="font-size:11px;letter-spacing:1.5px;color:rgba(255,255,255,.45)">SCRLXRD GAMES</div><div style="font-size:21px;font-weight:bold;color:#fff">Whack a Mole</div></div>
<div id="hud" style="font-size:16px;font-weight:bold;color:#2ecc71"></div></div>
<div style="padding:18px;text-align:center"><div id="b" style="display:grid;grid-template-columns:repeat(3,84px);gap:10px;justify-content:center"></div><div style="margin-top:14px"><button onclick="start()">Mulai</button></div></div>
</div></div>
<script>let mole=-1,sc=0,time=0,timer=null;const B=document.getElementById('b'),H=document.getElementById('hud');
function draw(){B.innerHTML=Array.from({length:9},(_,i)=>'<div onclick="hit('+i+')" style="height:84px;border-radius:16px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;font-size:44px;cursor:pointer">'+(i===mole?'🐹':'🕳️')+'</div>').join('')}
function start(){sc=0;time=30;clearInterval(timer);
timer=setInterval(()=>{time--;mole=Math.floor(Math.random()*9);H.textContent='Skor '+sc+' • '+time+'d';draw();
if(time<=0){clearInterval(timer);mole=-1;H.textContent='Selesai! Skor '+sc;draw()}},700)}
function hit(i){if(i===mole){sc++;mole=-1;H.textContent='Skor '+sc+' • '+time+'d';draw()}}
draw();</script></body>`

let handler = async (m, { conn }) => {
  const { sendAiRichHtml } = await import('scrlxrd-baileys')
  await sendAiRichHtml(conn, m.chat, html, { text: 'Whack a Mole' })
}
handler.help = ['Whack a Mole']
handler.tags = ['game']
handler.command = /^(whack|whackamole|pukul)$/i
module.exports = handler
