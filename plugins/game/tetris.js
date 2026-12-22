'use strict'

const html = `<style>*{-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;box-sizing:border-box}.btn{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:12px;min-width:56px;height:52px;display:inline-flex;justify-content:center;align-items:center;font-size:22px;margin:3px;color:#fff;cursor:pointer}.btn:active{transform:scale(.92);background:rgba(255,255,255,.22)}button{background:#2ecc71;border:0;border-radius:10px;padding:10px 18px;font-weight:bold;cursor:pointer}input{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;color:#fff;padding:10px;font-size:16px;text-align:center}</style>
<body style="margin:0;background:transparent;font-family:Arial,sans-serif;color:#eee;touch-action:manipulation">
<div style="width:100%;max-width:620px;margin:auto;padding:16px">
<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:16px;overflow:hidden">
<div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.12);display:flex;justify-content:space-between;align-items:center">
<div><div style="font-size:11px;letter-spacing:1.5px;color:rgba(255,255,255,.45)">SCRLXRD GAMES</div><div style="font-size:21px;font-weight:bold;color:#fff">Tetris</div></div>
<div id="hud" style="font-size:16px;font-weight:bold;color:#2ecc71"></div></div>
<div style="padding:18px;text-align:center"><canvas id="c" width="200" height="400" style="width:55%;background:#0f172a;border-radius:12px"></canvas><div><div class="btn" onclick="mv(-1)">⬅️</div><div class="btn" onclick="rot()">🔄</div><div class="btn" onclick="mv(1)">➡️</div><div class="btn" onclick="drop()">⬇️</div></div></div>
</div></div>
<script>const c=document.getElementById('c'),x=c.getContext('2d'),H=document.getElementById('hud');
const SH=[[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]],[[0,1,1],[1,1,0]],[[1,1,0],[0,1,1]]];
let bd=Array.from({length:20},()=>Array(10).fill(0)),cur,px,py,sc=0,tick=0;
function spawn(){cur=SH[Math.floor(Math.random()*7)];px=3;py=0;if(hit(px,py,cur)){bd=Array.from({length:20},()=>Array(10).fill(0));sc=0}}
function hit(nx,ny,s){return s.some((r,j)=>r.some((v,i)=>v&&(nx+i<0||nx+i>9||ny+j>19||(ny+j>=0&&bd[ny+j][nx+i]))))}
function lock(){cur.forEach((r,j)=>r.forEach((v,i)=>{if(v&&py+j>=0)bd[py+j][px+i]=1}));
bd=bd.filter(r=>r.some(v=>!v));let n=20-bd.length;sc+=n*100;while(bd.length<20)bd.unshift(Array(10).fill(0));spawn()}
function mv(d){if(!hit(px+d,py,cur))px+=d;draw()}
function rot(){let s=cur[0].map((_,i)=>cur.map(r=>r[i]).reverse());if(!hit(px,py,s))cur=s;draw()}
function drop(){while(!hit(px,py+1,cur))py++;lock();draw()}
function draw(){x.clearRect(0,0,200,400);bd.forEach((r,j)=>r.forEach((v,i)=>{if(v){x.fillStyle='#358fff';x.fillRect(i*20+1,j*20+1,18,18)}}));
cur.forEach((r,j)=>r.forEach((v,i)=>{if(v){x.fillStyle='#2ecc71';x.fillRect((px+i)*20+1,(py+j)*20+1,18,18)}}));H.textContent='Skor '+sc}
spawn();draw();setInterval(()=>{if(hit(px,py+1,cur))lock();else py++;draw()},650);</script></body>`

let handler = async (m, { conn }) => {
  const { sendAiRichHtml } = await import('scrlxrd-baileys')
  await sendAiRichHtml(conn, m.chat, html, { text: 'Tetris' })
}
handler.help = ['Tetris']
handler.tags = ['game']
handler.command = /^(tetris)$/i
module.exports = handler
