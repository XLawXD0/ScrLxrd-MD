'use strict'

const html = `<style>*{-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;box-sizing:border-box}.btn{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:12px;min-width:56px;height:52px;display:inline-flex;justify-content:center;align-items:center;font-size:22px;margin:3px;color:#fff;cursor:pointer}.btn:active{transform:scale(.92);background:rgba(255,255,255,.22)}button{background:#2ecc71;border:0;border-radius:10px;padding:10px 18px;font-weight:bold;cursor:pointer}input{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;color:#fff;padding:10px;font-size:16px;text-align:center}</style>
<body style="margin:0;background:transparent;font-family:Arial,sans-serif;color:#eee;touch-action:manipulation">
<div style="width:100%;max-width:620px;margin:auto;padding:16px">
<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:16px;overflow:hidden">
<div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.12);display:flex;justify-content:space-between;align-items:center">
<div><div style="font-size:11px;letter-spacing:1.5px;color:rgba(255,255,255,.45)">SCRLXRD GAMES</div><div style="font-size:21px;font-weight:bold;color:#fff">Sudoku</div></div>
<div id="hud" style="font-size:16px;font-weight:bold;color:#2ecc71"></div></div>
<div style="padding:18px;text-align:center"><div id="b" style="display:grid;grid-template-columns:repeat(9,38px);gap:2px;justify-content:center"></div><div style="margin-top:14px"><button onclick="check()">Periksa</button></div></div>
</div></div>
<script>const P=[[5,3,0,0,7,0,0,0,0],[6,0,0,1,9,5,0,0,0],[0,9,8,0,0,0,0,6,0],[8,0,0,0,6,0,0,0,3],[4,0,0,8,0,3,0,0,1],[7,0,0,0,2,0,0,0,6],[0,6,0,0,0,0,2,8,0],[0,0,0,4,1,9,0,0,5],[0,0,0,0,8,0,0,7,9]];
const S=[[5,3,4,6,7,8,9,1,2],[6,7,2,1,9,5,3,4,8],[1,9,8,3,4,2,5,6,7],[8,5,9,7,6,1,4,2,3],[4,2,6,8,5,3,7,9,1],[7,1,3,9,2,4,8,5,6],[9,6,1,5,3,7,2,8,4],[2,8,7,4,1,9,6,3,5],[3,4,5,2,8,6,1,7,9]];
const B=document.getElementById('b'),H=document.getElementById('hud');
B.innerHTML=P.flatMap((r,j)=>r.map((v,i)=>v?'<div style="height:38px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.14);border-radius:6px;font-weight:bold">'+v+'</div>':'<input id="c'+j+'-'+i+'" maxlength="1" inputmode="numeric" style="width:38px;height:38px;padding:0;border-radius:6px">')).join('');
function check(){let ok=0,tot=0;P.forEach((r,j)=>r.forEach((v,i)=>{if(!v){tot++;let el=document.getElementById('c'+j+'-'+i);let good=parseInt(el.value)===S[j][i];el.style.background=good?'rgba(46,204,113,.35)':'rgba(231,76,60,.35)';if(good)ok++}}));
H.textContent=ok===tot?'Sempurna! 🎉':'Benar '+ok+'/'+tot}</script></body>`

let handler = async (m, { conn }) => {
  const { sendAiRichHtml } = await import('scrlxrd-baileys')
  await sendAiRichHtml(conn, m.chat, html, { text: 'Sudoku' })
}
handler.help = ['Sudoku']
handler.tags = ['game']
handler.command = /^(sudoku)$/i
module.exports = handler
