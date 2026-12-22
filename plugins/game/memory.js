'use strict'

const html = `<style>*{-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;box-sizing:border-box}.btn{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:12px;min-width:56px;height:52px;display:inline-flex;justify-content:center;align-items:center;font-size:22px;margin:3px;color:#fff;cursor:pointer}.btn:active{transform:scale(.92);background:rgba(255,255,255,.22)}button{background:#2ecc71;border:0;border-radius:10px;padding:10px 18px;font-weight:bold;cursor:pointer}input{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;color:#fff;padding:10px;font-size:16px;text-align:center}</style>
<body style="margin:0;background:transparent;font-family:Arial,sans-serif;color:#eee;touch-action:manipulation">
<div style="width:100%;max-width:620px;margin:auto;padding:16px">
<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:16px;overflow:hidden">
<div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.12);display:flex;justify-content:space-between;align-items:center">
<div><div style="font-size:11px;letter-spacing:1.5px;color:rgba(255,255,255,.45)">SCRLXRD GAMES</div><div style="font-size:21px;font-weight:bold;color:#fff">Memory</div></div>
<div id="hud" style="font-size:16px;font-weight:bold;color:#2ecc71"></div></div>
<div style="padding:18px;text-align:center"><div id="b" style="display:grid;grid-template-columns:repeat(4,64px);gap:8px;justify-content:center"></div></div>
</div></div>
<script>const E=['🐶','🐱','🦊','🐼','🦁','🐸','🐵','🦄'];let deck=E.concat(E).sort(()=>Math.random()-.5),open=[],done=0,moves=0;
const B=document.getElementById('b'),H=document.getElementById('hud');H.textContent='Pasangkan semua';
function draw(){B.innerHTML=deck.map((e,i)=>'<div onclick="flip('+i+')" style="height:64px;border-radius:12px;background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;font-size:30px;cursor:pointer">'+(open.includes(i)||deck[i]===null?e:'❓')+'</div>').join('')}
function flip(i){if(open.includes(i)||deck[i]===null||open.length===2)return;open.push(i);draw();
if(open.length===2){moves++;let a=open[0],b=open[1];
if(deck[a]===deck[b]){setTimeout(()=>{deck[a]=null;deck[b]=null;open=[];done++;H.textContent=done===8?'Selesai! '+moves+' langkah':'Pasangan '+done+'/8';draw()},450)}
else setTimeout(()=>{open=[];draw()},750)}}
draw();</script></body>`

let handler = async (m, { conn }) => {
  const { sendAiRichHtml } = await import('scrlxrd-baileys')
  await sendAiRichHtml(conn, m.chat, html, { text: 'Memory' })
}
handler.help = ['Memory']
handler.tags = ['game']
handler.command = /^(memory|memori)$/i
module.exports = handler
