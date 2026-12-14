(function(){
const A=window.BT1_ASSETS||{},D=window.BT1_DATA||{players:[],daily:[],owner:{}};
document.querySelectorAll("[data-asset]").forEach(el=>{el.src=A[el.dataset.asset]||""});
const burger=document.getElementById("burger"),links=document.getElementById("links");
if(burger){burger.onclick=()=>{const o=links.classList.toggle("open");burger.setAttribute("aria-expanded",o)};
links.querySelectorAll("a").forEach(a=>a.onclick=()=>links.classList.remove("open"))}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");
e.target.querySelectorAll("[data-count]").forEach(el=>{if(el.dataset.done)return;el.dataset.done=1;const end=+el.dataset.count;let cur=0;const step=Math.max(1,Math.round(end/40));
const iv=setInterval(()=>{cur+=step;if(cur>=end){cur=end;clearInterval(iv)}el.textContent=cur.toLocaleString()},28)})}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
const topBtn=document.getElementById("top");
if(topBtn){addEventListener("scroll",()=>topBtn.style.display=scrollY>600?"block":"none");
topBtn.onclick=()=>scrollTo({top:0,behavior:"smooth"})}
const y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();
window.bt1Toast=function(msg){let t=document.getElementById("toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}
t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),3200)};
/* ---------- Diamond Agent (BD TOP1) ---------- */
const btn=document.createElement("button");btn.id="daBtn";btn.textContent="💎 Diamond Agent";btn.setAttribute("aria-label","Open Diamond Agent chat");
const panel=document.createElement("div");panel.id="daPanel";panel.setAttribute("role","dialog");panel.setAttribute("aria-label","Diamond Agent chat");
panel.innerHTML=`<div class="da-head"><img src="${A.logo||""}" alt="BD TOP1 logo"><div><b>DIAMOND AGENT</b><small>● BD TOP1 Official Assistant</small></div><button id="daClose" aria-label="Close chat">✕</button></div>
<div id="daMsgs"></div>
<div class="da-chips">${["আজকের match update","Owner কে?","Player list","Latest result","FFBPL S5 result","Raad Vai YT"].map(c=>`<button type="button">${c}</button>`).join("")}</div>
<form class="da-form" id="daForm"><input id="daInput" placeholder="BD TOP1 নিয়ে প্রশ্ন করো…" maxlength="300" autocomplete="off"><button type="submit">➤</button></form>`;
document.body.append(btn,panel);
const msgs=panel.querySelector("#daMsgs");
function addMsg(text,me){const d=document.createElement("div");d.className="msg "+(me?"me":"bot");d.innerHTML=text;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d}
let greeted=false;
btn.onclick=()=>{panel.classList.toggle("open");if(panel.classList.contains("open")&&!greeted){greeted=true;
addMsg("আসসালামু আলাইকুম! 💎 আমি <b>Diamond Agent</b>, Bangladesh Top 1-এর official assistant।\nTeam, player, owner Raad Vai YT, daily tournament update — যেকোনো প্রশ্ন করো!")}};
panel.querySelector("#daClose").onclick=()=>panel.classList.remove("open");
document.addEventListener("keydown",e=>{if(e.key==="Escape")panel.classList.remove("open")});
const P=id=>D.players.find(p=>p.id===id);
function playerAnswer(p){return `<b>${p.name}</b> — ${p.real}\n${p.bio}\n👉 <a href="player.html?id=${p.id}">Full Profile দেখো</a>`}
function answer(qRaw){
const q=qRaw.toLowerCase();
const has=(...ws)=>ws.some(w=>q.includes(w));
if(has("raad","রাদ","owner","মালিক"))return `<b>RAAD VAI YT</b> — MD Rabiul Hossain Raad 👑\nBangladesh Top 1-এর owner, former TOP.1RAAD player। YouTube-এ 2.08M+ subscriber, face reveal হয়নি — bundle character-ই তার পরিচয়।\n👉 <a href="player.html?id=raad">Owner Profile দেখো</a>`;
if(has("mehedi","মেহেদি"))return playerAnswer(P("mehedi"));
if(has("shovo","shuvo","শুভ","শোভো"))return playerAnswer(P("shovo"));
if(has("sharin","শারিন"))return playerAnswer(P("sharin"));
if(has("sajid","সাজিদ"))return playerAnswer(P("sajidx"));
if(has("mahfuz","মাহফুজ"))return playerAnswer(P("mahfuz"));
if(has("pranto","প্রান্ত"))return playerAnswer(P("pranto"));
if(has("alif","আলিফ"))return playerAnswer(P("alif"));
if(has("player","roster","squad","lineup","প্লেয়ার","দল"))return "🏆 <b>Current Squad:</b>\n• TOP1-MEHEDI — Sniper/Leader\n• TOP1-SHOVO7 — Rusher\n• TOP1.SHARIN — Support\n• TOP1.SAJIDX — Bomber\n• TOP1.MAHFUZ — Support\nSubstitute: Pranto Dada • Former: Alif Gaming\n👉 <a href='index.html#roster'>Roster দেখো</a>";
if(has("today","আজ","daily","update","match","ম্যাচ","unofficial","tournament","টুর্নামেন্ট","fluxion","vanguard","champion rush")){
const top=D.daily.slice(0,3).map(d=>`• <b>${d.date}</b> — ${d.title}\n  ${d.result} (${d.channel})`).join("\n");
return "🔥 <b>Latest Tournament Updates:</b>\n"+top+"\n👉 <a href='index.html#daily'>সব Daily Update দেখো</a>\nUnofficial tour প্রায় প্রতিদিনই হয়, সাধারণত সন্ধ্যা ৭টা–রাত ১০টায় বিভিন্ন org channel-এ।";}
if(has("ffbpl","pro league","official","অফিসিয়াল"))return "🏆 <b>FFBPL Season 5 (Official):</b>\n• Round 1: #1 — 89 pts, 2 Booyahs, 65 elims\n• Round 2: #1 — 86 pts, 2 Booyahs, 62 elims\n• Round 3: #3 — 58 pts, Qualified ✅\nTable topper form-এ আছে BD TOP1!";
if(has("ffws","world series","achievement","trophy","অর্জন","champion","জিত"))return "🏆 <b>বড় Achievement:</b>\n• FFWS BD 2025 Grand Final — 5th (95 pts)\n• Road To Glory 2026 — Runner-up\n• Endgame Series S-02 — CHAMPION (3 Dec 2026)\n• FFBPL S5 — টানা table topper\n• Vanguard S02 Grand Final — #4 (105 pts)\n👉 <a href='index.html#achievements'>Full Journey দেখো</a>";
if(has("logo","লোগো","slogan"))return "🇧🇩 Team logo: সবুজ shield, লাল disc (Bangladesh flag colours), নিচে TOP1।\nSlogan: <b>“Born to Win, Builds Top 1”</b> 💚";
if(has("youtube","channel","subscribe","চ্যানেল","follow"))return "📺 <b>Official Channels:</b>\n• Raad Vai YT — 2.08M+ subs\n• Mehedi Prime, Shovo 69x, Sajidx, Mahfuz Bhai, Pranto Dada, Alif Gaming\nসব link player profile-এ পাবা 👉 <a href='index.html#roster'>Roster</a>";
if(has("hi","hello","হাই","হ্যালো","assalamu","আসসালামু","salam"))return "ওয়ালাইকুম আসসালাম! 💚 BD TOP1 fan-কে স্বাগতম। Team, player বা tournament নিয়ে কি জানতে চাও?";
if(has("thank","ধন্যবাদ","valo","ভালো","best","সেরা"))return "ধন্যবাদ! 💚 BD TOP1 মানেই Born to Win। আর কিছু জানতে চাইলে প্রশ্ন করো!";
if(has("founded","history","ইতিহাস","কবে","since"))return "📜 Bangladesh Top 1-এর যাত্রা শুরু <b>12 February 2023</b> (official team site অনুযায়ী)। 2025-এ FFWS Grand Finalist, 2026-এ Raad Vai YT-র ownership-এ নতুন era — Sajidx, Sharin signing আর FFBPL S5 table-topper form!";
return "হুম, এটা আমার জানা তথ্যের বাইরে 🤔 আমি BD TOP1 team, player, owner Raad Vai YT আর tournament update নিয়ে সাহায্য করতে পারি।\nTry করো: “আজকের match update”, “Owner কে?”, “Sajidx কে?”";}
function ask(text){addMsg(text.replace(/</g,"&lt;"),true);
const ty=addMsg('<span class="typing"><i></i><i></i><i></i></span>');
setTimeout(()=>{ty.innerHTML=answer(text);msgs.scrollTop=msgs.scrollHeight},650+Math.random()*500)}
panel.querySelector("#daForm").onsubmit=e=>{e.preventDefault();const inp=panel.querySelector("#daInput");const v=inp.value.trim();if(!v)return;inp.value="";ask(v)};
panel.querySelectorAll(".da-chips button").forEach(c=>c.onclick=()=>ask(c.textContent));
})();
