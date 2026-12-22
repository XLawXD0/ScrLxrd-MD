'use strict'

const html = `<style>*{-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;box-sizing:border-box}.btn{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:12px;min-width:56px;height:52px;display:inline-flex;justify-content:center;align-items:center;font-size:22px;margin:3px;color:#fff;cursor:pointer}.btn:active{transform:scale(.92);background:rgba(255,255,255,.22)}button{background:#2ecc71;border:0;border-radius:10px;padding:10px 18px;font-weight:bold;cursor:pointer}input{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;color:#fff;padding:10px;font-size:16px;text-align:center}</style>
<body style="margin:0;background:transparent;font-family:Arial,sans-serif;color:#eee;touch-action:manipulation">
<div style="width:100%;max-width:620px;margin:auto;padding:16px">
<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:16px;overflow:hidden">
<div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.12);display:flex;justify-content:space-between;align-items:center">
<div><div style="font-size:11px;letter-spacing:1.5px;color:rgba(255,255,255,.45)">SCRLXRD GAMES</div><div style="font-size:21px;font-weight:bold;color:#fff">Simon Says</div></div>
<div id="hud" style="font-size:16px;font-weight:bold;color:#2ecc71"></div></div>
<div style="padding:18px;text-align:center"><div id="b" style="display:grid;grid-template-columns:repeat(2,110px);gap:10px;justify-content:center"></div><div style="margin-top:14px"><button onclick="start()">Mulai</button></div></div>
</div></div>
<script>const C=['#e74c3c','#2ecc71','#358fff','#f1c40f'];let seq=[],pos=0,lock=true;
const B=document.getElementById('b'),H=document.getElementById('hud');
B.innerHTML=C.map((c,i)=>'<div id="p'+i+'" onclick="tap('+i+')" style="height:110px;border-radius:16px;background:'+c+';opacity:.45;cursor:pointer"></div>').join('');
function flash(i){let e=document.getElementById('p'+i);e.style.opacity=1;setTimeout(()=>e.style.opacity=.45,380)}
function play(){lock=true;H.textContent='Level '+seq.length;seq.forEach((v,i)=>setTimeout(()=>flash(v),600*i+400));setTimeout(()=>{lock=false;pos=0},600*seq.length+400)}
function start(){seq=[Math.floor(Math.random()*4)];play()}
function tap(i){if(lock)return;flash(i);if(i!==seq[pos]){H.textContent='Salah! Level '+seq.length;lock=true;return}
pos++;if(pos===seq.length){seq.push(Math.floor(Math.random()*4));setTimeout(play,700)}}</script></body>`

let handler = async (m, { conn }) => {
  const { sendAiRichHtml } = await import('scrlxrd-baileys')
  await sendAiRichHtml(conn, m.chat, html, { text: 'Simon Says' })
}
handler.help = ['Simon Says']
handler.tags = ['game']
handler.command = /^(simon|simonsays)$/i
module.exports = handler
