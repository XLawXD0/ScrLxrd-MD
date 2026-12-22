'use strict'

const html = `<style>*{-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;box-sizing:border-box}.btn{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:12px;min-width:56px;height:52px;display:inline-flex;justify-content:center;align-items:center;font-size:22px;margin:3px;color:#fff;cursor:pointer}.btn:active{transform:scale(.92);background:rgba(255,255,255,.22)}button{background:#2ecc71;border:0;border-radius:10px;padding:10px 18px;font-weight:bold;cursor:pointer}input{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;color:#fff;padding:10px;font-size:16px;text-align:center}</style>
<body style="margin:0;background:transparent;font-family:Arial,sans-serif;color:#eee;touch-action:manipulation">
<div style="width:100%;max-width:620px;margin:auto;padding:16px">
<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:16px;overflow:hidden">
<div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.12);display:flex;justify-content:space-between;align-items:center">
<div><div style="font-size:11px;letter-spacing:1.5px;color:rgba(255,255,255,.45)">SCRLXRD GAMES</div><div style="font-size:21px;font-weight:bold;color:#fff">Tic Tac Toe</div></div>
<div id="hud" style="font-size:16px;font-weight:bold;color:#2ecc71"></div></div>
<div style="padding:18px;text-align:center"><div id="b" style="display:grid;grid-template-columns:repeat(3,84px);gap:8px;justify-content:center"></div></div>
</div></div>
<script>let bd=Array(9).fill(''),over=false;const B=document.getElementById('b'),H=document.getElementById('hud');H.textContent='Kamu ❌';
const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function draw(){B.innerHTML=bd.map((v,i)=>'<div onclick="tap('+i+')" style="height:84px;border-radius:14px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;font-size:40px;cursor:pointer">'+v+'</div>').join('')}
function winner(){for(let l of L)if(bd[l[0]]&&bd[l[0]]===bd[l[1]]&&bd[l[1]]===bd[l[2]])return bd[l[0]];return bd.every(v=>v)?'seri':''}
function tap(i){if(over||bd[i])return;bd[i]='❌';let w=winner();
if(!w){let e=bd.map((v,j)=>v?null:j).filter(v=>v!==null);bd[e[Math.floor(Math.random()*e.length)]]='⭕';w=winner()}
if(w){over=true;H.textContent=w==='seri'?'Seri!':w==='❌'?'Kamu menang! 🎉':'Bot menang'}draw()}
draw();</script></body>`

let handler = async (m, { conn }) => {
  const { sendAiRichHtml } = await import('scrlxrd-baileys')
  await sendAiRichHtml(conn, m.chat, html, { text: 'Tic Tac Toe' })
}
handler.help = ['Tic Tac Toe']
handler.tags = ['game']
handler.command = /^(tictactoe|ttt)$/i
module.exports = handler
