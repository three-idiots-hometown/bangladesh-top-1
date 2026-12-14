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
/* ---------- TOP 1 AGENT (BD TOP1 official assistant) ---------- */
const btn=document.createElement("button");btn.id="daBtn";btn.innerHTML='<img class="agent-ava" src="'+A.logo+'" alt="" aria-hidden="true"><span>TOP 1 AGENT</span>';btn.setAttribute("aria-label","Open TOP 1 AGENT chat");
const panel=document.createElement("div");panel.id="daPanel";panel.setAttribute("role","dialog");panel.setAttribute("aria-label","TOP 1 AGENT chat");
panel.innerHTML=`<div class="da-head"><img class="agent-ava big" src="${A.logo}" alt="Bangladesh Top 1 logo"><div><b>TOP 1 AGENT</b><small>● BD TOP1 Official Assistant • Born to Win</small></div><button id="daClose" aria-label="Close chat">✕</button></div>
<div id="daMsgs"></div>
<div class="da-chips">${["আজকের match update","Owner কে?","Player list","Latest result","FFBPL S5 result","Raad Vai YT"].map(c=>`<button type="button">${c}</button>`).join("")}</div>
<form class="da-form" id="daForm"><input id="daInput" placeholder="BD TOP1 নিয়ে প্রশ্ন করো…" maxlength="300" autocomplete="off"><button type="submit">➤</button></form>`;
document.body.append(btn,panel);
const msgs=panel.querySelector("#daMsgs");
function addMsg(text,me){const d=document.createElement("div");d.className="msg "+(me?"me":"bot");d.innerHTML=text;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d}
let greeted=false;
btn.onclick=()=>{panel.classList.toggle("open");if(panel.classList.contains("open")&&!greeted){greeted=true;
addMsg("আসসালামু আলাইকুম! 👑 আমি <b>TOP 1 AGENT</b>, Bangladesh Top 1-এর official assistant।\nTeam, player, owner Raad Vai YT, daily tournament update — যেকোনো প্রশ্ন করো!")}};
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
if(has("player","roster","squad","lineup","প্লেয়ার","দল"))return "🏆 <b>Current Squad:</b>\n• TOP1-MEHEDI — Sniper/Leader\n• TOP1-SHOVO7 — Rusher\n• TOP1.SHARIN — Support\n• TOP1.SAJIDX — Bomber\n• TOP1.MAHFUZ — Support\nSubstitute: Pranto Dada • Former: Alif Gaming\n👉 <a href='players.html'>Roster দেখো</a>";
if(has("today","আজ","daily","update","match","ম্যাচ","unofficial","tournament","টুর্নামেন্ট","fluxion","vanguard","champion rush")){
const top=D.daily.slice(0,3).map(d=>`• <b>${d.date}</b> — ${d.title}\n  ${d.result} (${d.channel})`).join("\n");
return "🔥 <b>Latest Tournament Updates:</b>\n"+top+"\n👉 <a href='matches.html'>সব Daily Update দেখো</a>\nUnofficial tour প্রায় প্রতিদিনই হয়, সাধারণত সন্ধ্যা ৭টা–রাত ১০টায়।";}
if(has("ffbpl","pro league","official","অফিসিয়াল"))return "🏆 <b>FFBPL Season 5 (Official):</b>\n• Round 1: #1 — 89 pts, 2 Booyahs, 65 elims\n• Round 2: #1 — 86 pts, 2 Booyahs, 62 elims\n• Round 3: #3 — 58 pts, Qualified ✅\nTable topper form-এ আছে BD TOP1!";
if(has("ffws","world series","achievement","trophy","অর্জন","champion","জিত"))return "🏆 <b>বড় Achievement:</b>\n• FFWS BD 2025 Grand Final — 5th (95 pts)\n• Road To Glory 2026 — Runner-up\n• Endgame Series S-02 — CHAMPION (3 Dec 2026)\n• FFBPL S5 — টানা table topper\n• Vanguard S02 Grand Final — #4 (105 pts)\n👉 <a href='achievements.html'>Full Journey দেখো</a>";
if(has("logo","লোগো","slogan"))return "🇧🇩 Team logo: সবুজ shield, লাল disc (Bangladesh flag colours), নিচে TOP1।\nSlogan: <b>“Born to Win, Builds Top 1”</b> 💚";
if(has("facebook group","fb group","group link","গ্রুপ","facebook","ফেসবুক"))return "👥 <b>Official Facebook Group:</b>\nBD TOP1-এর official fan group-এ join করো, match update আর আড্ডা ওখানেই!\n👉 <a href='https://www.facebook.com/groups/1139101504644099/' target='_blank' rel='noopener'>Official Facebook Group-এ Join করো</a>";
if(has("youtube","channel","subscribe","চ্যানেল","follow"))return "📺 <b>Official Channels:</b>\n• Raad Vai YT — 2.08M+ subs\n• Mehedi Prime, Shovo 69x, Sajidx, Mahfuz Bhai, Pranto Dada, Alif Gaming\n• Official Facebook Group — fan community\nসব link player profile-এ পাবা 👉 <a href='players.html'>Roster</a>";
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

