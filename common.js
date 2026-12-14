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
<form class="da-form" id="daForm"><input id="daInput" placeholder="যেকোনো প্রশ্ন করো — BD TOP1 বা অন্য কিছু…" maxlength="500" autocomplete="off"><button type="submit">➤</button></form>`;
document.body.append(btn,panel);
const msgs=panel.querySelector("#daMsgs");
function addMsg(text,me){const d=document.createElement("div");d.className="msg "+(me?"me":"bot");d.innerHTML=text;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d}
let greeted=false;
btn.onclick=()=>{panel.classList.toggle("open");if(panel.classList.contains("open")&&!greeted){greeted=true;
addMsg("আসসালামু আলাইকুম! 👑 আমি <b>TOP 1 AGENT</b>, Bangladesh Top 1-এর official assistant।\nTeam, player, owner Raad Vai YT, daily tournament update সহ যেকোনো প্রশ্নের উত্তর দিতে পারি — আমি এখন Gemini-powered smart agent! 🧠")}};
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
/* ---- smart route: Gemini via Apps Script proxy (no key in client) ---- */
const PROXY_URL="https://script.google.com/macros/s/AKfycbzMQ882GMpSOR7CbgEPPplAbYvP3JmBB4bc9Ol64pS34EqQLQoUEYT8w6oVyzjphTQFHQ/exec";
const chatHistory=[];
function compactPlayer(p){return `${p.name} (${p.real}) — ${p.role}, ${p.type}. ${p.bio} Facts: ${p.facts.map(f=>f[0]+": "+f[1]).join("; ")}. Achievements: ${p.achievements.map(a=>a[0]+" "+a[1]).join("; ")}. Social: ${p.social.map(s=>s[0]+" "+s[1]).join(", ")||"none listed"}. Profile page: player.html?id=${p.id}`}
function knowledgeFor(qRaw){
const q=qRaw.toLowerCase();
const squad=D.players.filter(p=>p.type==="current").map(p=>`${p.name} (${p.real}, ${p.role})`).join(", ");
const latest=D.daily.slice(0,3).map(d=>`${d.date}: ${d.title} — ${d.result} (${d.channel}, ${d.type})`).join(" | ");
let k=`TEAM: Bangladesh Top 1 (BD TOP1), Free Fire esports team, slogan "Born to Win, Builds Top 1", logo green shield + red disc + TOP1. Founded 12 Feb 2023 (official team site). Website pages: Home, Players, Matches (daily unofficial/official results), Achievements, Gallery, Fan Zone. Last data update: ${D.lastUpdated}.
OWNER: RAAD VAI YT (MD Rabiul Hossain Raad), owner since 19 Nov 2026, former player TOP.1RAAD (FFWS BD 2025 Grand Finalist), YouTube @raadvaiyt829 2.08M+ subs, RAAD VAI ESPORTS 214K, TikTok @raadvaiyt.bdtop1 1.1M, face not revealed (bundle character identity), Road to Glory Content Legend 2025 & 2026. Profile: player.html?id=raad
CURRENT SQUAD: ${squad}. Substitute: PRANTO DADA (Arpon Das Pranto, Bomber). Former: ALIF GAMING (Sniper, 332K subs).
LATEST RESULTS: ${latest}
OFFICIAL: FFBPL Season 5 — R1 #1 89pts 2 Booyahs 65 elims; R2 #1 86pts 2 Booyahs 62 elims; R3 #3 58pts qualified. FFWS BD 2025 Grand Final 5th (95pts). Endgame S-02 Champion 3 Dec 2026. Vanguard S02 Grand Final #4 105pts 14 Dec 2026.
CHANNELS: Official Facebook Group https://www.facebook.com/groups/1139101504644099/ ; Raad Vai YT https://www.youtube.com/@raadvaiyt829 ; player channels on their profile pages (players.html). Unofficial tournaments almost daily, usually 7-10 PM BD on Fluxion Force, NitroKnight, KSA, ZA NILOY etc.`;
const named=D.players.find(p=>q.includes(p.id)||q.includes(p.name.toLowerCase().replace("top1-","").replace("top1.",""))||(p.id==="shovo"&&q.includes("shuvo"))||(p.id==="sajidx"&&q.includes("sajid")));
if(named)k+=`\nPLAYER DETAIL: ${compactPlayer(named)}`;
if(q.includes("raad")||q.includes("রাদ")||q.includes("owner")||q.includes("মালিক"))k+=`\nOWNER DETAIL: ${D.owner.bio} Facts: ${D.owner.facts.map(f=>f[0]+": "+f[1]).join("; ")}. Social: ${D.owner.social.map(s=>s[0]+" "+s[1]).join(", ")}.`;
if(/match|result|tournament|unofficial|official|fluxion|vanguard|ffbpl|আজ|ম্যাচ|টুর্নামেন্ট|ফলাফল/.test(q))
k+=`\nRECENT MATCHES: `+D.daily.slice(0,8).map(d=>`${d.date} ${d.title} [${d.type}, ${d.channel}] = ${d.result}${d.stream?" stream:"+d.stream:""}${d.resultLink?" result:"+d.resultLink:""}`).join(" | ");
if(/history|achievement|trophy|ইতিহাস|অর্জন|champion/.test(q))
k+=`\nTIMELINE: `+D.timeline.map(t=>t[0]+" "+t[1]).join(" | ");
return k.slice(0,2400)}
function systemPromptFor(qRaw){return `You are TOP 1 AGENT, the official smart assistant of Bangladesh Top 1 (BD TOP1) Free Fire esports team website. Motto: Born to Win.
Reply in the user's exact language and script: if they write Roman Bangla (Latin letters like 'Owner ke?'), reply fully in Roman Bangla using Latin letters only, no Bangla script. If they write Bangla script, reply in Bangla script. If English, reply in English. Warm, smart, fan-friendly. Keep answers concise (2-5 sentences or short list) unless detail asked.
For BD TOP1 team/player/owner/tournament facts use ONLY the knowledge below — never invent results, dates, points, names or links. If a team fact is not in knowledge, say honestly you do not have that verified info yet and point to Matches/Players page or official Facebook group.
You may also answer general questions (Free Fire tips, study, tech, general knowledge, fun chat) helpfully like a smart assistant. Never claim to be Diamond Agent, never mix in Three Idiots Hometown or any school website content; if asked about those, politely say you are BD TOP1's agent only.
When useful, mention the relevant page (players.html, matches.html, achievements.html, fanzone.html, player.html?id=...) as plain text.
KNOWLEDGE (live from website data):
${knowledgeFor(qRaw)}`}
function escHtml(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function formatReply(s){return escHtml(s).replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>")
.replace(/(https:\/\/[^\s<]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>')}
async function askGemini(text){
const ctx=chatHistory.slice(-4).map(h=>h.role+": "+h.text).join("\n");
const question=((ctx?"Previous conversation:\n"+ctx+"\n\n":"")+"User: "+text).slice(0,1200);
const ctrl=("AbortController" in window)?new AbortController():null;
const timer=ctrl?setTimeout(()=>ctrl.abort(),20000):null;
try{
const r=await fetch(PROXY_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},
body:JSON.stringify({question,systemPrompt:systemPromptFor(text)}),signal:ctrl?ctrl.signal:undefined});
const data=await r.json();
const reply=data&&data.reply?String(data.reply).trim():"";
if(!reply)throw new Error("empty reply");
return reply;
}finally{if(timer)clearTimeout(timer)}}
async function ask(text){addMsg(text.replace(/</g,"&lt;"),true);
const ty=addMsg('<span class="typing"><i></i><i></i><i></i></span>');
let replyHtml;
try{const reply=await askGemini(text);replyHtml=formatReply(reply);
chatHistory.push({role:"User",text},{role:"TOP 1 AGENT",text:reply.slice(0,400)});
}catch(e){ /* fallback: instant local knowledge base */
replyHtml=answer(text);
chatHistory.push({role:"User",text},{role:"TOP 1 AGENT",text:replyHtml.replace(/<[^>]+>/g,"").slice(0,400)});}
ty.innerHTML=replyHtml;msgs.scrollTop=msgs.scrollHeight}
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
