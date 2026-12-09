// ===== PENGATURAN (boleh kamu ubah) =====
// Tujuan tombol "Tonton Film". Judul film ditempel di belakang link ini.
const WATCH_URL = "http://154.203.167.94/?s="; // sesuaikan dengan format pencarian webmu
// Poster sendiri. Tulis judul persis, lalu path file atau link gambar.
const POSTER_SENDIRI = {
 // "The Conjuring": "poster/conjuring.jpg",
};
const $ = id => document.getElementById(id);
let homeLists = {popular:[],latest:[],classic:[]}, movies = [], filtered = [], page = 0, activeMovie = null, currentView = "all", watchLinks = {};
const PAGE_SIZE = 30;
function uniqueByTitle(list){const seen=new Set();return list.filter(m=>{const k=(m.title+"-"+m.year).toLowerCase();if(seen.has(k))return false;seen.add(k);return true;});}
// poster-links.json: tempel link gambar di sana, format  "Judul|Tahun": "https://alamat-gambar"
let posterLinks={};
function manualLink(m){return (posterLinks[m.title+"|"+m.year]||posterLinks[m.title]||"").trim();}
function img(m){return POSTER_SENDIRI[m.title]||manualLink(m)||m.poster||"";}
async function loadPosterLinks(){
 try{const r=await fetch("poster-links.json",{cache:"no-store"});if(!r.ok)return;const d=await r.json();
  if(d&&typeof d==="object"&&!Array.isArray(d))posterLinks=d;}catch{}
 movies.forEach(m=>{const l=manualLink(m);if(l&&m.poster!==l)applyPoster(m,l);});
}
function posterMarkup(m){
 const url=img(m);
 return url ? `<img loading="lazy" src="${escapeAttr(url)}" alt="Poster ${escapeAttr(m.title)}" onerror="posterFailed(this)">`
 : fallbackMarkup(m.title,m.year);
}
function hueOf(t){let h=0;for(const c of String(t))h=(h*31+c.charCodeAt(0))%360;return h;}
function fallbackMarkup(title,year){return `<div class="poster-fallback" style="--h:${hueOf(title)}"><span>EXECREATIONS</span><strong>${escapeHtml(title)}</strong><small>${year||"MOVIE"}</small></div>`;}
function posterFailed(el){
 const card=el.closest(".movie-card"),wrap=el.closest(".poster-wrap"); if(!wrap)return;
 const title=el.alt.replace(/^Poster /,"");
 const m=movies.find(x=>x.title===title&&(!card||String(x.year)===card.dataset.year));
 const badge=wrap.querySelector(".rating")?.outerHTML||"";
 wrap.innerHTML=badge+fallbackMarkup(title,m&&m.year);
 if(m&&!m._retried){m._retried=true;m.poster="";ensurePoster(m,true);} // link rusak -> cari poster dari sumber lain
}
function getHistory(){try{return JSON.parse(localStorage.getItem("execMovieHistory")||"[]");}catch{return [];}}
function saveHistory(m){
 const list=getHistory().filter(x=>!(x.title===m.title&&x.year===m.year));
 list.unshift({...m}); try{localStorage.setItem("execMovieHistory",JSON.stringify(list.slice(0,24)));}catch{}
 renderHistory();
}
function renderHistory(){
 const list=getHistory().map(h=>movies.find(x=>x.title===h.title&&x.year===h.year)||h),el=$("historyGrid"); if(!el)return;
 el.innerHTML=list.length?list.map(card).join(""):'<p class="empty">Belum ada film yang dibuka. Klik film untuk menyimpan riwayat.</p>';
 el.querySelectorAll(".movie-card").forEach((node,i)=>node.addEventListener("click",()=>openDetail(list[i],false)));
}
function card(m){return `<article class="movie-card" data-title="${escapeHtml(m.title)}" data-year="${m.year}"><div class="poster-wrap">${posterMarkup(m)}<span class="rating">★ ${m.rating?m.rating.toFixed(1):"—"}</span></div><h3>${escapeHtml(m.title)}</h3><span class="year">${m.year||"Tahun —"} · ★ ${m.rating?m.rating.toFixed(1)+"/10":"belum ada rating"}</span></article>`;}
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function escapeAttr(s){return escapeHtml(s);}
function renderGrid(id,list){$(id).innerHTML=list.length?list.map(card).join(""):'<p class="empty">Film tidak ditemukan.</p>';$(id).querySelectorAll(".movie-card").forEach(el=>el.addEventListener("click",()=>{const m=list.find(x=>x.title===el.dataset.title&&String(x.year)===el.dataset.year);if(m)openDetail(m);}));}
function renderSections(){
 const isConjuring = m => /the conjuring/i.test(m.title);
 const homeMovies = movies.filter(m=>!isConjuring(m));
 const sorted=[...homeMovies].sort((a,b)=>b.popularity-a.popularity);
 const latest=[...homeMovies].sort((a,b)=>b.year-a.year||b.popularity-a.popularity);
 const classic=[...homeMovies].filter(m=>m.year&&m.year<1990).sort((a,b)=>b.rating-a.rating);
 homeLists={popular:sorted.slice(0,14),latest:latest.slice(0,14),classic:classic.slice(0,14)};
 renderGrid("popularGrid",[...homeLists.popular,...homeLists.popular]);renderGrid("latestGrid",[...homeLists.latest,...homeLists.latest]);renderGrid("classicGrid",[...homeLists.classic,...homeLists.classic]);
 const hero=latest.find(m=>m.poster)||latest[0]||homeMovies[0];if(hero){$("heroTitle").innerHTML=`${escapeHtml(hero.title)}<br><span>${hero.year||"Film pilihan"}.</span>`;$("heroDesc").textContent=hero.overview;$("heroYear").textContent=hero.year||"MOVIE COLLECTION";$("heroArt").style.backgroundImage=`url("${img(hero)}")`;$("heroDetail").onclick=()=>openDetail(hero);}
 const genres=[...new Set(movies.flatMap(m=>m.genres.split(",").map(g=>g.trim())).filter(Boolean))].sort();
 $("genreFilter").innerHTML='<option value="">Semua genre</option>'+genres.map(g=>`<option>${escapeHtml(g)}</option>`).join("");
 $("countText").textContent=`${movies.length.toLocaleString("id-ID")} film tersedia`;
 applyFilters();
}
// Pencarian: abaikan tanda baca dan toleransi salah ketik
function cleanText(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\p{L}\p{N}]+/gu," ").trim();}
function editDistance(a,b){
 let prev=Array.from({length:b.length+1},(_,j)=>j);
 for(let i=1;i<=a.length;i++){const cur=[i];for(let j=1;j<=b.length;j++)cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=cur;}
 return prev[b.length];
}
function wordMatches(q,w){
 if(w.startsWith(q))return true;
 const max=/\d/.test(q)||q.length<4?0:q.length<7?1:2;
 return max>0&&editDistance(q,w)<=max;
}
// 0 = judul cocok, 1 = judul mirip, 2 = cocok di sinopsis, -1 = tidak cocok
function searchScore(m,q){
 const title=cleanText(m.title);
 if(title.includes(q))return 0;
 const words=title.split(" ");
 if(q.split(" ").every(x=>words.some(w=>wordMatches(x,w))))return 1;
 return q.length>=3&&cleanText(m.overview).includes(q)?2:-1;
}
function applyFilters(){
 const raw=$("searchInput").value.trim(),q=cleanText(raw),genre=$("genreFilter").value,sort=$("sortFilter").value,origin=$("originFilter").value;
 const isId=m=>m.genres.split(",").map(x=>x.trim()).includes("Indonesia");
 const scores=new Map(movies.map(m=>[m,q?searchScore(m,q):0]));
 filtered=movies.filter(m=>scores.get(m)>=0&&(!genre||m.genres.split(",").map(x=>x.trim()).includes(genre))&&(!origin||(origin==="id")===isId(m)));
 if(sort==="newest")filtered.sort((a,b)=>b.year-a.year);else if(sort==="oldest")filtered.sort((a,b)=>a.year-b.year);else if(sort==="rating")filtered.sort((a,b)=>b.rating-a.rating);else if(sort==="az")filtered.sort((a,b)=>a.title.localeCompare(b.title));else filtered.sort((a,b)=>b.popularity-a.popularity);
 if(q)filtered.sort((a,b)=>scores.get(a)-scores.get(b));
 page=0;$("allTitle").textContent=q?`Hasil: ${raw}`:"Semua Film";$("allSub").textContent=`${filtered.length.toLocaleString("id-ID")} judul`;renderMore();
}
function renderMore(){const slice=filtered.slice(0,(page+1)*PAGE_SIZE);renderGrid("allGrid",slice);$("loadMore").style.display=slice.length<filtered.length?"block":"none";$("loadMore").textContent=`Muat lebih banyak (${filtered.length-slice.length} tersisa)`;}
function openDetail(m,track=true){activeMovie=m;if(track)saveHistory(m);$("detailTitle").textContent=m.title;$("detailGenre").textContent=m.genres;$("detailMeta").textContent=[m.year,m.rating?`★ ${m.rating.toFixed(1)}`:"",m.director?`Sutradara: ${m.director}`:""].filter(Boolean).join(" • ");$("detailOverview").textContent=m.overview;$("detailCredits").textContent=m.cast?`Pemeran: ${m.cast}`:"";$("detailPoster").style.backgroundImage=img(m)?`url("${img(m)}")`:"none";$("detailPoster").innerHTML=img(m)?"":fallbackMarkup(m.title,m.year);$("detailBackdrop").style.backgroundImage=img(m)?`url("${img(m)}")`:"none";$("watchLink").href=watchLinks[m.title]||WATCH_URL+encodeURIComponent(m.title);$("detailModal").classList.remove("hidden");document.body.style.overflow="hidden";}
function closeDetail(){$("detailModal").classList.add("hidden");document.body.style.overflow="";}
// ===== POSTER OTOMATIS V4 (tanpa API key) =====
// Film yang belum punya poster dicari otomatis dari beberapa sumber, berurutan:
//  1) Wikipedia – tebak judul artikel langsung ("Judul (2021 film)", "Judul (film)", "Judul")
//  2) Wikipedia – pencarian bebas (hanya artikel film, tahun harus cocok)
//  3) iTunes Movies (poster resmi, via JSONP supaya tidak kena blokir CORS)
//  4) TMDB (opsional, isi TMDB_API_KEY)
// Setiap URL poster dites dulu (gambar benar-benar bisa dimuat) sebelum dipakai.
// Hasil disimpan di browser; yang gagal dicoba lagi setelah 10 menit.
const TMDB_API_KEY = "";
// ===== GOOGLE (poster dari Google Images) =====
// Google tidak punya link gambar langsung tanpa kunci, jadi pakai Google Custom Search (gratis 100 pencarian/hari):
//  1. Buat kunci API: https://console.cloud.google.com/apis/credentials  (aktifkan "Custom Search API")
//  2. Buat mesin pencari: https://programmablesearchengine.google.com  (aktifkan "Image search" + "Search the entire web"), salin "Search engine ID"
//  3. Tempel keduanya di bawah. Hasil poster disimpan di browser, jadi satu film hanya dicari sekali.
const GOOGLE_API_KEY = "";
const GOOGLE_CX = "";
async function posterFromGoogle(m){
 if(!GOOGLE_API_KEY||!GOOGLE_CX)return "";
 const q=`${m.title} ${m.year||""} official movie poster`;
 const d=await getJSON(`https://www.googleapis.com/customsearch/v1?key=${GOOGLE_API_KEY}&cx=${GOOGLE_CX}&searchType=image&num=6&imgSize=large&imgType=photo&safe=active&q=${encodeURIComponent(q)}`);
 const items=(d&&d.items)||[];
 // pilih gambar berorientasi tegak (poster), tes satu per satu sampai ada yang bisa dimuat
 const tall=items.filter(x=>x.image&&x.image.height>=x.image.width*1.2).concat(items);
 for(const x of tall){ if(x.link&&await imageOk(x.link))return x.link; }
 return "";
}
const CACHE_KEY = "execPosterCacheV4", CACHE_RETRY_MS = 10*60*1000;
try{["execPosterCacheV3","execPosterCacheV2","execPosterCache"].forEach(k=>localStorage.removeItem(k));}catch{}
let posterCache = {};
try{posterCache=JSON.parse(localStorage.getItem(CACHE_KEY)||"{}");}catch{posterCache={};}
let cacheTimer=null;
function saveCacheSoon(){clearTimeout(cacheTimer);cacheTimer=setTimeout(()=>{try{localStorage.setItem(CACHE_KEY,JSON.stringify(posterCache));}catch{}},800);}
function posterKey(m){return cleanText(m.title)+"|"+(m.year||"");}
function looseWords(s){return cleanText(s).replace(/\b(the|a|an|and|of|in|to|vs|x)\b/g," ").split(" ").filter(Boolean);}
function titleSimilar(a,b){
 const x=looseWords(a),y=looseWords(b); if(!x.length||!y.length)return false;
 const sx=new Set(x),sy=new Set(y); let hit=0; sx.forEach(w=>{if(sy.has(w))hit++;});
 return hit/Math.max(sx.size,sy.size)>=0.6;
}
async function getJSON(url,ms=10000){
 const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),ms);
 try{const r=await fetch(url,{signal:ctl.signal});if(!r.ok)return null;return await r.json();}
 catch{return null;} finally{clearTimeout(t);}
}
function jsonp(url,ms=10000){
 return new Promise(res=>{
  const cb="cb"+Math.random().toString(36).slice(2),sc=document.createElement("script");
  const done=v=>{clearTimeout(t);delete window[cb];sc.remove();res(v);};
  const t=setTimeout(()=>done(null),ms);
  window[cb]=d=>done(d); sc.onerror=()=>done(null);
  sc.src=url+(url.includes("?")?"&":"?")+"callback="+cb; document.head.appendChild(sc);
 });
}
// Tes apakah gambar benar-benar bisa dimuat
function imageOk(url,ms=10000){
 return new Promise(res=>{
  if(!url)return res(false);
  const i=new Image(),t=setTimeout(()=>{i.src="";res(false);},ms);
  i.onload=()=>{clearTimeout(t);res(i.naturalWidth>40);}; i.onerror=()=>{clearTimeout(t);stats.gambarGagal++;res(false);};
  i.referrerPolicy="no-referrer"; i.src=url;
 });
}
const WIKI="https://en.wikipedia.org/w/api.php?format=json&origin=*&";
const stats={wiki:0,wikiGagal:0,itunes:0,itunesGagal:0,gambarGagal:0,ketemu:0,selesai:0,total:0};
// fetch biasa dulu; kalau diblokir (CORS/CSP/ekstensi) pakai JSONP lewat tag <script>
async function wikiGet(params){
 const url=WIKI+params;
 let d=await getJSON(url); if(!d||!d.query)d=await jsonp(url);
 if(d&&d.query)stats.wiki++; else stats.wikiGagal++;
 return d;
}
function showStatus(){
 const el=$("statusText"); if(!el||!stats.total)return;
 const sisa=stats.total-stats.selesai;
 el.textContent=sisa>0?`Mencari poster film... ${stats.ketemu} ditemukan, ${sisa} diproses`:`Poster otomatis: ${stats.ketemu} dari ${stats.total} film berhasil ditemukan`+(stats.ketemu<stats.total&&stats.wiki===0&&stats.itunes===0?" (sumber poster tidak bisa diakses dari jaringan ini)":"");
}
function filmPage(p,m,strict){
 if(!p||!p.thumbnail)return false;
 const desc=(p.description||"").toLowerCase(), name=(p.title||"").replace(/\s*\(.*\)\s*$/,"");
 if(/novel|book|television|tv series|video game|soundtrack|album|song|band|disambiguation/.test(desc))return false;
 if(strict&&!/film|movie/.test(desc+" "+(p.title||"").toLowerCase()))return false;
 if(!titleSimilar(name,m.title)&&!(m.alt&&titleSimilar(name,m.alt)))return false;
 const yr=(desc.match(/\b(19|20)\d{2}\b/)||(p.title||"").match(/\b(19|20)\d{2}\b/)||[])[0];
 if(yr&&m.year&&Math.abs(Number(yr)-m.year)>1)return false;
 return true;
}
// Sumber 1: tebak judul artikel langsung (cepat & akurat)
async function posterWikiDirect(m){
 const t=String(m.title).trim();
 const a=String(m.alt||"").trim();
 const cands=[`${t} (${m.year} film)`,`${t} (film)`,`${t} (${m.year} American film)`,t,`The ${t}`,`${t.replace(/ Part (One|Two|I+)$/i,"")} (film)`,`${t} (${m.year} Indonesian film)`,`${t} (Indonesian film)`];
 if(a)cands.push(`${a} (${m.year} film)`,`${a} (film)`,a);
 const d=await wikiGet("action=query&redirects=1&prop=pageimages|description&piprop=thumbnail&pithumbsize=600&titles="+encodeURIComponent([...new Set(cands)].join("|")));
 const pages=d&&d.query&&Object.values(d.query.pages||{}); if(!pages)return "";
 const order=c=>{const i=cands.findIndex(x=>x.toLowerCase()===String(c.title).toLowerCase());return i<0?99:i;};
 pages.sort((a,b)=>order(a)-order(b));
 const hit=pages.find(p=>filmPage(p,m,true)); return hit?hit.thumbnail.source:"";
}
// Sumber 2: pencarian Wikipedia
async function posterWikiSearch(m){
 const queries=[`${m.title} ${m.year} film`,`${m.title} film`,`${m.title} ${m.year}`];
 if(m.alt)queries.unshift(`${m.alt} ${m.year} film`);
 for(const q of queries){
  const d=await wikiGet("action=query&generator=search&gsrlimit=8&gsrnamespace=0&prop=pageimages|description&piprop=thumbnail&pithumbsize=600&gsrsearch="+encodeURIComponent(q));
  const pages=d&&d.query&&Object.values(d.query.pages||{}); if(!pages)continue;
  pages.sort((a,b)=>(a.index||99)-(b.index||99));
  const hit=pages.find(p=>filmPage(p,m,true)); if(hit)return hit.thumbnail.source;
 }
 return "";
}
// Sumber 3: iTunes Search (poster resmi)
async function posterFromItunes(m){
 const url="https://itunes.apple.com/search?media=movie&entity=movie&limit=10&term="+encodeURIComponent(m.title);
 const d=(await jsonp(url))||(await getJSON(url));
 const list=(d&&d.results)||[]; if(d&&d.results)stats.itunes++; else stats.itunesGagal++;
 const ok=r=>r.artworkUrl100&&titleSimilar(r.trackName||"",m.title);
 const best=list.find(r=>ok(r)&&(!m.year||Math.abs(new Date(r.releaseDate).getFullYear()-m.year)<=1))||list.find(ok);
 return best?best.artworkUrl100.replace(/\/\d+x\d+bb\./,"/600x900bb."):"";
}
// Sumber 4: TMDB (hanya jika TMDB_API_KEY diisi)
async function posterFromTmdb(m){
 if(!TMDB_API_KEY)return "";
 const d=await getJSON(`https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(m.title)}&year=${m.year||""}`);
 const r=d&&d.results&&d.results.find(x=>x.poster_path&&titleSimilar(x.title||"",m.title));
 return r?"https://image.tmdb.org/t/p/w500"+r.poster_path:"";
}
function applyPoster(m,url){
 {const ml=manualLink(m);if(ml)url=ml;}
 m.poster=url;
 document.querySelectorAll(".movie-card").forEach(node=>{
  if(node.dataset.title===m.title&&node.dataset.year===String(m.year)){
   const wrap=node.querySelector(".poster-wrap");
   if(wrap){const rating=wrap.querySelector(".rating")?.outerHTML||"";wrap.innerHTML=posterMarkup(m)+rating;}
  }
 });
 if(activeMovie===m&&!$("detailModal").classList.contains("hidden")){
  $("detailPoster").style.backgroundImage=`url("${url}")`;$("detailPoster").innerHTML="";$("detailBackdrop").style.backgroundImage=`url("${url}")`;
 }
 if(m._hero)try{$("heroArt").style.backgroundImage=`url("${url}")`;}catch{}
}
const inflight=new Set(), pending=[]; let running=0;
function ensurePoster(m,force=false){
 if(!m||(m.poster&&!force))return;
 const k=posterKey(m), c=posterCache[k];
 if(c&&c.u&&!force){applyPoster(m,c.u);return;}
 if(c&&!c.u&&!force&&Date.now()-c.t<CACHE_RETRY_MS)return;
 if(inflight.has(k))return; inflight.add(k); pending.push(m); stats.total++; showStatus(); pump();
}
// Sumber server: /api/poster (Vercel) mencari poster dari sisi server, jadi tidak kena blokir jaringan pengunjung.
async function posterFromServer(m){
 return `/api/poster?title=${encodeURIComponent(m.title)}&year=${m.year||""}`+(m.alt?`&alt=${encodeURIComponent(m.alt)}`:"");
}
async function findPoster(m){
 for(const src of [posterFromServer,posterFromGoogle,posterWikiDirect,posterWikiSearch,posterFromItunes,posterFromTmdb]){
  let url=""; try{url=await src(m);}catch{}
  if(url&&await imageOk(url))return url;
 }
 return "";
}
async function pump(){
 while(running<5&&pending.length){
  const m=pending.shift(); running++;
  (async()=>{
   let url=""; try{url=await findPoster(m);}catch{}
   posterCache[posterKey(m)]={u:url,t:Date.now()}; saveCacheSoon();
   if(url){applyPoster(m,url);stats.ketemu++;}
   stats.selesai++; showStatus();
   inflight.delete(posterKey(m)); running--; pump();
  })();
 }
}
function hydrateMissingPosters(){
 // film di bagian beranda (Populer/Terbaru/Lama) diproses lebih dulu, sisanya menyusul di latar belakang
 const first=new Set([...homeLists.popular,...homeLists.latest,...homeLists.classic]);
 [...first,...movies.filter(m=>!first.has(m))].filter(m=>!m.poster).forEach(m=>ensurePoster(m));
}
// Poster yang belum ada saat kartu digulir ke layar dicoba lagi (jaga-jaga jaringan sempat putus)
window.addEventListener("online",()=>{try{localStorage.removeItem(CACHE_KEY);}catch{}posterCache={};hydrateMissingPosters();});
setInterval(()=>{if(!document.hidden&&movies.some(m=>!m.poster)&&!pending.length&&!running)hydrateMissingPosters();},CACHE_RETRY_MS);
async function loadWatchLinks(){
 try{const r=await fetch("watch-links.json",{cache:"no-store"});if(r.ok){const data=await r.json();if(data&&typeof data==="object"&&!Array.isArray(data))watchLinks=data;}}
 catch(e){/* file opsional; gunakan alamat pencarian bawaan */}
}
// Semua data film dibaca dari index.html
function loadCatalog(){
 movies=[...document.querySelectorAll("#allGrid .movie-card")].map(c=>({title:c.querySelector("h3").textContent,year:Number(c.dataset.year),genres:c.dataset.genres||"Genre tidak tersedia",rating:Number(c.dataset.rating),overview:c.querySelector(".desc").textContent||"Sinopsis belum tersedia.",poster:c.querySelector("img")?.getAttribute("src")||"",director:c.dataset.director,alt:c.dataset.alt||"",cast:c.dataset.cast,popularity:Number(c.dataset.pop)}));
 $("statusText").textContent="Data film: CrawlFeeds Movies Dataset, CC BY 4.0.";
 renderSections();
 hydrateMissingPosters();
}
function runSearch(){applyFilters();$("all").scrollIntoView({behavior:"smooth",block:"start"});}
$("searchToggle").onclick=()=>{$("searchPanel").classList.toggle("hidden");$("searchInput").focus();};
$("searchInput").addEventListener("input",()=>{ if(!$("searchPanel").classList.contains("hidden")) applyFilters(); });$("searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")runSearch();});$("searchSubmit").onclick=runSearch;$("genreFilter").onchange=applyFilters;$("originFilter").onchange=applyFilters;$("sortFilter").onchange=applyFilters;
$("searchClear").onclick=()=>{$("searchInput").value="";applyFilters();};
$("loadMore").onclick=()=>{page++;renderMore();};
$("exploreBtn").onclick=()=>$("all").scrollIntoView({behavior:"smooth"});
$("clearHistory").onclick=()=>{try{localStorage.removeItem("execMovieHistory");}catch{}renderHistory();};
$("detailClose").onclick=closeDetail;$("modalClose").onclick=closeDetail;
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDetail();});
document.querySelectorAll("[data-view]").forEach(b=>b.onclick=()=>{$("all").scrollIntoView({behavior:"smooth"});const v=b.dataset.view;if(v==="popular")$("sortFilter").value="popular";if(v==="latest")$("sortFilter").value="newest";if(v==="classic"){$("sortFilter").value="oldest";$("genreFilter").value="";}applyFilters();});
(()=>{const nav=document.querySelector("nav"),btn=$("menuToggle");
 const tutup=()=>nav.classList.remove("open");
 btn.onclick=e=>{e.stopPropagation();nav.classList.toggle("open");};
 nav.addEventListener("click",e=>{if(e.target.closest("a"))tutup();});
 document.addEventListener("click",e=>{if(!nav.contains(e.target)&&e.target!==btn)tutup();});
 window.addEventListener("resize",()=>{if(innerWidth>700)tutup();});
 window.addEventListener("scroll",()=>{if(nav.classList.contains("open"))tutup();},{passive:true});
})();
loadWatchLinks();
loadCatalog();
loadPosterLinks();

