'use strict'

const { sendAiRichHtml } = require('../../lib/airich')

const snakeHtml = `<style>*{-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none} .btn{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:12px;width:60px;height:60px;display:flex;justify-content:center;align-items:center;font-size:28px;margin:4px} .btn:active{transform:scale(.9)}</style>
<body style="margin:0;background:transparent;font-family:Arial,sans-serif;color:#eee;touch-action:manipulation">
<div style="width:100%;max-width:620px;margin:auto;padding:16px;box-sizing:border-box">
<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:16px;overflow:hidden">
<div style="padding:18px 20px;border-bottom:1px solid rgba(255,255,255,.12);display:flex;justify-content:space-between;align-items:center">
<div><div style="font-size:11px;letter-spacing:1.5px;color:rgba(255,255,255,.45)">SCRLXRD GAMES</div><div style="font-size:21px;font-weight:bold;color:#fff">Snake Game</div></div>
<div style="text-align:right"><div id="score" style="font-size:18px;font-weight:bold;color:#fff">00000</div><div id="best" style="font-size:10px;color:rgba(255,255,255,.4)">BEST 00000</div></div></div>
<div style="padding:18px"><canvas id="game" width="400" height="400" style="width:100%;height:auto;aspect-ratio:1/1;background:#0f172a;border-radius:12px;display:block"></canvas>
<div style="margin-top:20px;display:flex;flex-direction:column;align-items:center">
<div style="display:flex;justify-content:center"><div class="btn" id="btnU">⬆️</div></div>
<div style="display:flex;justify-content:center"><div class="btn" id="btnL">⬅️</div><div class="btn" id="btnD">⬇️</div><div class="btn" id="btnR">➡️</div></div>
</div></div></div></div>
<script>
const c=document.getElementById('game'),x=c.getContext('2d'),scoreEl=document.getElementById('score'),bestEl=document.getElementById('best');
const grid=20;let count=0,score=0,best=0,over=true,changing=false;
let snake={x:160,y:160,dx:grid,dy:0,cells:[],max:4},apple={x:80,y:80};
try{best=parseInt(localStorage.getItem('sn_best'))||0}catch(e){}
bestEl.textContent='BEST '+String(best).padStart(5,'0');
function spawn(){let ok=false;while(!ok){apple.x=Math.floor(Math.random()*20)*grid;apple.y=Math.floor(Math.random()*20)*grid;ok=!snake.cells.some(s=>s.x===apple.x&&s.y===apple.y)}}
function overlay(t,s){x.fillStyle='rgba(15,23,42,.85)';x.fillRect(0,0,400,400);x.fillStyle=t==='GAME OVER'?'#e74c3c':'#2ecc71';x.font='bold 36px Arial';x.textAlign='center';x.fillText(t,200,190);x.fillStyle='#ccc';x.font='16px Arial';x.fillText(s,200,225)}
function reset(){if(!over)return;snake={x:160,y:160,dx:grid,dy:0,cells:[],max:4};score=0;scoreEl.textContent='00000';spawn();over=false;changing=false}
function end(){over=true;if(score>best){best=score;try{localStorage.setItem('sn_best',best)}catch(e){}bestEl.textContent='BEST '+String(best).padStart(5,'0')}overlay('GAME OVER','Tap layar untuk mulai')}
function loop(){requestAnimationFrame(loop);if(over)return;if(++count<8)return;count=0;changing=false;
snake.x+=snake.dx;snake.y+=snake.dy;
if(snake.x<0||snake.x>=400||snake.y<0||snake.y>=400)return end();
snake.cells.unshift({x:snake.x,y:snake.y});
if(snake.x===apple.x&&snake.y===apple.y){snake.max++;score+=10;scoreEl.textContent=String(score).padStart(5,'0');spawn()}
if(snake.cells.length>snake.max)snake.cells.pop();
for(let i=1;i<snake.cells.length;i++)if(snake.x===snake.cells[i].x&&snake.y===snake.cells[i].y)return end();
x.clearRect(0,0,400,400);
x.fillStyle='#e74c3c';x.beginPath();x.arc(apple.x+10,apple.y+11,8,0,Math.PI*2);x.fill();
x.strokeStyle='#2ecc71';x.lineWidth=grid-4;x.lineCap='round';x.lineJoin='round';x.beginPath();
snake.cells.forEach((s,i)=>i?x.lineTo(s.x+10,s.y+10):x.moveTo(s.x+10,s.y+10));x.stroke()}
c.addEventListener('pointerdown',reset);
function go(d){if(over)return reset();if(changing)return;
if(d==='U'&&snake.dy===0){snake.dy=-grid;snake.dx=0;changing=true}
if(d==='D'&&snake.dy===0){snake.dy=grid;snake.dx=0;changing=true}
if(d==='L'&&snake.dx===0){snake.dx=-grid;snake.dy=0;changing=true}
if(d==='R'&&snake.dx===0){snake.dx=grid;snake.dy=0;changing=true}}
document.getElementById('btnU').addEventListener('pointerdown',()=>go('U'));
document.getElementById('btnD').addEventListener('pointerdown',()=>go('D'));
document.getElementById('btnL').addEventListener('pointerdown',()=>go('L'));
document.getElementById('btnR').addEventListener('pointerdown',()=>go('R'));
overlay('SNAKE GAME','Tap kotak untuk main');requestAnimationFrame(loop);
</script></body>`

module.exports = {
  name: 'snake',
  aliases: ['snakegame'],
  description: 'Game Snake (airich HTML)',
  category: 'game',
  async run({ client, msg }) {
    await sendAiRichHtml(client, msg.chat, snakeHtml, { text: 'Snake Game' })
  }
}
