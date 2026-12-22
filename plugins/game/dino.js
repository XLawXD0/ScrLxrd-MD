'use strict'

const html = `<style>*{-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;box-sizing:border-box}.btn{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:12px;min-width:56px;height:52px;display:inline-flex;justify-content:center;align-items:center;font-size:22px;margin:3px;color:#fff;cursor:pointer}.btn:active{transform:scale(.92);background:rgba(255,255,255,.22)}button{background:#2ecc71;border:0;border-radius:10px;padding:10px 18px;font-weight:bold;cursor:pointer}input{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;color:#fff;padding:10px;font-size:16px;text-align:center}</style>
<body style="margin:0;background:transparent;font-family:Arial,sans-serif;color:#eee;touch-action:manipulation">
<div style="width:100%;max-width:620px;margin:auto;padding:16px">
<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:16px;overflow:hidden">
<div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.12);display:flex;justify-content:space-between;align-items:center">
<div><div style="font-size:11px;letter-spacing:1.5px;color:rgba(255,255,255,.45)">SCRLXRD GAMES</div><div style="font-size:21px;font-weight:bold;color:#fff">Dino Run</div></div>
<div id="hud" style="font-size:16px;font-weight:bold;color:#2ecc71"></div></div>
<div style="padding:18px;text-align:center"><canvas id="c" width="400" height="260" style="width:100%;background:linear-gradient(#1e3a5f,#0f172a);border-radius:12px"></canvas><div style="margin-top:8px;color:#aaa">Tap untuk lompat</div></div>
</div></div>
<script>const c=document.getElementById('c'),x=c.getContext('2d'),H=document.getElementById('hud');let y=190,v=0,obs=[],sc=0,run=false,frame=0;
function reset(){y=190;v=0;obs=[];sc=0;frame=0;H.textContent='Tap untuk main'}reset();
function loop(){requestAnimationFrame(loop);x.clearRect(0,0,400,260);x.fillStyle='rgba(255,255,255,.25)';x.fillRect(0,228,400,3);
x.font='42px Arial';x.fillText('🦖',40,y);obs.forEach(o=>x.fillText('🌵',o,228));
if(!run)return;frame++;v+=.7;y+=v;if(y>190){y=190;v=0}
if(frame%85===0)obs.push(410);
obs=obs.map(o=>o-4.5).filter(o=>o>-50);sc++;if(sc%10===0)H.textContent='Skor '+(sc/10);
if(obs.some(o=>o>45&&o<85&&y>150)){run=false;H.textContent='Game Over • Skor '+Math.floor(sc/10)}}
c.addEventListener('pointerdown',()=>{if(!run){reset();run=true}if(y>=190)v=-13});loop();</script></body>`

let handler = async (m, { conn }) => {
  const { sendAiRichHtml } = await import('scrlxrd-baileys')
  await sendAiRichHtml(conn, m.chat, html, { text: 'Dino Run' })
}
handler.help = ['Dino Run']
handler.tags = ['game']
handler.command = /^(dino|dinorun)$/i
module.exports = handler
