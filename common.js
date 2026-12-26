(function(){
const A=window.BT1_ASSETS||{},D=window.BT1_DATA||{players:[],daily:[],owner:{}};
document.querySelectorAll("[data-asset]").forEach(el=>{el.src=A[el.dataset.asset]||""});
const burger=document.getElementById("burger"),links=document.getElementById("links");
if(burger&&links){
 const backdrop=document.createElement("div");backdrop.className="menu-backdrop";backdrop.setAttribute("aria-hidden","true");document.body.appendChild(backdrop);
 const menuFade=document.createElement("div");menuFade.className="menu-scroll-fade";menuFade.setAttribute("aria-hidden","true");document.body.appendChild(menuFade);
 const menuHint=document.createElement("div");menuHint.className="menu-scroll-hint";menuHint.setAttribute("aria-hidden","true");menuHint.innerHTML='Scroll for more <span class="hint-arrow">\u2193</span>';document.body.appendChild(menuHint);
 let savedScrollY=0,menuOpen=false;
 const syncHeaderH=()=>{const h=burger.closest("header");if(h)document.documentElement.style.setProperty("--bt1-header-h",h.offsetHeight+"px")};
 const syncMenuHint=()=>{if(menuOpen){const items=links.querySelectorAll("a");let natural=14+96;items.forEach((a,i)=>{natural+=a.offsetHeight+(i?4:0)});links.classList.toggle("menu-fits",natural<=links.clientHeight)}const more=menuOpen&&!links.classList.contains("menu-fits")&&links.scrollHeight-links.scrollTop-links.clientHeight>8;menuFade.classList.toggle("show",more);menuHint.classList.toggle("show",more)};
 const closeMenu=()=>{if(!menuOpen)return;menuOpen=false;links.classList.remove("open");backdrop.classList.remove("show");burger.setAttribute("aria-expanded","false");syncMenuHint();
  document.documentElement.classList.remove("menu-locked");document.body.classList.remove("menu-locked");
  document.body.style.position="";document.body.style.top="";document.body.style.left="";document.body.style.right="";document.body.style.width="";
  scrollTo({top:savedScrollY,behavior:"instant"})};
 const openMenu=()=>{if(menuOpen)return;menuOpen=true;savedScrollY=scrollY;syncHeaderH();links.classList.add("open");backdrop.classList.add("show");burger.setAttribute("aria-expanded","true");
  document.documentElement.classList.add("menu-locked");document.body.classList.add("menu-locked");
  document.body.style.position="fixed";document.body.style.top=(-savedScrollY)+"px";document.body.style.left="0";document.body.style.right="0";document.body.style.width="100%";
  syncMenuHint();requestAnimationFrame(syncMenuHint);setTimeout(syncMenuHint,60)};
 burger.onclick=()=>menuOpen?closeMenu():openMenu();
 backdrop.onclick=closeMenu;
 links.addEventListener("click",e=>{closeMenu()});
 links.addEventListener("scroll",syncMenuHint,{passive:true});
 addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
 addEventListener("resize",()=>{syncHeaderH();if(innerWidth>900)closeMenu();else syncMenuHint()});
 syncHeaderH();
}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");
e.target.querySelectorAll("[data-count]").forEach(el=>{if(el.dataset.done)return;el.dataset.done=1;const end=+el.dataset.count;if(document.documentElement.dataset.gfx==="low"){el.textContent=end.toLocaleString();return}let cur=0;const step=Math.max(1,Math.round(end/40));
const iv=setInterval(()=>{cur+=step;if(cur>=end){cur=end;clearInterval(iv)}el.textContent=cur.toLocaleString()},28)})}}),{threshold:0,rootMargin:"0px 0px 45% 0px"});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
const earlyReveal=()=>document.querySelectorAll(".reveal:not(.in)").forEach(el=>{if(el.getBoundingClientRect().top<innerHeight*1.45)el.classList.add("in")});
addEventListener("touchstart",earlyReveal,{passive:true});addEventListener("scroll",earlyReveal,{passive:true});earlyReveal();
const topBtn=document.getElementById("top");
if(topBtn){addEventListener("scroll",()=>topBtn.style.display=scrollY>600?"block":"none");
topBtn.onclick=()=>scrollTo({top:0,behavior:document.documentElement.dataset.gfx==="low"?"auto":"smooth"})}
const y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();
window.bt1Toast=function(msg){let t=document.getElementById("toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}
t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),3200)};
/* ---------- TOP 1 AGENT (Bangladesh Top 1 official assistant) ---------- */
const btn=document.createElement("button");btn.id="daBtn";btn.innerHTML='<img class="agent-ava" src="'+A.logo+'" alt="" aria-hidden="true"><span>TOP 1 AGENT</span>';btn.setAttribute("aria-label","Open TOP 1 AGENT chat");
const panel=document.createElement("div");panel.id="daPanel";panel.setAttribute("role","dialog");panel.setAttribute("aria-label","TOP 1 AGENT chat");
panel.innerHTML=`<div class="da-head"><img class="agent-ava big" src="${A.logo}" alt="Bangladesh Top 1 logo"><div><b>TOP 1 AGENT</b><small>● Bangladesh Top 1 Official Assistant • Remember the name</small></div><button id="daVoice" type="button" aria-label="Toggle voice replies" title="Voice reply on/off">🔊</button><button id="daClose" aria-label="Close chat">✕</button></div>
<div id="daMsgs"></div>
<div class="da-chips">${["আজকের match update","Owner কে?","Player list","Latest result","FFBPL S5 result","Raad Vai YT"].map(c=>`<button type="button">${c}</button>`).join("")}</div>
<form class="da-form" id="daForm"><button type="button" id="daMic" aria-label="Voice input — speak your question" title="🎤 কথা বলে প্রশ্ন করো">🎤</button><input id="daInput" placeholder="লিখো বা 🎤 চেপে কথা বলো…" maxlength="500" autocomplete="off"><button type="submit">➤</button></form>`;
document.body.append(btn,panel);
const msgs=panel.querySelector("#daMsgs");
function addMsg(text,me){const d=document.createElement("div");d.className="msg "+(me?"me":"bot");d.innerHTML=text;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d}
let greeted=false;
btn.onclick=()=>{panel.classList.toggle("open");if(panel.classList.contains("open")&&!greeted){greeted=true;
addMsg("আসসালামু আলাইকুম! 👑 আমি <b>TOP 1 AGENT</b>, Bangladesh Top 1-এর official assistant।\nTeam, player, owner Raad Vai YT, daily tournament update সহ যেকোনো প্রশ্নের উত্তর দিতে পারি — আমি Gemini-powered smart agent! 🧠 🎤 চেপে কথা বলেও প্রশ্ন করতে পারো, আমি voice-এ উত্তরও দিতে পারি, আর বললেই যেকোনো page-এ নিয়ে যাবো — যেমন “matches page-এ নাও”, “Sajidx-এর profile খোলো”, “quiz খেলবো”।")}};
panel.querySelector("#daClose").onclick=()=>panel.classList.remove("open");
document.addEventListener("keydown",e=>{if(e.key==="Escape")panel.classList.remove("open")});
const P=id=>D.players.find(p=>p.id===id);
function playerAnswer(p){return `<b>${p.name}</b> — ${p.real}\n${p.bio}\n👉 <a href="player.html?id=${p.id}">Full Profile দেখো</a>`}
function answer(qRaw){
const q=qRaw.toLowerCase();
const has=(...ws)=>ws.some(w=>q.includes(w));
if(has("glory award","glory","award","অ্যাওয়ার্ড","ট্রফি","trophy"))return "🏆 <b>Free Fire Glory Award 2026 (30 October 2026):</b>\nOwner <b>Raad Vai YT</b> একাই ৩টা trophy জিতেছেন —\n• Best Esports Content Creator\n• Best Esports Co-Streamer\n• Best Gameplay Content\nআর Road to Glory Content Legend 2025 ও 2026 তো আছেই! 👑\n👉 <a href=\"player.html?id=raad\">Owner Profile দেখো</a>";
if(has("raad","রাদ","owner","মালিক"))return `<b>RAAD VAI YT</b> — MD Rabiul Hossain Raad 👑\nBangladesh Top 1-এর শুরু থেকেই owner (team created 12 February 2023), former TOP.1RAAD player। YouTube-এ 2.08M+ subscriber, face reveal হয়নি — bundle character-ই তার পরিচয়।\n🏆 Free Fire Glory Award 2026-এ ৩টা trophy: Best Esports Content Creator, Best Esports Co-Streamer ও Best Gameplay Content।\n👉 <a href="player.html?id=raad">Owner Profile দেখো</a>`;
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
if(has("ffbpl","pro league","official","অফিসিয়াল"))return "🏆 <b>FFBPL Season 5 (Official):</b>\n• Round 1: #1 — 89 pts, 2 Booyahs, 65 elims\n• Round 2: #1 — 86 pts, 2 Booyahs, 62 elims\n• Round 3: #3 — 58 pts, Qualified ✅\nTable topper form-এ আছে Bangladesh Top 1!";
if(has("ffws","world series","achievement","trophy","অর্জন","champion","জিত"))return "🏆 <b>বড় Achievement:</b>\n• FFWS BD 2025 Grand Final — 5th (95 pts)\n• Road To Glory 2026 — Runner-up\n• Endgame Series S-02 — CHAMPION (3 Dec 2026)\n• FFBPL S5 — টানা table topper\n• Vanguard S02 Grand Final — #4 (105 pts)\n• Owner Raad Vai YT — Free Fire Glory Award 2026-এ ৩টা trophy 🏆\n👉 <a href='achievements.html'>Full Journey দেখো</a>";
if(has("logo","লোগো","slogan"))return "🇧🇩 Team logo: সবুজ shield, লাল disc (Bangladesh flag colours), নিচে TOP1।\nSlogan: <b>“Remember the name”</b> 💚";
if(has("facebook group","fb group","group link","গ্রুপ","facebook","ফেসবুক"))return "👥 <b>Official Facebook Group:</b>\nBangladesh Top 1-এর official fan group-এ join করো, match update আর আড্ডা ওখানেই!\n👉 <a href='https://www.facebook.com/groups/1139101504644099/' target='_blank' rel='noopener'>Official Facebook Group-এ Join করো</a>";
if(has("youtube","channel","subscribe","চ্যানেল","follow"))return "📺 <b>Official Channels:</b>\n• Raad Vai YT — 2.08M+ subs\n• Mehedi Prime, Shovo 69x, Sajidx, Mahfuz Bhai, Pranto Dada, Alif Gaming\n• Official Facebook Group — fan community\nসব link player profile-এ পাবা 👉 <a href='players.html'>Roster</a>";
if(has("hi","hello","হাই","হ্যালো","assalamu","আসসালামু","salam"))return "ওয়ালাইকুম আসসালাম! 💚 Bangladesh Top 1 fan-কে স্বাগতম। Team, player বা tournament নিয়ে কি জানতে চাও?";
if(has("thank","ধন্যবাদ","valo","ভালো","best","সেরা"))return "ধন্যবাদ! 💚 Bangladesh Top 1 মানেই Remember the name। আর কিছু জানতে চাইলে প্রশ্ন করো!";
if(has("founded","history","ইতিহাস","কবে","since"))return "📜 Bangladesh Top 1-এর যাত্রা শুরু <b>12 February 2023</b> (official team site অনুযায়ী)। Raad Vai YT শুরু থেকেই team owner, নিজে TOP.1RAAD হিসেবে খেলেছেনও। 2025-এ FFWS Grand Finalist, 2026-এর শেষে Sajidx (19 Nov) ও Sharin (3 Dec) signing-এ নতুন অধ্যায় আর FFBPL S5 table-topper form!";
return "হুম, এটা আমার জানা তথ্যের বাইরে 🤔 আমি Bangladesh Top 1 team, player, owner Raad Vai YT আর tournament update নিয়ে সাহায্য করতে পারি।\nTry করো: “আজকের match update”, “Owner কে?”, “Sajidx কে?”";}
/* ---- smart route: Gemini via Apps Script proxy (no key in client) ---- */
const PROXY_URL="https://script.google.com/macros/s/AKfycbzMQ882GMpSOR7CbgEPPplAbYvP3JmBB4bc9Ol64pS34EqQLQoUEYT8w6oVyzjphTQFHQ/exec";
const chatHistory=[];
function compactPlayer(p){return `${p.name} (${p.real}) — ${p.role}, ${p.type}. ${p.bio} Facts: ${p.facts.map(f=>f[0]+": "+f[1]).join("; ")}. Achievements: ${p.achievements.map(a=>a[0]+" "+a[1]).join("; ")}. Social: ${p.social.map(s=>s[0]+" "+s[1]).join(", ")||"none listed"}. Profile page: player.html?id=${p.id}`}
function knowledgeFor(qRaw){
const q=qRaw.toLowerCase();
const squad=D.players.filter(p=>p.type==="current").map(p=>`${p.name} (${p.real}, ${p.role})`).join(", ");
const latest=D.daily.slice(0,3).map(d=>`${d.date}: ${d.title} — ${d.result} (${d.channel}, ${d.type})`).join(" | ");
let k=`TEAM: Bangladesh Top 1 (Bangladesh Top 1), Free Fire esports team, slogan "Remember the name", logo green shield + red disc + TOP1. Founded 12 Feb 2023 (official team site). Website pages: Home, Players, Matches (daily unofficial/official results), Achievements, Gallery, Fan Zone. Last data update: ${D.lastUpdated}.
OWNER: RAAD VAI YT (MD Rabiul Hossain Raad), Team Owner from the very beginning (team created 12 Feb 2023; he is NOT owner only since Nov 2026 — 19 Nov 2026 is Sajidx's joining date), former player TOP.1RAAD (FFWS BD 2025 Grand Finalist), YouTube @raadvaiyt829 2.08M+ subs, RAAD VAI ESPORTS 214K, TikTok @raadvaiyt.bdtop1 1.1M, face not revealed (bundle character identity), Road to Glory Content Legend 2025 & 2026, and winner of 3 trophies at the Free Fire Glory Award 2026 on 30 October 2026: Best Esports Content Creator, Best Esports Co-Streamer and Best Gameplay Content. Profile: player.html?id=raad
CURRENT SQUAD: ${squad}. Substitute: PRANTO DADA (Arpon Das Pranto, Bomber). Former: ALIF GAMING (Sniper, 332K subs).
LATEST RESULTS: ${latest}
OFFICIAL: FFBPL Season 5 — R1 #1 89pts 2 Booyahs 65 elims; R2 #1 86pts 2 Booyahs 62 elims; R3 #3 58pts qualified. FFWS BD 2025 Grand Final 5th (95pts). Endgame S-02 Champion 3 Dec 2026. Vanguard S02 Grand Final #4 105pts 14 Dec 2026.
CHANNELS: Official Facebook Group https://www.facebook.com/groups/1139101504644099/ ; Raad Vai YT https://www.youtube.com/@raadvaiyt829 ; player channels on their profile pages (players.html). Unofficial tournaments almost daily, usually 7-10 PM BD on Fluxion Force, NitroKnight, KSA, ZA NILOY etc.`;
const named=D.players.find(p=>q.includes(p.id)||q.includes(p.name.toLowerCase().replace("top1-","").replace("top1.",""))||(p.id==="shovo"&&q.includes("shuvo"))||(p.id==="sajidx"&&q.includes("sajid")));
if(named)k+=`\nPLAYER DETAIL: ${compactPlayer(named)}`;
if(q.includes("raad")||q.includes("রাদ")||q.includes("owner")||q.includes("মালিক"))k+=`\nOWNER DETAIL: ${D.owner.bio} Facts: ${D.owner.facts.map(f=>f[0]+": "+f[1]).join("; ")}. Social: ${D.owner.social.map(s=>s[0]+" "+s[1]).join(", ")}.`;
if(/match|result|tournament|unofficial|official|fluxion|vanguard|ffbpl|আজ|ম্যাচ|টুর্নামেন্ট|ফলাফল/.test(q))
k+=`\nRECENT MATCHES: `+D.daily.slice(0,8).map(d=>`${d.date} ${d.title} [${d.type}, ${d.channel}] = ${d.result}${d.stream?" stream:"+d.stream:""}${d.resultLink?" result:"+d.resultLink:""}`).join(" | ");
if(/history|achievement|trophy|glory|award|ইতিহাস|অর্জন|champion/.test(q))
k+=`\nTIMELINE: `+D.timeline.map(t=>t[0]+" "+t[1]).join(" | ");
return k.slice(0,2400)}
function systemPromptFor(qRaw){return `You are TOP 1 AGENT, the official smart assistant of Bangladesh Top 1 (Bangladesh Top 1) Free Fire esports team website. Motto: Remember the name.
Reply in the user's exact language and script: if they write Roman Bangla (Latin letters like 'Owner ke?'), reply fully in Roman Bangla using Latin letters only, no Bangla script. If they write Bangla script, reply in Bangla script. If English, reply in English. Warm, smart, fan-friendly. Always write and pronounce the team name as "Bangladesh Top 1" (spoken: Bangladesh Top One) — never "BD TOP1", never "BD Top ek". Keep answers concise (2-5 sentences or short list) unless detail asked.
For Bangladesh Top 1 team/player/owner/tournament facts use ONLY the knowledge below — never invent results, dates, points, names or links. If a team fact is not in knowledge, say honestly you do not have that verified info yet and point to Matches/Players page or official Facebook group.
You may also answer general questions (Free Fire tips, study, tech, general knowledge, fun chat) helpfully like a smart assistant. Never claim to be Diamond Agent, never mix in Three Idiots Hometown or any school website content; if asked about those, politely say you are Bangladesh Top 1's agent only.
When useful, mention the relevant page as plain text. NAVIGATION ACTIONS: if the user clearly wants to GO somewhere or DO a site action (open a page/profile, play quiz, download wallpaper, join Facebook group, watch YouTube, change theme/language), end your reply with exactly one action tag on its own line: [[ACTION:home]] [[ACTION:players]] [[ACTION:matches]] [[ACTION:achievements]] [[ACTION:gallery]] [[ACTION:fanzone]] [[ACTION:compare]] [[ACTION:quiz]] [[ACTION:wallpaper]] [[ACTION:profile:PLAYERID]] (PLAYERID one of raad,mehedi,shovo,sharin,sajidx,mahfuz,pranto,alif) [[ACTION:fbgroup]] [[ACTION:youtube]] [[ACTION:theme:light]] [[ACTION:theme:dark]] [[ACTION:lang:en]] [[ACTION:lang:bn]]. Only when they ask to go/do, never for pure information questions.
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

/* ---- voice input/output + navigation actions ---- */
const siteLang=()=>localStorage.getItem("bt1_lang")==="en"?"en":"bn";
let voiceOn=localStorage.getItem("bt1_voice")!=="off";
const voiceBtn=panel.querySelector("#daVoice");
function paintVoice(){voiceBtn.textContent=voiceOn?"🔊":"🔇";voiceBtn.setAttribute("aria-pressed",voiceOn)}
paintVoice();
voiceBtn.onclick=()=>{voiceOn=!voiceOn;localStorage.setItem("bt1_voice",voiceOn?"on":"off");paintVoice();if(!voiceOn){stopSpeak()}else speak(siteLang()==="en"?"Bangladesh Top 1 voice replies on":"Bangladesh Top 1 voice reply চালু হলো")};
function spokenText(html){
 return String(html).replace(/<[^>]+>/g," ").replace(/https?:\/\/\S+/g,"")
 .replace(/Bangladesh\s+Top\s*1/gi,"Bangladesh Top One")
 .replace(/BD\s*TOP\s*1/gi,"Bangladesh Top One")
 .replace(/TOP\s*1\s*AGENT/gi,"Top One Agent")
 .replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu,"").replace(/\s+/g," ").trim().slice(0,420)}
function browserSpeak(text){
 if(!("speechSynthesis" in window))return;
 try{speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(text);
 const bn=/[\u0980-\u09FF]/.test(text);
 u.lang=bn?"bn-BD":"en-US";u.rate=.95;u.pitch=.75;
 const vs=speechSynthesis.getVoices();
 const male=/(male|man|david|daniel|george|ravi|hemant|pradeep|deep)/i;
 const v=vs.filter(x=>x.lang&&x.lang.toLowerCase().startsWith(bn?"bn":"en")).sort((a,b)=>(male.test(b.name)?1:0)-(male.test(a.name)?1:0))[0]
       ||vs.find(x=>male.test(x.name));
 if(v)u.voice=v;
 speechSynthesis.speak(u)}catch(_){}}
/* ---- Puck voice (Gemini TTS via Apps Script proxy; browser voice fallback) ---- */
let puckAudio=null,puckCtx=null,puckSeq=0;
function stopSpeak(){puckSeq++;if(window.speechSynthesis)speechSynthesis.cancel();
 if(puckAudio){try{puckAudio.pause()}catch(_){}puckAudio=null}
 if(puckCtx){try{puckCtx.close()}catch(_){}puckCtx=null}}
function playPcmBase64(b64,rate){
 const bin=atob(b64),n=bin.length>>1;
 puckCtx=new (window.AudioContext||window.webkitAudioContext)();
 const buf=puckCtx.createBuffer(1,n,rate||24000),ch=buf.getChannelData(0);
 for(let i=0;i<n;i++){let v=bin.charCodeAt(i*2)|(bin.charCodeAt(i*2+1)<<8);if(v>32767)v-=65536;ch[i]=v/32768}
 const src=puckCtx.createBufferSource();src.buffer=buf;src.connect(puckCtx.destination);src.start();
 return new Promise(res=>{src.onended=res})}
async function puckSpeak(text,seq){
 const ctrl=("AbortController" in window)?new AbortController():null;
 const timer=ctrl?setTimeout(()=>ctrl.abort(),25000):null;
 try{
  const r=await fetch(PROXY_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},
   body:JSON.stringify({mode:"tts",voice:"Puck",text}),signal:ctrl?ctrl.signal:undefined});
  const data=await r.json();
  if(seq!==puckSeq||!voiceOn)return true;
  if(!data||!data.audio)throw new Error("no tts audio");
  const mime=String(data.mimeType||"");
  if(/wav|mp3|mpeg|ogg/i.test(mime)){
   puckAudio=new Audio("data:"+mime+";base64,"+data.audio);
   await puckAudio.play();
  }else{
   const m=mime.match(/rate=(\d+)/);
   await playPcmBase64(data.audio,m?parseInt(m[1],10):24000);
  }
  return true;
 }finally{if(timer)clearTimeout(timer)}}
function speak(html){
 if(!voiceOn)return;
 const text=spokenText(html);if(!text)return;
 stopSpeak();const seq=puckSeq;
 puckSpeak(text,seq).catch(()=>{if(seq===puckSeq&&voiceOn)browserSpeak(text)})}
if("speechSynthesis" in window)speechSynthesis.getVoices();
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const micBtn=panel.querySelector("#daMic");let recog=null,listening=false;
if(!SR){micBtn.disabled=true;micBtn.title="Voice input এই browser-এ নেই — Chrome ব্যবহার করো";micBtn.style.opacity=.45}
micBtn.onclick=()=>{
 if(!SR){addMsg("🎤 দুঃখিত, এই browser-এ voice input নেই। Chrome (Android) ব্যবহার করলে Bangla/English দুটোতেই কথা বলে প্রশ্ন করা যাবে।");return}
 if(listening&&recog){recog.stop();return}
 recog=new SR();recog.lang=siteLang()==="en"?"en-US":"bn-BD";recog.interimResults=true;recog.maxAlternatives=1;
 const inp=panel.querySelector("#daInput");let finalText="";
 recog.onstart=()=>{listening=true;micBtn.classList.add("listening");micBtn.textContent="🔴";inp.placeholder=siteLang()==="en"?"Listening… speak now":"শুনছি… এখন বলো"};
 recog.onresult=e=>{let interim="";for(const r of e.results){if(r.isFinal)finalText+=r[0].transcript;else interim+=r[0].transcript}inp.value=(finalText+interim).trim()};
 recog.onerror=e=>{if(e.error!=="aborted")addMsg(e.error==="not-allowed"?"🎤 Mic permission দাও, তাহলেই কথা শুনতে পারবো।":"🎤 শুনতে পাইনি, আবার try করো।")};
 recog.onend=()=>{listening=false;micBtn.classList.remove("listening");micBtn.textContent="🎤";inp.placeholder="লিখো বা 🎤 চেপে কথা বলো…";
  const v=inp.value.trim();if(v){inp.value="";ask(v)}};
 try{recog.start()}catch(_){}};
const ACTION_PAGES={home:["index.html","Home"],players:["players.html","Players"],matches:["matches.html","Matches"],achievements:["achievements.html","Achievements"],gallery:["gallery.html","Gallery"],fanzone:["fanzone.html","Fan Zone"],compare:["compare.html","Player Compare"],quiz:["quiz.html","Fan Quiz"],social:["social-update.html","Social Update"],wallpaper:["gallery.html","Gallery — wallpaper download"]};
function runAction(act){
 const en=siteLang()==="en";
 if(act.startsWith("profile:")){const id=act.slice(8);const m=id==="raad"?{name:"RAAD VAI YT"}:P(id);if(!m)return false;
  const msg=en?`Opening ${m.name} profile…`:`ঠিক আছে! ${m.name}-এর profile খুলছি…`;addMsg(msg);speak(msg);
  setTimeout(()=>location.href="player.html?id="+id,900);return true}
 if(act==="fbgroup"||act==="youtube"){const url=act==="fbgroup"?"https://www.facebook.com/groups/1139101504644099/":"https://www.youtube.com/@raadvaiyt829";
  const label=act==="fbgroup"?"Official Facebook Group":"Raad Vai YT YouTube";
  const msg=en?`Tap to open ${label} (external site):`:`${label}-এ যেতে নিচের button-এ tap করো (external site):`;
  addMsg(`${msg}<br><a class="da-action-btn" href="${url}" target="_blank" rel="noopener">👉 ${label} খোলো</a>`);speak(msg);return true}
 if(act.startsWith("theme:")){const t=act.slice(6);const cur=localStorage.getItem("bt1_theme")==="light"?"light":"dark";
  const msg=cur===t?(en?`Already in ${t} mode.`:`আগে থেকেই ${t==="light"?"light":"dark"} mode-এ আছো।`):(en?`Switching to ${t} mode…`:`${t==="light"?"Light":"Dark"} mode করছি…`);
  addMsg(msg);speak(msg);if(cur!==t)setTimeout(()=>{localStorage.setItem("bt1_theme",t);location.reload()},900);return true}
 if(act.startsWith("lang:")){const l=act.slice(5);const cur=siteLang();
  const msg=cur===l?(l==="en"?"Already in English.":"আগে থেকেই বাংলায় আছো।"):(l==="en"?"Switching to English…":"বাংলা করে দিচ্ছি…");
  addMsg(msg);speak(msg);if(cur!==l)setTimeout(()=>{localStorage.setItem("bt1_lang",l);location.reload()},900);return true}
 const pg=ACTION_PAGES[act];if(!pg)return false;
 const msg=en?`Taking you to ${pg[1]}…`:`ঠিক আছে! ${pg[1]} page-এ নিয়ে যাচ্ছি…`;addMsg(msg);speak(msg);
 setTimeout(()=>location.href=pg[0],900);return true}
function detectAction(text){
 const q=" "+text.toLowerCase()+" ";
 const verb=/(nao|niye|niya|khulo|khule|open|go to|take me|dekhao|dekha|jabo|jete|chol|khelbo|khelte|download|korbo|koro|kor|change|switch|নাও|নিয়ে|খোলো|খুল|দেখাও|যাবো|যেতে|চলো|খেলবো|করো|কর|দাও)/.test(q);
 if(!verb)return null;
 if(/(light mode|light theme|লাইট)/.test(q))return "theme:light";
 if(/(dark mode|dark theme|ডার্ক)/.test(q))return "theme:dark";
 if(/(english|ইংরেজি|ingreji)/.test(q)&&/(koro|kor|change|switch|করো|কর)/.test(q))return "lang:en";
 if(/(bangla|বাংলা)/.test(q)&&/(koro|kor|change|switch|করো|কর)/.test(q))return "lang:bn";
 if(/(facebook group|fb group|ফেসবুক গ্রুপ|গ্রুপে|group e|group-এ)/.test(q))return "fbgroup";
 if(/(youtube|ইউটিউব)/.test(q))return "youtube";
 if(/(wallpaper|ওয়ালপেপার)/.test(q))return "wallpaper";
 if(/(quiz|কুইজ)/.test(q))return "quiz";
 if(/(compare|কমপেয়ার|তুলনা)/.test(q))return "compare";
 const named=[["raad",/(raad|রাদ|owner|মালিক)/],["mehedi",/(mehedi|মেহেদি)/],["shovo",/(shovo|shuvo|শোভো|শুভ)/],["sharin",/(sharin|শারিন)/],["sajidx",/(sajid|সাজিদ)/],["mahfuz",/(mahfuz|মাহফুজ)/],["pranto",/(pranto|প্রান্ত)/],["alif",/(alif|আলিফ)/]].find(([,r])=>r.test(q));
 if(named&&/(profile|প্রোফাইল|page|পেজ)/.test(q))return "profile:"+named[0];
 if(/(matches|match page|ম্যাচ|result page|ফলাফল)/.test(q))return "matches";
 if(/(players|roster|squad|প্লেয়ার|দল)/.test(q))return "players";
 if(/(achievements|trophy|অর্জন)/.test(q))return "achievements";
 if(/(gallery|গ্যালারি|ছবি)/.test(q))return "gallery";
 if(/(fan zone|fanzone|ফ্যান)/.test(q))return "fanzone";
 if(/(home|হোম|homepage)/.test(q))return "home";
 if(named)return "profile:"+named[0];
 return null}
async function ask(text){addMsg(text.replace(/</g,"&lt;"),true);
const localAct=detectAction(text);
if(localAct&&runAction(localAct)){chatHistory.push({role:"User",text},{role:"TOP 1 AGENT",text:"[action "+localAct+"]"});return}
const ty=addMsg('<span class="typing"><i></i><i></i><i></i></span>');
let replyHtml,gemAct=null;
try{let reply=await askGemini(text);
const m=reply.match(/\[\[ACTION:([a-z]+(?::[a-z]+)?)\]\]/i);
if(m){gemAct=m[1].toLowerCase();reply=reply.replace(m[0],"").trim()}
replyHtml=formatReply(reply);
chatHistory.push({role:"User",text},{role:"TOP 1 AGENT",text:reply.slice(0,400)});
}catch(e){ /* fallback: instant local knowledge base */
replyHtml=answer(text);
chatHistory.push({role:"User",text},{role:"TOP 1 AGENT",text:replyHtml.replace(/<[^>]+>/g,"").slice(0,400)});}
ty.innerHTML=replyHtml;msgs.scrollTop=msgs.scrollHeight;speak(replyHtml);
if(gemAct)setTimeout(()=>runAction(gemAct),700)}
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
 if(m.id==="raad")return `<div class="hero-frame"><img src="${A.raad}" alt="${m.name} bundle character on a golden royal throne with crown — TOP 1 king pose"></div>`;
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
<h3>${esc(m.title)}</h3><p>${esc((window.BT1&&BT1.lang==='en'&&m.noteEn)?m.noteEn:m.note)}</p>${badges?`<div class="result-badges">${badges}</div>`:""}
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
(scope||document).querySelectorAll(".tilt").forEach(c=>{c.onmousemove=e=>{if(document.documentElement.dataset.gfx&&document.documentElement.dataset.gfx!=="high")return;const r=c.getBoundingClientRect();
const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
c.style.transform=`perspective(800px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-6px)`};
c.onmouseleave=()=>c.style.transform=""})}
window.BT1={iconFor,socialBtns,playerCard,matchCard,scheduledCard,bindTilt,memberImg,ICONS,esc};
/* footer socials */
const fs=document.getElementById("footerSocial");
if(fs&&D.owner)fs.innerHTML=socialBtns(D.owner.social.concat([["Facebook Group","https://www.facebook.com/groups/1139101504644099/"]]));
})();

/* ===== v5 features: live banner, theme, language, reminder, wallpaper ===== */
(function(){
const A=window.BT1_ASSETS||{},D=window.BT1_DATA||{};
const lang=localStorage.getItem("bt1_lang")==="en"?"en":"bn";
const theme=localStorage.getItem("bt1_theme")==="light"?"light":"dark";
document.documentElement.dataset.theme=theme;
document.documentElement.lang=lang==="en"?"en":"bn";
const T={
bn:{live:"LIVE চলছে",watch:"Watch Stream",compare:"Compare",quiz:"Quiz",themeLight:"☀️ Light",themeDark:"🌙 Dark",langBtn:"EN",reminder:"Match Reminder",wallpaper:"📱 Wallpaper",downloadApp:"📱 Download Our Application"},
en:{live:"LIVE NOW",watch:"Watch Stream",compare:"Compare",quiz:"Quiz",themeLight:"☀️ Light",themeDark:"🌙 Dark",langBtn:"বাংলা",reminder:"Match Reminder",wallpaper:"📱 Wallpaper",downloadApp:"📱 Download Our Application"}}[lang];
/* English bios (verified facts, translated) */
const BIO_EN={
raad:"One of Bangladesh's biggest YouTubers, Raad Vai YT has been the owner of Bangladesh Top 1 from the very beginning (team created 12 February 2023). His face has never been revealed, so he presents himself everywhere through his iconic in-game bundle character. He himself played the FFWS Bangladesh Grand Final in 2025 as TOP.1RAAD and has led the squad as team owner from the start. Road to Glory Content Legend in both 2025 and 2026. On 30 October 2026 he won 3 trophies at the Free Fire Glory Award 2026 — Best Esports Content Creator, Best Esports Co-Streamer and Best Gameplay Content.",
mehedi:"The team's sniper and in-game leader. He joined BD TOP1 on 20 July 2025 and led the team at the FFWS Bangladesh 2025 Grand Final (5th). Famous for long-range AWM sniping highlights, with 80K+ subscribers on MEHEDI PRIME. His motto: “WORK HARD DREAM BIG KEEP SUPPORTING.”",
shovo:"The squad's headshot-machine rusher and the longest-serving player on the current roster — with BD TOP1 since 24 October 2024. FFWS Bangladesh 2025 finalist and Road To Glory 2026 runner-up. In November 2026 he went viral with 23 kills in a 39-kill team BOOYAH. 121K subscribers on SHOVO 69x!",
sharin:"BD TOP1's newest signing. He joined from The Goat on 3 December 2026 as support (support + second rusher), reuniting with former teammate Sajidx — their chemistry is the fans' biggest hope. He immediately earned a place in the FFBPL Season 5 starting five.",
sajidx:"The squad's most decorated player. Clash Masters Bangladesh 2026 Spring champion and tournament MVP with The Goat, then FFBPL Season 4 champion and 4th at FFMAI 2026 Fall. He joined BD TOP1 on 19 November 2026 to a hero's welcome: “A Champion Has Arrived!” Famous for grenade/bomber plays and a viral 1v4 clutch against RRQ. Tagline: “SAJIDx FOR A REASON.”",
mahfuz:"“Mahfuz Bhai” — the support backbone of BD TOP1, with the team since 20 July 2025. He played the FFWS Bangladesh 2025 Grand Final run (5th) and the 2026 Fall final. Fans still share his 1v4 clutch against EXE in FFWS Spring 2026. 75K subscribers on MAHFUZ BHAI, with grinding livestreams almost every day.",
pranto:"The elder brother of the Top 1 family — “Pranto Dada”. FFWS Bangladesh 2025 finalist, Road To Glory 2026 runner-up, and Captain of the Year nominee at Glory Awards 2026. After Sajidx arrived he moved from the starting five to substitute, but never left the team — he still streams daily as TOP1-PRANT0 and gave a 40-kill BR masterclass in Dec 2026. Fans are campaigning for his comeback.",
alif:"Former BD TOP1 sniper and the biggest creator to wear the TOP1 jersey — 332K YouTube subscribers. He changed his IGN to TOP1-ALIF in Aug 2025 and played the FFWS Bangladesh 2025 Grand Final and FFMAI 2025. Valued at ৳35,000 by Crossroads Crushers in the Jan 2026 CPL, he transferred to WorthyWay in Feb 2026. To fans he will forever be “Top1 Alif”."};
/* EN dictionary: exact/partial text replacements (BN -> EN) */
const DICT=[
["Owner ","Owner "],["-র team — Bangladesh-এর গর্ব। FFWS Grand Finalist, FFBPL Season 5 table topper, আর প্রতিদিন unofficial tournament-এ লড়াই। এটাই BD TOP1-এর অফিসিয়াল হোম।","'s team — the pride of Bangladesh. FFWS Grand Finalist, FFBPL Season 5 table topper, fighting in unofficial tournaments every day. This is the official home of BD TOP1."],
["🔥 Daily Match Update","🔥 Daily Match Update"],["Meet The Squad →","Meet The Squad →"],
["👑 TEAM OWNER","👑 TEAM OWNER"],["Meet The Owner","Meet The Owner"],
["👑 Team Owner • Former TOP.1RAAD","👑 Team Owner • Former TOP.1RAAD"],
["শুরু থেকেই Bangladesh Top 1-এর owner (team created 12 February 2023) — Bangladesh-এর অন্যতম biggest YouTuber, face reveal হয়নি, iconic bundle character-ই তার পরিচয়। Free Fire Glory Award 2026-এ ৩টা trophy-র মালিক 🏆","Owner of Bangladesh Top 1 from the very beginning (team created 12 February 2023) — one of Bangladesh's biggest YouTubers, face never revealed, his iconic bundle character is his identity. Winner of 3 trophies at the Free Fire Glory Award 2026 🏆"],
["YouTube Subscribers","YouTube Subscribers"],["View Profile →","View Profile →"],
["OUR STORY","OUR STORY"],["About The Team","About The Team"],["Read more ↓","Read more ↓"],["Read less ↑","Read less ↑"],
["Bangladesh Top 1, সবার কাছে BD TOP1 — বাংলাদেশের Free Fire esports-এর একটা নাম, যার গল্পটা শুধু trophy দিয়ে মাপা যায় না। সবুজ মাঠ আর লাল সূর্যের রঙ বুকে নিয়ে এই দলটা প্রতিটা match-এ নামে একটাই বিশ্বাস নিয়ে: “Remember the name।” দেশের সবচেয়ে বড় মঞ্চ FFWS Bangladesh 2025-এর Grand Final-এ 5th place পাওয়ার পর থেকে BD TOP1 প্রমাণ করেছে, তারা শুধু অংশ নিতে আসে না — তারা শীর্ষের জন্যই লড়ে।","Bangladesh Top 1, known to everyone as BD TOP1, is a name in Bangladesh Free Fire esports whose story cannot be measured by trophies alone. Carrying the green field and red sun in their hearts, this team enters every match with one belief: “Remember the name.” Since finishing 5th at the FFWS Bangladesh 2025 Grand Final, the country's biggest stage, BD TOP1 has proven they do not come just to participate — they fight for the top."],
["সেই Grand Final-এর মঞ্চে দলটার হয়ে লড়েছিলেন Raad, Mehedi, Alif, Mahfuz আর Pranto — 95 points নিয়ে Global Finals-এর স্বপ্নটা হাতের নাগালের একটু বাইরে থেকে গেলেও, ওই লড়াইটাই BD TOP1-কে বাংলাদেশের Free Fire ভক্তদের হৃদয়ে জায়গা করে দেয়। এরপর দলটা খেলেছে Free Fire MAX Asia Invitational (FFMAI) 2025-এর মতো আন্তর্জাতিক মঞ্চে, আর FFWS Bangladesh 2026-এর Spring ও Fall — দুই season-এই দেশের সেরা দলগুলোর সাথে টক্কর দিয়েছে। হার-জিত যাই হোক, BD TOP1 কখনো মাঠ ছেড়ে যায়নি; প্রতিটা season-এ তারা ফিরে এসেছে আরও শক্ত হয়ে।","Raad, Mehedi, Alif, Mahfuz and Pranto fought for the team on that Grand Final stage. With 95 points the Global Finals dream stayed just out of reach, but that fight won BD TOP1 a place in the hearts of Bangladesh Free Fire fans. The team went on to play international stages like the Free Fire MAX Asia Invitational (FFMAI) 2025, and battled the country's best in both FFWS Bangladesh 2026 Spring and Fall. Win or lose, BD TOP1 never left the field; every season they returned stronger."],
["এই দলটার যাত্রা শুরু 12 February 2023 (official team site অনুযায়ী), আর বাংলাদেশের অন্যতম biggest YouTuber Raad Vai YT শুরু থেকেই দলটার owner — তিনি নিজে TOP.1RAAD নামে এই দলের হয়ে খেলেছেনও। তাঁর face reveal হয়নি, কিন্তু তাঁর iconic bundle character-ই কোটি ভক্তের কাছে তাঁর পরিচয়। 30 October 2026-এ তিনি Free Fire Glory Award 2026-এ একাই ৩টা trophy জেতেন — Best Esports Content Creator, Best Esports Co-Streamer ও Best Gameplay Content। 2026 সালের শেষে আসে নতুন অধ্যায়: 19 November Sajidx আর 3 December Sharin দলে যোগ দেন, আর Mehedi-র নেতৃত্বে Shovo7 ও Mahfuz-কে নিয়ে গড়ে ওঠে আজকের starting five।","This team's journey began on 12 February 2023 (according to the official team site), and Raad Vai YT, one of Bangladesh's biggest YouTubers, has been the team owner from the very beginning — he himself played for this team as TOP.1RAAD. His face has never been revealed, but his iconic bundle character is his identity to millions of fans. On 30 October 2026 he won 3 trophies at the Free Fire Glory Award 2026 — Best Esports Content Creator, Best Esports Co-Streamer and Best Gameplay Content. A new chapter began at the end of 2026: Sajidx joined on 19 November and Sharin on 3 December, and with Mehedi leading Shovo7 and Mahfuz, today's starting five was formed."],
["নতুন এই squad-এর শক্তির প্রমাণ মিলেছে FFBPL Season 5-এ — Round 1-এ 89 points আর Round 2-তে 86 points নিয়ে টানা দুই round-এই table-এর শীর্ষে, তারপর Round 3 থেকেও qualify করে সামনে এগিয়ে গেছে দলটা। শুধু official tournament-ই নয়, প্রায় প্রতিদিনই BD TOP1 খেলে unofficial tournament — Fluxion Force, NitroKnight-সহ নানা org-এর channel-এ, সন্ধ্যা থেকে গভীর রাত পর্যন্ত। Vanguard Championship Season 02-এর Grand Final-এ 105 points আর Endgame Series-এ champion হওয়ার মুহূর্তগুলোই বলে দেয়, এই দলটা প্রতিদিন নিজেদের প্রমাণ করতে নামে।","The new squad proved its strength in FFBPL Season 5 — topping the table in back-to-back rounds with 89 points in Round 1 and 86 in Round 2, then qualifying from Round 3 as well. Beyond official tournaments, BD TOP1 plays unofficial tournaments almost every day on channels like Fluxion Force and NitroKnight, from evening to late night. Moments like 105 points in the Vanguard Championship Season 02 Grand Final and becoming Endgame Series champions show this team proves itself every single day."],
["BD TOP1-এর গল্প আসলে একটা বিশ্বাসের গল্প — বাংলাদেশের ছেলেরা পারবে, শীর্ষে উঠবেই। প্রতিটা Booyah, প্রতিটা clutch, প্রতিটা হারের পর আবার ঘুরে দাঁড়ানো — সব মিলিয়েই এই দল। আর এই গল্পের পরের পৃষ্ঠাটা লেখা হচ্ছে প্রতিদিন, প্রতিটা match-এ।","The story of BD TOP1 is really a story of belief — the boys of Bangladesh can do it, they will rise to the top. Every Booyah, every clutch, every comeback after a loss — together they make this team. And the next page of this story is being written every day, in every match."],
["🔴 LATEST RESULTS","🔴 LATEST RESULTS"],["Latest Matches","Latest Matches"],["⚔️ Unofficial Results","⚔️ Unofficial Results"],["🏆 Official","🏆 Official"],
["THE SQUAD","THE SQUAD"],["Roster Preview","Roster Preview"],["Current starting five — পুরো roster, substitute আর former legends Players page-এ।","The current starting five — full roster, substitute and former legends on the Players page."],["Full Roster →","Full Roster →"],
["EXPLORE BD TOP1","EXPLORE BD TOP1"],["More To Explore","More To Explore"],["সবকিছু এখন আলাদা page-এ সাজানো — যেটা দেখতে চাও, সেখানে যাও।","Everything is arranged on separate pages — go wherever you want."],
["Owner Raad Vai YT আর পুরো squad-এর profile, facts ও socials।","Owner Raad Vai YT and the full squad — profiles, facts and socials."],["View Players →","View Players →"],
["Daily Matches","Daily Matches"],["প্রতিদিনের unofficial tournament আর official match-এর সব result।","All daily unofficial tournament and official match results."],["View Matches →","View Matches →"],["আরো match দেখো ↓","See more matches ↓"],
["Achievements","Achievements"],["FFWS Grand Final থেকে FFBPL table topper — verified trophy road।","From FFWS Grand Final to FFBPL table topper — the verified trophy road."],["View Journey →","View Journey →"],
["Gallery","Gallery"],["Owner ও squad-এর আসল ছবি, বড় করে দেখার lightbox সহ।","Real photos of the owner and squad, with a lightbox to view large."],["View Gallery →","View Gallery →"],
["Official Facebook Group","Official Facebook Group"],["BD TOP1-এর official fan group — match update, result আর আড্ডা।","BD TOP1's official fan group — match updates, results and adda."],["Join Group →","Join Group →"],
["Fan Zone","Fan Zone"],["TOP 1 AGENT-এর সাথে chat, official channels আর fan message।","Chat with TOP 1 AGENT, official channels and fan messages."],["Join Fan Zone →","Join Fan Zone →"],
["Players & Roster","Players & Roster"],["Owner Raad Vai YT, current starting five, substitute আর former legends — কার্ডে ক্লিক করলেই আলাদা page-এ full profile, সব তথ্যসহ।","Owner Raad Vai YT, the current starting five, substitute and former legends — click a card for the full profile on its own page."],
["Owner","Owner"],["All Players","All Players"],["Current Squad","Current Squad"],["Substitute / Former","Substitute / Former"],
["Matches & Results","Matches & Results"],["All ","All "],["⚔️ Unofficial Results ","⚔️ Unofficial Results "],["🏆 Official Results ","🏆 Official Results "],
["Tournament, channel বা result খুঁজো…","Search tournament, channel or result…"],["Channel","Channel"],["সব channel","All channels"],["Share page ↗","Share page ↗"],
["কিছু পাওয়া যায়নি","Nothing found"],["Search বা channel filter বদলে আবার try করো।","Change the search or channel filter and try again."],["Reset filters","Reset filters"],
["📌 সততা note: যেখানে placement/points verified না, সেখানে “Played / Finalist” লেখা আছে — অনুমান করে result বানানো হয় না। আজকের match জানতে ","📌 Honesty note: where placement/points are not verified, it says “Played / Finalist” — results are never made up. To know today's match, ask "],
["-কে জিজ্ঞেস করো।","."],
["টি match"," matches"],["টি "," "],[" দেখানো হচ্ছে"," shown"],["টি champion / #1 finish"," champion / #1 finishes"],["মোট verified ","total verified "],["🔴 Today — আজকের update","🔴 Today — today's update"],["Yesterday — গতকাল","Yesterday"],["Earlier","Earlier"],
["Standings verified","Standings verified"],["Share ↗","Share ↗"],["🔴 Watch Stream","🔴 Watch Stream"],["🏆 Watch Result","🏆 Watch Result"],["⚔️ Unofficial","⚔️ Unofficial"],["🏆 Official","🏆 Official"],
["Achievements & Journey","Achievements & Journey"],["Verified tournament journey — কোনো বানানো title নয়, শুধু প্রমাণিত result।","The verified tournament journey — no made-up titles, only proven results."],
["TEAM TIMELINE","TEAM TIMELINE"],["Journey Timeline","Journey Timeline"],["TOURNAMENT RECORD","TOURNAMENT RECORD"],["Tournaments Table","Tournaments Table"],
["সাম্প্রতিক verified tournament entry — date, channel, type আর result এক নজরে।","Recent verified tournament entries — date, channel, type and result at a glance."],
["Date","Date"],["Tournament","Tournament"],["Type","Type"],["Result","Result"],["🔥 Daily Match Details দেখো","🔥 See Daily Match Details"],
["MEDIA","MEDIA"],["Owner ও squad-এর আসল ছবি — ক্লিক করলে বড় করে দেখা যাবে।","Real photos of the owner and squad — click to view large."],
["💚 FAN ZONE","💚 FAN ZONE"],["Fan Zone & TOP 1 AGENT","Fan Zone & TOP 1 AGENT"],
["Team নিয়ে যেকোনো প্রশ্ন TOP 1 AGENT-কে করো, official channel-এ follow করো, আর fan message পাঠাও।","Ask TOP 1 AGENT anything about the team, follow the official channels, and send a fan message."],
["BD TOP1-এর official AI assistant। Daily match update, player info, owner Raad Vai YT, tournament result — বাংলায় প্রশ্ন করলেই উত্তর!","BD TOP1's official AI assistant. Daily match updates, player info, owner Raad Vai YT, tournament results — ask in Bangla or English!"],
["👑 Chat শুরু করো","👑 Start Chat"],["Official Channels","Official Channels"],["Send Fan Message","Send Fan Message"],
["তোমার নাম","Your name"],["Your name","Your name"],["Message","Message"],["BD TOP1-এর জন্য শুভকামনা লেখো…","Write your wishes for BD TOP1…"],["Save Message 💌","Save Message 💌"],
["Facebook Group • BD TOP1 fans","Facebook Group • BD TOP1 fans"],["subscribers","subscribers"],["followers","followers"],
["← Back to Players","← Back to Players"],["PROFILE INFO","PROFILE INFO"],["Profile Info","Profile Info"],["ABOUT","ABOUT"],["TROPHY ROAD","TROPHY ROAD"],["FOLLOW","FOLLOW"],["Socials","Socials"],["THE FAMILY","THE FAMILY"],["Other Members","Other Members"],["🔥 Daily Match Update দেখো","🔥 See Daily Match Update"],
["👑 Owner","👑 Owner"],["Substitute","Substitute"],["Former Player","Former Player"],["Official social link শীঘ্রই আসছে","Official social links coming soon"],
["Face reveal হয়নি — bundle character-ই তার পরিচয়","Face never revealed — the bundle character is his identity"],
["না — bundle character-ই তার পরিচয়","No — the bundle character is his identity"],
["Home","Home"],["Players","Players"],["Matches","Matches"],
["Remember the name • Owner: Raad Vai YT • Free Fire Esports • Bangladesh 🇧🇩","Remember the name • Owner: Raad Vai YT • Free Fire Esports • Bangladesh 🇧🇩"],
["Results verified from Liquipedia, official team site & tournament records.","Results verified from Liquipedia, official team site & tournament records."],
["আজকের match update","Today's match update"],["Owner কে?","Who is the owner?"],["Player list","Player list"],["Latest result","Latest result"],["FFBPL S5 result","FFBPL S5 result"],
["যেকোনো প্রশ্ন করো — BD TOP1 বা অন্য কিছু…","Ask anything — BD TOP1 or beyond…"],
["আসসালামু আলাইকুম! 👑 আমি ","Assalamu Alaikum! 👑 I am "],
[", Bangladesh Top 1-এর official assistant।\nTeam, player, owner Raad Vai YT, daily tournament update সহ যেকোনো প্রশ্নের উত্তর দিতে পারি — আমি এখন Gemini-powered smart agent! 🧠",", the official assistant of Bangladesh Top 1.\nI can answer anything — team, players, owner Raad Vai YT, daily tournament updates — I am now a Gemini-powered smart agent! 🧠"],
["👑 Owner: Raad Vai YT — 2.08M+ Subscribers","👑 Owner: Raad Vai YT — 2.08M+ Subscribers"],
["📺 প্রতিদিন Unofficial Tournament — সন্ধ্যা ৭টা–রাত ১০টা","📺 Unofficial Tournaments Daily — 7 PM to 10 PM"],
["🇧🇩 FFWS BD 2025 Grand Final — 5th Place","🇧🇩 FFWS BD 2025 Grand Final — 5th Place"],
["💚 Remember the name","💚 Remember the name"],
["Team Created","Team Created"],
["Game 1 (Bermuda) BOOYAH 🔥 12 finalist-এর মধ্যে 4th।","Game 1 (Bermuda) BOOYAH 🔥 4th among 12 finalists."],
["দুই player পাশাপাশি — role, facts, achievements compare করো।","Two players side by side — compare role, facts and achievements."],
["১০টা verified প্রশ্ন — দেখি তুমি কত বড় BD TOP1 fan!","10 verified questions — let's see how big a BD TOP1 fan you are!"],
["RAAD VAI YT নামে entry, 6 maps।","Entered as RAAD VAI YT, 6 maps."],
["8 maps, Titan/X2/A1-দের সাথে final।","8 maps, final with Titan/X2/A1."],
["Top 12-তে থেকে Grand Final নিশ্চিত।","Stayed in the Top 12 to confirm the Grand Final."],
["A1 Esports-এর ঠিক পেছনে, মাত্র 1 point difference!","Right behind A1 Esports, only 1 point difference!"],
["Team Infinity-র ঠিক পেছনে।","Right behind Team Infinity."],
["40,000 BDT pool — Champion Rush-এ BD TOP1 champion!","40,000 BDT pool — BD TOP1 champion in Champion Rush!"],
["12 finalist-এর একজন BD TOP1।","BD TOP1 is one of the 12 finalists."],
["Bangladesh Top 1-এর যাত্রা শুরু (official team site অনুযায়ী) — Raad Vai YT শুরু থেকেই team owner।","The journey of Bangladesh Top 1 begins (according to the official team site) — Raad Vai YT has been team owner from the very beginning."],
["Dhaka-তে Grand Final-এ 95 points নিয়ে 5th। Global Finals থেকে মাত্র প্রায় 4 points দূরে।","5th with 95 points at the Grand Final in Dhaka. Only about 4 points away from the Global Finals."],
["Free Fire MAX Asia Invitational-এ participation.","Participation in the Free Fire MAX Asia Invitational."],
["Fall-এ 11th, 64 points, BDT 60,000 prize।","11th in Fall, 64 points, BDT 60,000 prize."],
["প্রতিটা ছবি থেকে 1080×1920 phone wallpaper-ও download করা যাবে 📱","You can also download a 1080×1920 phone wallpaper from every photo 📱"],
["Match Reminder চালু করো","Turn On Match Reminder"],
["🌆 সন্ধ্যা ৭টা (7 PM)","🌆 7 PM slot"],["🌙 রাত ১০টা (10 PM)","🌙 10 PM slot"],
["🧠 Fan Quiz খেলো","🧠 Play Fan Quiz"],["⏰ Reminder চালু করো","⏰ Turn Reminder On"],
["TOP.1RAAD হিসেবে খেলেছেন, team 5th place।","Played as TOP.1RAAD, team finished 5th."],
["টানা দুইবার Content Legend।","Content Legend two times in a row."],
["Bangladesh Top 1 তৈরি হয় 12 February 2023 — Raad Vai YT শুরু থেকেই team owner।","Bangladesh Top 1 was created on 12 February 2023 — Raad Vai YT has been team owner from the very beginning."],
["শুরু থেকেই Team Owner (Team created 12 February 2023)","Team Owner from the very beginning (team created 12 Feb 2023)"],
["Sajidx signing — “A Champion Has Arrived!”","Sajidx signing — “A Champion Has Arrived!”"],
["Average views/stream অনুযায়ী শীর্ষে।","Top by average views per stream."],
["(দ্রুত বাড়ছে)","(growing fast)"],["The Goat-এর হয়ে।","With The Goat."],
["Asia level-এ 4th place।","4th place at Asia level."],
["BD TOP1-এর হয়ে R1–R2 1st।","1st in R1–R2 with BD TOP1."],
["একই রাতে ৩টা trophy: Best Esports Content Creator, Best Esports Co-Streamer ও Best Gameplay Content।","3 trophies in one night: Best Esports Content Creator, Best Esports Co-Streamer and Best Gameplay Content."],
["Free Fire Glory Award 2026 — Owner Raad Vai YT-র 3 Trophies 🏆","Free Fire Glory Award 2026 — Owner Raad Vai YT wins 3 Trophies 🏆"],
["Best Esports Content Creator, Best Esports Co-Streamer ও Best Gameplay Content — একই রাতে ৩টা trophy owner Raad Vai YT-র।","Best Esports Content Creator, Best Esports Co-Streamer and Best Gameplay Content — 3 trophies in one night for owner Raad Vai YT."],
["আজ রাত 7:00 PM","Tonight 7:00 PM"],
["আজ রাত ৭টায় Quarter Final 🔥 50,000 BDT prize pool, 12 teams — BD TOP1 সবার উপরে!","Quarter Final tonight at 7:00 PM. 50,000 BDT prize pool, 12 teams including Bangladesh Top 1."],
["হিসেবে","as"],["অনুযায়ী","according to"],["খেলেছেন","played"],["জন্য","for"],["সাথে","with"],["থেকে","from"],["হয়ে","with"],["করে","doing"],["আছে","is"],["নিয়ে","with"],["মধ্যে","among"],["ঠিক","right"],["পেছনে","behind"],["শুধু","only"],["আর","and"],["ও","and"],["এ","in"],["এর","of"],["টা",""],["টি",""],["গুলো",""],["দের",""],["কে",""],["তে",""],["য়",""],["।","."]
,["বাংলাদেশের","Bangladesh's"],["অংশগ্রহণ।","participation."],["অংশগ্রহণ","participation"]
];
function translateNode(root){
 if(lang!=="en"||!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{
   const p=n.parentElement;if(!p||["SCRIPT","STYLE","TEXTAREA"].includes(p.tagName)||p.closest(".gfx-overlay,.gfx-btn"))return NodeFilter.FILTER_REJECT;
   return n.nodeValue.trim()?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(n=>{let v=n.nodeValue;DICT.forEach(([a,b])=>{if(a!==b&&v.includes(a))v=v.split(a).join(b)});if(v!==n.nodeValue)n.nodeValue=v});
 root.querySelectorAll&&root.querySelectorAll("[placeholder]").forEach(el=>{let v=el.placeholder;DICT.forEach(([a,b])=>{if(v.includes(a))v=v.split(a).join(b)});el.placeholder=v});
}
/* nav controls + extra links */
function injectNav(){
 const links=document.getElementById("links");if(!links||links.dataset.v5)return;links.dataset.v5=1;
 const path=location.pathname.split("/").pop()||"index.html";
 [["compare.html",T.compare],["quiz.html",T.quiz],["download-app.html",T.downloadApp],["message.html","💚 A Message For Everyone"]].forEach(([href,label])=>{
   const a=document.createElement("a");a.href=href;a.textContent=label;
   if(path===href){a.className="active";a.setAttribute("aria-current","page")}links.appendChild(a)});
 const ctr=document.createElement("span");ctr.className="nav-ctr";
 const tb=document.createElement("button");tb.type="button";tb.className="nav-btn nav-btn-icon";tb.textContent=theme==="light"?"🌙":"☀️";tb.title=theme==="light"?T.themeDark:T.themeLight;
 tb.setAttribute("aria-label","Toggle dark/light theme");
 tb.onclick=()=>{localStorage.setItem("bt1_theme",theme==="light"?"dark":"light");location.reload()};
 const lb=document.createElement("button");lb.type="button";lb.className="nav-btn";lb.textContent=T.langBtn;
 lb.setAttribute("aria-label","Switch language English/Bangla");
 lb.onclick=()=>{localStorage.setItem("bt1_lang",lang==="en"?"bn":"en");location.reload()};
 ctr.append(tb,lb);
 const burger=document.getElementById("burger");
 if(burger&&burger.parentNode)burger.parentNode.insertBefore(ctr,burger);else links.appendChild(ctr);
 const fl=document.querySelector(".footer-links");
 if(fl&&!fl.dataset.v5){fl.dataset.v5=1;[["compare.html",T.compare],["quiz.html",T.quiz],["download-app.html",T.downloadApp]].forEach(([h,l])=>{const a=document.createElement("a");a.href=h;a.textContent=l;fl.appendChild(a)})}
}
/* LIVE banner (homepage) */
function liveEntry(){
 /* Auto-expiry: banner removes itself after endsAt, or 6h after startedAtISO, or if daily entry is not today (Dhaka). */
 const now=Date.now();
 const fresh=x=>{
   if(x.endsAt&&now>Date.parse(x.endsAt))return false;
   if(x.startedAtISO&&now-Date.parse(x.startedAtISO)>6*3600*1000)return false;
   return true;
 };
 if(D.live&&(D.live.title||D.live.link)&&fresh(D.live))return D.live;
 const today=new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Dhaka"});
 const m=(D.daily||[]).find(x=>(x.live===true||String(x.status||x.result||"").toUpperCase()==="LIVE")&&(!x.iso||x.iso===today)&&fresh(x));
 return m?{title:m.title,channel:m.channel,link:m.stream||m.link,startedAt:m.time||""}:null;
}
function injectLive(){
 const path=location.pathname.split("/").pop()||"index.html";
 if(path!=="index.html"&&path!=="")return;
 const live=liveEntry();if(!live)return;
 const main=document.querySelector("main");if(!main||document.getElementById("liveBanner"))return;
 const b=document.createElement("div");b.id="liveBanner";b.className="live-banner";b.setAttribute("role","alert");
 b.innerHTML=`<span class="live-dot" aria-hidden="true"></span><b>🔴 ${T.live}:</b><span class="live-title">${live.title||"BD TOP1 Match"}${live.channel?" • "+live.channel:""}${live.startedAt?" • "+live.startedAt:""}</span>${live.link?`<a class="btn live-btn" href="${live.link}" target="_blank" rel="noopener">🔴 ${T.watch} →</a>`:""}`;
 main.prepend(b);
}
/* reminder engine */
function reminderState(){try{return JSON.parse(localStorage.getItem("bt1_reminder")||"{}")}catch(_){return{}}}
function saveReminder(s){localStorage.setItem("bt1_reminder",JSON.stringify(s))}
function notify(title,body,url){
 if(!("Notification" in window)||Notification.permission!=="granted")return false;
 try{const n=new Notification(title,{body,icon:A.logo||undefined});n.onclick=()=>{window.focus();if(url)location.href=url};return true}catch(_){return false}
}
function reminderTick(){
 const s=reminderState();if(!s.enabled)return;
 const now=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Dhaka"}));
 const today=now.toISOString().slice(0,10),mins=now.getHours()*60+now.getMinutes();
 (s.slots||[19,22]).forEach(h=>{
   const key=today+"-"+h;
   if(mins>=h*60&&mins<h*60+15&&s.lastSlot!==key){
     s.lastSlot=key;saveReminder(s);
     notify("🔴 BD TOP1 Match Time!",lang==="en"?`Usual ${h===19?"7 PM":"10 PM"} tournament slot — check today's match update.`:`সাধারণত ${h===19?"সন্ধ্যা ৭টা":"রাত ১০টা"}র tournament slot — আজকের match update দেখো।`,"matches.html");
   }});
 const live=liveEntry();
 if(live&&s.lastLive!==live.title){s.lastLive=live.title;saveReminder(s);
   notify("🔴 BD TOP1 LIVE!",(live.title||"")+(live.channel?" • "+live.channel:""),live.link||"matches.html");}
}
setInterval(reminderTick,30000);
/* wallpaper generator 1080x1920 */
async function downloadWallpaper(id,label){
 const src=A[id];if(!src)return;
 const img=new Image();img.src=src;await img.decode().catch(()=>new Promise(r=>{img.onload=r;img.onerror=r}));
 const logo=new Image();logo.src=A.logo||"";await logo.decode().catch(()=>{});
 const c=document.createElement("canvas");c.width=1080;c.height=1920;const x=c.getContext("2d");
 const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,"#04120b");g.addColorStop(.55,"#071c11");g.addColorStop(1,"#0a2416");
 x.fillStyle=g;x.fillRect(0,0,1080,1920);
 const rg=x.createRadialGradient(540,760,80,540,760,760);rg.addColorStop(0,"rgba(0,230,118,.35)");rg.addColorStop(1,"rgba(0,0,0,0)");
 x.fillStyle=rg;x.fillRect(0,0,1080,1920);
 x.strokeStyle="rgba(255,193,7,.5)";x.lineWidth=6;x.strokeRect(36,36,1008,1848);
 /* cover-fit image in central frame */
 const fx=90,fy=300,fw=900,fh=1050;
 x.save();x.beginPath();x.roundRect(fx,fy,fw,fh,48);x.clip();
 const scale=Math.max(fw/img.width,fh/img.height),dw=img.width*scale,dh=img.height*scale;
 x.drawImage(img,fx+(fw-dw)/2,fy+(fh-dh)/2,dw,dh);x.restore();
 x.strokeStyle="#00e676";x.lineWidth=8;x.beginPath();x.roundRect(fx,fy,fw,fh,48);x.stroke();
 if(logo.width){x.save();x.beginPath();x.arc(540,190,86,0,7);x.clip();x.drawImage(logo,454,104,172,172);x.restore();
 x.strokeStyle="#ffc107";x.lineWidth=6;x.beginPath();x.arc(540,190,86,0,7);x.stroke()}
 x.textAlign="center";x.fillStyle="#ffc107";x.font="800 44px Orbitron, Arial";
 x.fillText("BANGLADESH TOP 1",540,1455);
 x.fillStyle="#ffffff";x.font="900 72px Orbitron, Arial";
 const name=(label||id).toUpperCase();let fs=72;x.font=`900 ${fs}px Orbitron, Arial`;
 while(x.measureText(name).width>940&&fs>30){fs-=4;x.font=`900 ${fs}px Orbitron, Arial`}
 x.fillText(name,540,1560);
 x.fillStyle="#00e676";x.font="700 42px 'Hind Siliguri', Arial";
 x.fillText("Remember the name 🇧🇩",540,1660);
 x.fillStyle="rgba(255,255,255,.75)";x.font="600 34px Arial";
 x.fillText("FREE FIRE ESPORTS • BANGLADESH",540,1760);
 const a=document.createElement("a");a.download="bdtop1-"+id+"-wallpaper-1080x1920.jpg";
 a.href=c.toDataURL("image/jpeg",.92);a.click();
 window.bt1Toast&&bt1Toast(lang==="en"?"📱 Wallpaper downloaded (1080×1920)":"📱 Wallpaper download হয়েছে (1080×1920)");
}
/* ===== Graphics mode system (Boss approved preview, live 2026-12-27) =====
   AUTO detects phone strength; LOW flat/no animation; MEDIUM balanced; HIGH current full look.
   Saved choice (localStorage bt1_graphics) applies on every page; Done sets it. */
