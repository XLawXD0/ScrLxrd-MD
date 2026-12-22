'use strict'

const html = `<style>*{-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;box-sizing:border-box}.btn{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:12px;min-width:56px;height:52px;display:inline-flex;justify-content:center;align-items:center;font-size:22px;margin:3px;color:#fff;cursor:pointer}.btn:active{transform:scale(.92);background:rgba(255,255,255,.22)}button{background:#2ecc71;border:0;border-radius:10px;padding:10px 18px;font-weight:bold;cursor:pointer}input{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;color:#fff;padding:10px;font-size:16px;text-align:center}</style>
<body style="margin:0;background:transparent;font-family:Arial,sans-serif;color:#eee;touch-action:manipulation">
<div style="width:100%;max-width:620px;margin:auto;padding:16px">
<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:16px;overflow:hidden">
<div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.12);display:flex;justify-content:space-between;align-items:center">
<div><div style="font-size:11px;letter-spacing:1.5px;color:rgba(255,255,255,.45)">SCRLXRD GAMES</div><div style="font-size:21px;font-weight:bold;color:#fff">Pong</div></div>
<div id="hud" style="font-size:16px;font-weight:bold;color:#2ecc71"></div></div>
<div style="padding:18px;text-align:center"><canvas id="c" width="400" height="400" style="width:100%;background:#0f172a;border-radius:12px"></canvas><div><div class="btn" id="u">⬆️</div><div class="btn" id="d">⬇️</div></div></div>
</div></div>
<script>const c=document.getElementById('c'),x=c.getContext('2d'),H=document.getElementById('hud');let py=160,ay=160,bx=200,by=200,vx=4,vy=3,ps=0,as=0,run=false;
H.textContent='Tap untuk main';
function loop(){requestAnimationFrame(loop);x.clearRect(0,0,400,400);x.strokeStyle='rgba(255,255,255,.2)';x.beginPath();x.moveTo(200,0);x.lineTo(200,400);x.stroke();
x.fillStyle='#2ecc71';x.fillRect(14,py,12,80);x.fillStyle='#e74c3c';x.fillRect(374,ay,12,80);
x.fillStyle='#fff';x.beginPath();x.arc(bx,by,9,0,7);x.fill();
if(!run)return;bx+=vx;by+=vy;if(by<9||by>391)vy*=-1;
ay+=Math.max(-3.4,Math.min(3.4,by-(ay+40)));
if(bx<35&&by>py&&by<py+80){vx=Math.abs(vx)*1.05;vy+=(by-(py+40))*.06}
if(bx>365&&by>ay&&by<ay+80)vx=-Math.abs(vx);
if(bx<0){as++;bx=200;by=200;vx=4;H.textContent=ps+' : '+as}
if(bx>400){ps++;bx=200;by=200;vx=-4;H.textContent=ps+' : '+as}}
c.addEventListener('pointerdown',e=>{run=true;let r=c.getBoundingClientRect();py=Math.max(0,Math.min(320,(e.clientY-r.top)/r.height*400-40))});
c.addEventListener('pointermove',e=>{let r=c.getBoundingClientRect();py=Math.max(0,Math.min(320,(e.clientY-r.top)/r.height*400-40))});
document.getElementById('u').onclick=()=>py=Math.max(0,py-40);document.getElementById('d').onclick=()=>py=Math.min(320,py+40);loop();</script></body>`

let handler = async (m, { conn }) => {
  const { sendAiRichHtml } = await import('scrlxrd-baileys')
  await sendAiRichHtml(conn, m.chat, html, { text: 'Pong' })
}
handler.help = ['Pong']
handler.tags = ['game']
handler.command = /^(pong)$/i
module.exports = handler