// Animasi geser otomatis (Populer, Terbaru, Film Lama). Berhenti saat disentuh/di-hover, lanjut sendiri.
function marquee(id,speed){ // speed > 0: bergerak ke kanan, speed < 0: bergerak ke kiri
 const rail=$(id); if(!rail)return;
 let diam=false,visible=true,posisi=0,resume=null;
 const stop=()=>{diam=true;clearTimeout(resume);};
 const go=(ms=0)=>{clearTimeout(resume);resume=setTimeout(()=>{posisi=rail.scrollLeft;diam=false;},ms);};
 rail.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")stop();});
 rail.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse")go(200);});
 rail.addEventListener("pointerdown",stop);
 rail.addEventListener("pointerup",()=>go(1800));rail.addEventListener("pointercancel",()=>go(1800));
 rail.addEventListener("touchstart",stop,{passive:true});rail.addEventListener("touchend",()=>go(1800),{passive:true});
 rail.addEventListener("wheel",()=>{stop();go(1800);},{passive:true});
 if("IntersectionObserver"in window)new IntersectionObserver(e=>visible=e[0].isIntersecting).observe(rail);
 function loop(){
  const kartu=rail.children,n=Math.floor(kartu.length/2);
  if(visible&&!diam&&n>0){
   const putaran=kartu[n].offsetLeft-kartu[0].offsetLeft;
   if(putaran>0){
    posisi-=speed;
    if(posisi<=0)posisi+=putaran; else if(posisi>=putaran*2-rail.clientWidth)posisi-=putaran;
    rail.scrollLeft=posisi;
   }
  }
  requestAnimationFrame(loop);
 }
 if(rail.scrollLeft===0&&speed<0)posisi=1;
 loop();
}
if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
 marquee("popularGrid",0.6);   // ke kanan
 marquee("latestGrid",-0.6);   // ke kiri
 marquee("classicGrid",0.6);   // ke kanan
}
// poster yang gagal dimuat sebelum script ini siap ikut diproses
(window.__failed||[]).splice(0).forEach(el=>{try{posterFailed(el);}catch{}});
