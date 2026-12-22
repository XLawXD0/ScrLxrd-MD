'use strict'

const html = `<style>*{-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;box-sizing:border-box}.btn{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:12px;min-width:56px;height:52px;display:inline-flex;justify-content:center;align-items:center;font-size:22px;margin:3px;color:#fff;cursor:pointer}.btn:active{transform:scale(.92);background:rgba(255,255,255,.22)}button{background:#2ecc71;border:0;border-radius:10px;padding:10px 18px;font-weight:bold;cursor:pointer}input{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;color:#fff;padding:10px;font-size:16px;text-align:center}</style>
<body style="margin:0;background:transparent;font-family:Arial,sans-serif;color:#eee;touch-action:manipulation">
<div style="width:100%;max-width:620px;margin:auto;padding:16px">
<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:16px;overflow:hidden">
<div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.12);display:flex;justify-content:space-between;align-items:center">
<div><div style="font-size:11px;letter-spacing:1.5px;color:rgba(255,255,255,.45)">SCRLXRD GAMES</div><div style="font-size:21px;font-weight:bold;color:#fff">2048</div></div>
<div id="hud" style="font-size:16px;font-weight:bold;color:#2ecc71"></div></div>
<div style="padding:18px;text-align:center"><div id="b" style="display:grid;grid-template-columns:repeat(4,64px);gap:6px;justify-content:center"></div><div style="margin-top:14px"><div class="btn" onclick="mv(0)">⬆️</div><br><div class="btn" onclick="mv(3)">⬅️</div><div class="btn" onclick="mv(1)">⬇️</div><div class="btn" onclick="mv(2)">➡️</div></div></div>
</div></div>
<script>let g=Array(16).fill(0),sc=0;const B=document.getElementById('b'),H=document.getElementById('hud');
function add(){let e=g.map((v,i)=>v?null:i).filter(v=>v!==null);if(e.length)g[e[Math.floor(Math.random()*e.length)]]=Math.random()<.9?2:4}
function draw(){B.innerHTML=g.map(v=>'<div style="height:64px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:bold;background:'+(v?'hsl('+(150-Math.log2(v)*12)+',70%,40%)':'rgba(255,255,255,.07)')+'">'+(v||'')+'</div>').join('');H.textContent='Skor '+sc}
function line(a){a=a.filter(v=>v);for(let i=0;i<a.length-1;i++)if(a[i]===a[i+1]){a[i]*=2;sc+=a[i];a.splice(i+1,1)}while(a.length<4)a.push(0);return a}
function mv(d){let o=g.slice();for(let i=0;i<4;i++){let idx=[0,1,2,3].map(j=>d<2?j*4+i:i*4+j);if(d===1||d===2)idx.reverse();let v=line(idx.map(k=>g[k]));idx.forEach((k,j)=>g[k]=v[j])}if(g.join()!==o.join())add();draw();if(!g.includes(0)&&![0,1,2,3].some(d=>{let t=g.slice();return false}))H.textContent='Skor '+sc}
add();add();draw();</script></body>`

let handler = async (m, { conn }) => {
  const { sendAiRichHtml } = await import('scrlxrd-baileys')
  await sendAiRichHtml(conn, m.chat, html, { text: '2048' })
}
handler.help = ['2048']
handler.tags = ['game']
handler.command = /^(2048|game2048)$/i
module.exports = handler