const gfxAuto=(()=>{
 const cores=navigator.hardwareConcurrency||0,ram=navigator.deviceMemory||0;
 const conn=navigator.connection||{},net=conn.effectiveType||"",saver=!!conn.saveData;
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const ua=navigator.userAgent||"";
 const isIOS=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
 const isDesktop=matchMedia("(hover:hover) and (pointer:fine)").matches&&innerWidth>=1024;
 let score=0;
 if(cores>=8)score+=2;else if(cores>=6)score+=1;
 if(ram>=8)score+=2;else if(ram>=4)score+=1;
 if(net==="4g")score+=1;
 let mode;
 if(saver||reduced||net==="slow-2g"||net==="2g"||(ram&&ram<=1))mode="low";
 else if(isDesktop||isIOS)mode="high";
 else mode=score>=5?"high":score>=2?"medium":"low";
 return{mode,cores,ram,net,saver,score};
})();
let gfxChoice="auto";
try{const saved=localStorage.getItem("bt1_graphics");if(["auto","low","medium","high"].includes(saved))gfxChoice=saved}catch(_){}
let gfxPending=gfxChoice,gfxBtnEl=null,gfxOverlayEl=null;
const gfxModeOf=c=>c==="auto"?gfxAuto.mode:c;
const gfxLabel=c=>c==="auto"?"AUTO · "+gfxAuto.mode.toUpperCase():c.toUpperCase();
const GFX_NOW={
 low:"🪶 LOW — একদম হালকা, কোনো animation নেই। পুরনো phone-এর জন্য।",
 medium:"⚖️ MEDIUM — মাঝারি। অল্প particle, হালকা glow, ধীর ticker।",
 high:"🔥 HIGH — এখনকার আসল website-এর পুরো look। Full glow/animation।"};
