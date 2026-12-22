'use strict'

const html = `<style>*{-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;box-sizing:border-box}.btn{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:12px;min-width:56px;height:52px;display:inline-flex;justify-content:center;align-items:center;font-size:22px;margin:3px;color:#fff;cursor:pointer}.btn:active{transform:scale(.92);background:rgba(255,255,255,.22)}button{background:#2ecc71;border:0;border-radius:10px;padding:10px 18px;font-weight:bold;cursor:pointer}input{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;color:#fff;padding:10px;font-size:16px;text-align:center}</style>
<body style="margin:0;background:transparent;font-family:Arial,sans-serif;color:#eee;touch-action:manipulation">
<div style="width:100%;max-width:620px;margin:auto;padding:16px">
<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:16px;overflow:hidden">
<div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.12);display:flex;justify-content:space-between;align-items:center">
<div><div style="font-size:11px;letter-spacing:1.5px;color:rgba(255,255,255,.45)">SCRLXRD GAMES</div><div style="font-size:21px;font-weight:bold;color:#fff">Breakout</div></div>
<div id="hud" style="font-size:16px;font-weight:bold;color:#2ecc71"></div></div>
<div style="padding:18px;text-align:center"><canvas id="c" width="400" height="420" style="width:100%;background:#0f172a;border-radius:12px"></canvas><div><div class="btn" id="l">⬅️</div><div class="btn" id="r">➡️</div></div></div>
</div></div>
<script>const c=document.getElementById('c'),x=c.getContext('2d'),H=document.getElementById('hud');let px=160,bx=200,by=300,vx=3,vy=-4,sc=0,run=false;
let br=[];function reset(){br=[];for(let r=0;r<5;r++)for(let i=0;i<8;i++)br.push({x:8+i*49,y:30+r*24,on:1});sc=0;bx=200;by=300;vy=-4}
reset();H.textContent='Tap untuk main';
function loop(){requestAnimationFrame(loop);x.clearRect(0,0,400,420);br.forEach(b=>{if(b.on){x.fillStyle='hsl('+(b.y*3)+',80%,55%)';x.fillRect(b.x,b.y,44,18)}});
x.fillStyle='#fff';x.fillRect(px,395,80,12);x.beginPath();x.arc(bx,by,8,0,7);x.fillStyle='#2ecc71';x.fill();
if(!run)return;bx+=vx;by+=vy;if(bx<8||bx>392)vx*=-1;if(by<8)vy*=-1;
if(by>387&&bx>px&&bx<px+80)vy=-Math.abs(vy);
br.forEach(b=>{if(b.on&&bx>b.x&&bx<b.x+44&&by>b.y&&by<b.y+18){b.on=0;vy*=-1;sc+=10;H.textContent='Skor '+sc}});
if(by>420){run=false;H.textContent='Game Over • Skor '+sc;reset()}
if(br.every(b=>!b.on)){run=false;H.textContent='Menang! Skor '+sc;reset()}}
c.addEventListener('pointerdown',e=>{run=true;let r=c.getBoundingClientRect();px=Math.max(0,Math.min(320,(e.clientX-r.left)/r.width*400-40))});
c.addEventListener('pointermove',e=>{let r=c.getBoundingClientRect();px=Math.max(0,Math.min(320,(e.clientX-r.left)/r.width*400-40))});
document.getElementById('l').onclick=()=>px=Math.max(0,px-40);document.getElementById('r').onclick=()=>px=Math.min(320,px+40);loop();</script></body>`

let handler = async (m, { conn }) => {
  const { sendAiRichHtml } = await import('scrlxrd-baileys')
  await sendAiRichHtml(conn, m.chat, html, { text: 'Breakout' })
}
handler.help = ['Breakout']
handler.tags = ['game']
handler.command = /^(breakout)$/i
module.exports = handler
