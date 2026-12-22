'use strict'

const html = `<style>*{-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;box-sizing:border-box}.btn{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:12px;min-width:56px;height:52px;display:inline-flex;justify-content:center;align-items:center;font-size:22px;margin:3px;color:#fff;cursor:pointer}.btn:active{transform:scale(.92);background:rgba(255,255,255,.22)}button{background:#2ecc71;border:0;border-radius:10px;padding:10px 18px;font-weight:bold;cursor:pointer}input{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;color:#fff;padding:10px;font-size:16px;text-align:center}</style>
<body style="margin:0;background:transparent;font-family:Arial,sans-serif;color:#eee;touch-action:manipulation">
<div style="width:100%;max-width:620px;margin:auto;padding:16px">
<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:16px;overflow:hidden">
<div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.12);display:flex;justify-content:space-between;align-items:center">
<div><div style="font-size:11px;letter-spacing:1.5px;color:rgba(255,255,255,.45)">SCRLXRD GAMES</div><div style="font-size:21px;font-weight:bold;color:#fff">Minesweeper</div></div>
<div id="hud" style="font-size:16px;font-weight:bold;color:#2ecc71"></div></div>
<div style="padding:18px;text-align:center"><div id="b" style="display:grid;grid-template-columns:repeat(8,42px);gap:3px;justify-content:center"></div></div>
</div></div>
<script>let mines=new Set();while(mines.size<10)mines.add(Math.floor(Math.random()*64));
let open=new Set(),over=false;const B=document.getElementById('b'),H=document.getElementById('hud');H.textContent='Hindari 10 ranjau';
function near(i){let n=0,r=Math.floor(i/8),c=i%8;for(let dr=-1;dr<2;dr++)for(let dc=-1;dc<2;dc++){let rr=r+dr,cc=c+dc;if(rr>=0&&rr<8&&cc>=0&&cc<8&&mines.has(rr*8+cc))n++}return n}
function draw(){B.innerHTML=Array.from({length:64},(_,i)=>{let t=open.has(i)?(mines.has(i)?'💣':(near(i)||'')):'';
return '<div onclick="tap('+i+')" style="height:42px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:bold;cursor:pointer;background:'+(open.has(i)?'rgba(255,255,255,.16)':'rgba(255,255,255,.07)')+'">'+t+'</div>'}).join('')}
function tap(i){if(over||open.has(i))return;open.add(i);
if(mines.has(i)){over=true;mines.forEach(m=>open.add(m));H.textContent='Boom! Game Over'}
else if(open.size===54){over=true;H.textContent='Menang! 🎉'}draw()}
draw();</script></body>`

let handler = async (m, { conn }) => {
  const { sendAiRichHtml } = await import('scrlxrd-baileys')
  await sendAiRichHtml(conn, m.chat, html, { text: 'Minesweeper' })
}
handler.help = ['Minesweeper']
handler.tags = ['game']
handler.command = /^(minesweeper|ranjau|mines)$/i
module.exports = handler
