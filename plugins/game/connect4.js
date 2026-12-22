'use strict'

const html = `<style>*{-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;box-sizing:border-box}.btn{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:12px;min-width:56px;height:52px;display:inline-flex;justify-content:center;align-items:center;font-size:22px;margin:3px;color:#fff;cursor:pointer}.btn:active{transform:scale(.92);background:rgba(255,255,255,.22)}button{background:#2ecc71;border:0;border-radius:10px;padding:10px 18px;font-weight:bold;cursor:pointer}input{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;color:#fff;padding:10px;font-size:16px;text-align:center}</style>
<body style="margin:0;background:transparent;font-family:Arial,sans-serif;color:#eee;touch-action:manipulation">
<div style="width:100%;max-width:620px;margin:auto;padding:16px">
<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:16px;overflow:hidden">
<div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.12);display:flex;justify-content:space-between;align-items:center">
<div><div style="font-size:11px;letter-spacing:1.5px;color:rgba(255,255,255,.45)">SCRLXRD GAMES</div><div style="font-size:21px;font-weight:bold;color:#fff">Connect 4</div></div>
<div id="hud" style="font-size:16px;font-weight:bold;color:#2ecc71"></div></div>
<div style="padding:18px;text-align:center"><div id="b" style="display:grid;grid-template-columns:repeat(7,46px);gap:4px;justify-content:center"></div></div>
</div></div>
<script>let bd=Array.from({length:6},()=>Array(7).fill(0)),over=false;
const B=document.getElementById('b'),H=document.getElementById('hud');H.textContent='Kamu 🔴';
function draw(){B.innerHTML=bd.flatMap(r=>r.map((v,i)=>'<div onclick="drop('+i+')" style="height:46px;border-radius:50%;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;font-size:30px;cursor:pointer">'+(v===1?'🔴':v===2?'🟡':'')+'</div>')).join('')}
function put(col,p){for(let r=5;r>=0;r--)if(!bd[r][col]){bd[r][col]=p;return true}return false}
function win(p){const D=[[0,1],[1,0],[1,1],[1,-1]];for(let r=0;r<6;r++)for(let c=0;c<7;c++)for(let d of D){let ok=true;for(let k=0;k<4;k++){let rr=r+d[0]*k,cc=c+d[1]*k;if(rr<0||rr>5||cc<0||cc>6||bd[rr][cc]!==p)ok=false}if(ok)return true}return false}
function drop(col){if(over||!put(col,1))return;draw();if(win(1)){over=true;H.textContent='Kamu menang! 🎉';return}
let opts=[0,1,2,3,4,5,6].filter(c=>!bd[0][c]);if(opts.length)put(opts[Math.floor(Math.random()*opts.length)],2);
draw();if(win(2)){over=true;H.textContent='Bot menang'}}
draw();</script></body>`

let handler = async (m, { conn }) => {
  const { sendAiRichHtml } = await import('scrlxrd-baileys')
  await sendAiRichHtml(conn, m.chat, html, { text: 'Connect 4' })
}
handler.help = ['Connect 4']
handler.tags = ['game']
handler.command = /^(connect4|c4)$/i
module.exports = handler