function gfxRender(){
 if(!gfxOverlayEl)return;
 gfxOverlayEl.querySelectorAll(".gfx-opt").forEach(b=>{
  b.setAttribute("aria-checked",String(b.dataset.choice===gfxPending));
  b.classList.toggle("is-current",b.dataset.choice===gfxChoice)});
 const now=document.getElementById("gfxNow");
 if(now)now.innerHTML=gfxPending===gfxChoice
  ?"এখন চলছে: <b>"+GFX_NOW[gfxModeOf(gfxChoice)]+"</b>"
  :"সিলেক্ট করা হয়েছে: <b>"+gfxLabel(gfxPending)+"</b> — <b>Done ✓</b> চাপলেই চালু হবে";
}
function gfxApply(choice,announce){
 gfxChoice=choice;gfxPending=choice;
 const mode=gfxModeOf(choice);
 document.documentElement.dataset.gfx=mode;
 document.documentElement.dataset.gfxChoice=choice;
 const label=document.getElementById("gfxBtnMode");
 if(label)label.textContent=gfxLabel(choice);
 if(mode==="low")document.querySelectorAll(".reveal").forEach(el=>el.classList.add("in"));
 gfxRender();
 try{dispatchEvent(new CustomEvent("bt1:graphics",{detail:{choice,mode}}))}catch(_){}
 if(announce&&window.bt1Toast)bt1Toast("✅ Graphics সেট হয়ে গেছে: "+gfxLabel(choice));
}
function injectGraphics(){
 if(document.getElementById("gfxBtn"))return;
 const btn=document.createElement("button");
 btn.className="gfx-btn";btn.id="gfxBtn";btn.type="button";
 btn.setAttribute("aria-haspopup","dialog");btn.setAttribute("aria-expanded","false");
 btn.setAttribute("aria-controls","gfxPanel");btn.setAttribute("aria-label","Graphics mode বেছে নাও");
 btn.innerHTML='🎮 Graphics: <b id="gfxBtnMode">'+gfxLabel(gfxChoice)+'</b><span class="gfx-chev" aria-hidden="true">▲</span>';
 const overlay=document.createElement("div");
 overlay.className="gfx-overlay";overlay.id="gfxOverlay";
 overlay.innerHTML=
 '<div class="gfx-panel" id="gfxPanel" role="dialog" aria-modal="true" aria-labelledby="gfxTitle">'
 +'<div class="gfx-head"><div><h2 id="gfxTitle">🎮 Graphics Mode</h2>'
 +'<p>তোমার ফোন অনুযায়ী বেছে নাও — তারপর <b style="color:#00e676">Done ✓</b> চাপলেই সেট হয়ে যাবে।</p></div>'
 +'<button class="gfx-x" id="gfxClose" type="button" aria-label="বন্ধ করো">✕</button></div>'
 +'<div class="gfx-opts" role="radiogroup" aria-label="Graphics mode বেছে নাও">'
 +'<button class="gfx-opt" type="button" role="radio" aria-checked="false" data-choice="auto"><span class="ic" aria-hidden="true">🤖</span><span><b>AUTO</b><span class="cur">এখন চলছে</span><small>ফোনের শক্তি দেখে নিজে বেছে নেবে — এখন '+gfxAuto.mode.toUpperCase()+'</small></span><span class="radio" aria-hidden="true"></span></button>'
 +'<button class="gfx-opt" type="button" role="radio" aria-checked="false" data-choice="low"><span class="ic" aria-hidden="true">🪶</span><span><b>LOW</b><span class="cur">এখন চলছে</span><small>একদম হালকা — animation, glow, blur কিছুই নেই। পুরনো / low-end ফোনের জন্য।</small></span><span class="radio" aria-hidden="true"></span></button>'
 +'<button class="gfx-opt" type="button" role="radio" aria-checked="false" data-choice="medium"><span class="ic" aria-hidden="true">⚖️</span><span><b>MEDIUM</b><span class="cur">এখন চলছে</span><small>মাঝারি — অল্প animation, হালকা glow, ধীর ticker।</small></span><span class="radio" aria-hidden="true"></span></button>'
 +'<button class="gfx-opt" type="button" role="radio" aria-checked="false" data-choice="high"><span class="ic" aria-hidden="true">🔥</span><span><b>HIGH</b><span class="cur">এখন চলছে</span><small>পুরো look — full animation, glow আর particle। শক্তিশালী ফোন / PC-র জন্য।</small></span><span class="radio" aria-hidden="true"></span></button>'
 +'</div>'
 +'<div class="gfx-detect" aria-live="polite">📱 তোমার ফোনে যা দেখা গেল: <b>'+(gfxAuto.cores?gfxAuto.cores+" cores":"core জানা যায়নি")+'</b> • RAM <b>'+(gfxAuto.ram?gfxAuto.ram+"GB":"browser জানায়নি")+'</b> • Internet <b>'+(gfxAuto.net?gfxAuto.net.toUpperCase():"জানা যায়নি")+'</b> • Data Saver <b>'+(gfxAuto.saver?"ON":"OFF")+'</b><br>🤖 তাই AUTO বেছে নিল: <b class="pick">'+gfxAuto.mode.toUpperCase()+'</b></div>'
 +'<p class="gfx-now" id="gfxNow" aria-live="polite"></p>'
 +'<p class="gfx-tip">আপনার ফোনে যেই মোডে বা যেই গ্রাফিকে সবচেয়ে ভালো ওয়েবসাইট explore করা যাচ্ছে আপনি চেষ্টা করেন সেটা দিয়েই ওয়েবসাইট explore করার। তাহলে আপনি better experience পাবেন।</p>'
 +'<div class="gfx-actions"><button id="gfxCancel" type="button">বাতিল</button><button id="gfxDone" type="button">Done ✓</button></div>'
 +'</div>';
 document.body.append(btn,overlay);
 gfxBtnEl=btn;gfxOverlayEl=overlay;
 const open=()=>{gfxPending=gfxChoice;gfxRender();
  overlay.classList.add("open");document.body.classList.add("gfx-locked");
  btn.setAttribute("aria-expanded","true");
  const sel=overlay.querySelector('.gfx-opt[data-choice="'+gfxPending+'"]');if(sel)sel.focus()};
 const close=(refocus=true)=>{overlay.classList.remove("open");document.body.classList.remove("gfx-locked");
  btn.setAttribute("aria-expanded","false");if(refocus)btn.focus()};
 btn.addEventListener("click",open);
 overlay.querySelector("#gfxClose").addEventListener("click",close);
 overlay.querySelector("#gfxCancel").addEventListener("click",close);
 overlay.addEventListener("click",e=>{if(e.target===overlay)close()});
 document.addEventListener("keydown",e=>{
  if(!overlay.classList.contains("open"))return;
  if(e.key==="Escape"){close();return}
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){
   e.preventDefault();
   const opts=[...overlay.querySelectorAll(".gfx-opt")];
   let i=opts.findIndex(o=>o.dataset.choice===gfxPending);
   i=(i+(e.key==="ArrowDown"?1:-1)+opts.length)%opts.length;
   gfxPending=opts[i].dataset.choice;gfxRender();opts[i].focus();
  }});
 overlay.querySelectorAll(".gfx-opt").forEach(b=>b.addEventListener("click",()=>{
  gfxPending=b.dataset.choice;gfxRender()}));
 overlay.querySelector("#gfxDone").addEventListener("click",()=>{
  try{localStorage.setItem("bt1_graphics",gfxPending)}catch(_){}
  gfxApply(gfxPending,true);close(false)});
 gfxApply(gfxChoice,false);
}
injectGraphics();