/* ===== v3 shared helpers ===== */
(function(){
const A=window.BT1_ASSETS||{},D=window.BT1_DATA||{};
const ICONS={
youtube:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1.5" y="4.5" width="21" height="15" rx="4" fill="#FF0000"/><path d="M10 8.8v6.4L15.6 12z" fill="#fff"/></svg>',
tiktok:'<svg viewBox="0 0 24 24" aria-hidden="true" class="brand-ico tiktok-ico"><rect width="24" height="24" rx="6" fill="#000"/><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" fill="#25F4EE" transform="translate(-.55,.45) scale(.92) translate(1,1)"/><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" fill="#FE2C55" transform="translate(.55,-.35) scale(.92) translate(1,1)"/><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" fill="#fff" transform="scale(.92) translate(1,1)"/></svg>',
facebook:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#1877F2"/><path d="M15.8 21v-6.2h2.1l.3-2.4h-2.4V10.8c0-.7.2-1.2 1.2-1.2h1.3V7.4c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.2-3.2 3.3v1.8H11v2.4h2.2V21z" fill="#fff"/></svg>',
globe:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="#00e676" stroke-width="2"/><path d="M2.5 12h19M12 2.5c2.7 2.6 4 5.8 4 9.5s-1.3 6.9-4 9.5c-2.7-2.6-4-5.8-4-9.5s1.3-6.9 4-9.5z" fill="none" stroke="#00e676" stroke-width="2"/></svg>'};
function iconFor(label){const l=String(label).toLowerCase();
if(l.includes("tiktok"))return ICONS.tiktok;
if(l.includes("facebook"))return ICONS.facebook;
if(l.includes("liquipedia")||l.includes("wiki")||l.includes("website"))return ICONS.globe;
return ICONS.youtube}
function socialBtns(list){return (list||[]).map(s=>`<a href="${s[1]}" target="_blank" rel="noopener">${iconFor(s[0])}<span>${s[0]}</span></a>`).join("")}
function memberImg(m,cls){ /* hero frame for raad */
 if(m.id==="raad")return `<div class="hero-frame"><img src="${A.raad}" alt="${m.name} bundle character — TOP 1 hero pose"></div>`;
 return `<img ${cls?`class="${cls}"`:""} src="${A[m.id]}" alt="${m.name} photo">`}
function playerCard(p){const isOwner=p.id==="raad";
return `<a class="player tilt" href="player.html?id=${p.id}" aria-label="${p.name} full profile">
${memberImg(p)}
<div class="info"><span class="role ${isOwner?"owner":p.type==="former"?"former":""}">${p.role}</span>
<h3>${p.name}</h3><p>${p.real}${p.tag?" • "+p.tag:""}</p><span class="view">View Profile →</span></div></a>`}
function esc(x){return String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function matchCard(m){const pts=m.points?Math.min(100,Math.round(m.points/1.1)):0;
const badges=[m.placement?`<span class="place-badge">${esc(m.placement)}</span>`:"",m.points?`<span class="pts-badge">${m.points} pts</span>`:"",m.booyahs?`<span class="boo-badge">🔥 ${m.booyahs} Booyah${m.booyahs>1?"s":""}</span>`:"",m.elims?`<span class="pts-badge">${m.elims} elims</span>`:""].join("");
return `<article class="match ${m.type==="Official"?"official":"unofficial"}" data-type="${esc(m.type)}">
<time datetime="${esc(m.iso||"")}">${esc(m.date)}${m.time?`<small>${esc(m.time)} BD</small>`:""}</time>
<div class="match-main"><div class="match-tags"><span class="chan">${esc(m.channel)}</span><span class="role ${m.type==="Official"?"owner":""}">${m.type==="Official"?"🏆 Official":"⚔️ Unofficial"}</span></div>
<h3>${esc(m.title)}</h3><p>${esc(m.note)}</p>${badges?`<div class="result-badges">${badges}</div>`:""}
${m.points?`<div class="pts-bar" role="img" aria-label="${m.points} points"><i style="width:${pts}%"></i></div>`:""}</div>
<div class="match-side"><div class="res">${esc(m.result)}</div>
${(m.stream||m.link)?`<a class="watch watch-stream" href="${esc(m.stream||m.link)}" target="_blank" rel="noopener" aria-label="Watch stream: ${esc(m.title)}">${ICONS.youtube}<span>🔴 Watch Stream</span></a>`:""}${m.resultLink?`<a class="watch watch-result" href="${esc(m.resultLink)}" target="_blank" rel="noopener" aria-label="Watch result: ${esc(m.title)}">${ICONS.facebook||""}<span>🏆 Watch Result</span></a>`:""}${!(m.stream||m.link)&&!m.resultLink?`<span class="no-link">Standings verified</span>`:""}
<button type="button" class="share-btn" data-share="${esc(m.title+" — "+m.result+" | Bangladesh Top 1")}">Share ↗</button></div>
</article>`}
function scheduledCard(m){return `<article class="sched-card">
<div class="sched-time"><b>${esc(m.time)}</b><span>${esc(m.cadence)}</span></div>
<div class="match-main"><div class="match-tags"><span class="chan">${esc(m.channel)}</span><span class="role ${m.type==="Official"?"owner":""}">${esc(m.type)}</span><span class="expected-badge">${esc(m.status)}</span></div>
<h3>${esc(m.title)}</h3><p>${esc(m.note)}</p><p class="sched-next">⏭️ ${esc(m.next)}</p></div>
<div class="match-side">${m.link?`<a class="watch" href="${esc(m.link)}" target="_blank" rel="noopener">${ICONS.youtube}<span>Channel / Watch</span></a>`:""}</div></article>`}
document.addEventListener("click",async e=>{const b=e.target.closest("[data-share]");if(!b)return;
const data={title:"Bangladesh Top 1",text:b.dataset.share,url:location.href};
try{if(navigator.share)await navigator.share(data);else{await navigator.clipboard.writeText(data.text+" "+data.url);window.bt1Toast&&bt1Toast("✅ Result link copy হয়ে গেছে!")}}catch(_){}});
function bindTilt(scope){if(matchMedia("(hover:none)").matches)return;
(scope||document).querySelectorAll(".tilt").forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect();
const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
c.style.transform=`perspective(800px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-6px)`};
c.onmouseleave=()=>c.style.transform=""})}
window.BT1={iconFor,socialBtns,playerCard,matchCard,scheduledCard,bindTilt,memberImg,ICONS,esc};
/* footer socials */
const fs=document.getElementById("footerSocial");
if(fs&&D.owner)fs.innerHTML=socialBtns(D.owner.social.concat([["Facebook Group","https://www.facebook.com/groups/1139101504644099/"]]));
})();
