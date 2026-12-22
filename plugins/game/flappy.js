'use strict'

const html = `<style>*{-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;box-sizing:border-box}.btn{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:12px;min-width:56px;height:52px;display:inline-flex;justify-content:center;align-items:center;font-size:22px;margin:3px;color:#fff;cursor:pointer}.btn:active{transform:scale(.92);background:rgba(255,255,255,.22)}button{background:#2ecc71;border:0;border-radius:10px;padding:10px 18px;font-weight:bold;cursor:pointer}input{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;color:#fff;padding:10px;font-size:16px;text-align:center}</style>
<body style="margin:0;background:transparent;font-family:Arial,sans-serif;color:#eee;touch-action:manipulation">
<div style="width:100%;max-width:620px;margin:auto;padding:16px">
<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:16px;overflow:hidden">
<div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.12);display:flex;justify-content:space-between;align-items:center">
<div><div style="font-size:11px;letter-spacing:1.5px;color:rgba(255,255,255,.45)">SCRLXRD GAMES</div><div style="font-size:21px;font-weight:bold;color:#fff">Flappy Bird</div></div>
<div id="hud" style="font-size:16px;font-weight:bold;color:#2ecc71"></div></div>
<div style="padding:18px;text-align:center"><canvas id="c" width="400" height="440" style="width:100%;background:linear-gradient(#1e3a5f,#0f172a);border-radius:12px"></canvas><div style="margin-top:8px;color:#aaa">Tap untuk terbang</div></div>
</div></div>
<script>const c=document.getElementById('c'),x=c.getContext('2d'),H=document.getElementById('hud');let y=200,v=0,pipes=[],sc=0,run=false,frame=0;
function reset(){y=200;v=0;pipes=[];sc=0;frame=0;H.textContent='Tap untuk main'}
reset();
function loop(){requestAnimationFrame(loop);x.clearRect(0,0,400,440);
pipes.forEach(p=>{x.fillStyle='#27ae60';x.fillRect(p.x,0,60,p.gap);x.fillRect(p.x,p.gap+130,60,440)});
x.font='34px Arial';x.fillText('🐤',70,y);
if(!run)return;frame++;v+=.45;y+=v;
if(frame%95===0)pipes.push({x:400,gap:40+Math.random()*220});
pipes.forEach(p=>{p.x-=2.6;if(!p.pass&&p.x<50){p.pass=1;sc++;H.textContent='Skor '+sc}
if(p.x<105&&p.x+60>75&&(y-28<p.gap||y>p.gap+130)){run=false;H.textContent='Game Over • Skor '+sc}});
pipes=pipes.filter(p=>p.x>-70);
if(y>440||y<0){run=false;H.textContent='Game Over • Skor '+sc}}
c.addEventListener('pointerdown',()=>{if(!run){reset();run=true}v=-8});loop();</script></body>`

let handler = async (m, { conn }) => {
  const { sendAiRichHtml } = await import('scrlxrd-baileys')
  await sendAiRichHtml(conn, m.chat, html, { text: 'Flappy Bird' })
}
handler.help = ['Flappy Bird']
handler.tags = ['game']
handler.command = /^(flappy|flappybird)$/i
module.exports = handler