window.BT1=window.BT1||{};
Object.assign(window.BT1,{lang,theme,T,bio:p=>(lang==="en"&&BIO_EN[p.id])?BIO_EN[p.id]:p.bio,
 liveEntry,downloadWallpaper,reminderState,saveReminder,notify,translateNode,
 graphics:{get choice(){return gfxChoice},get mode(){return gfxModeOf(gfxChoice)},auto:gfxAuto,set:c=>{try{localStorage.setItem("bt1_graphics",c)}catch(_){}gfxApply(c,false)}}});

/* always-visible app download bar (left side; TOP 1 AGENT stays right, no overlap) */
function injectAppBar(){
 if(navigator.userAgent.includes("BangladeshTop1App"))return;
 if(document.getElementById("appBar"))return;
 const bar=document.createElement("div");bar.id="appBar";bar.className="app-bar";
 bar.innerHTML='<a class="app-bar-main" href="download-app.html" aria-label="Download Our Application">'
  +'<span class="app-bar-ico"><img src="'+(A.logo||"")+'" alt=""></span>'
  +'<span class="app-bar-txt"><b>Download App</b><small id="appBarVer">Version 3.1 • 12.4 MB</small></span>'
  +'<span class="app-bar-btn" aria-hidden="true">⬇</span></a>';
 document.body.appendChild(bar);
 document.body.classList.add("has-app-bar");
 fetch("app-version.json",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(v=>{
   if(v&&v.versionName){const s=document.getElementById("appBarVer");
     if(s)s.textContent="Version "+v.versionName+" • 12.4 MB";}
 }).catch(()=>{});
}
function init(){injectNav();injectLive();injectAppBar();translateNode(document.body);
 let t;const obs=new MutationObserver(ms=>{clearTimeout(t);t=setTimeout(()=>{translateNode(document.body)},120)});
 obs.observe(document.body,{childList:true,subtree:true});
 setTimeout(()=>obs.disconnect(),8000);
 reminderTick();}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

/* Cache system registration (Boss approved 2026-12-26) — static only, data.js never cached */
if("serviceWorker" in navigator){addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{})});}
