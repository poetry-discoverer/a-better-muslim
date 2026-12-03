// Games for A Better Muslim. Uses only this site's own lesson data (LETTERS, WORDS, PAIRS, FATHA_SOUND, AR_NAME). No external code.
(function(){
"use strict";
var A=function(){return document.querySelector("#app")};
var sh=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a};
var pick=function(a,n){return sh(a).slice(0,n)};
var RMo=function(){return window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches};
var ok=function(){try{good()}catch(e){}};var no=function(el){try{bad(el)}catch(e){}};
var timers=[];var later=function(f,t){var id=setTimeout(f,t);timers.push(id);return id};
var clear=function(){timers.forEach(clearTimeout);timers=[];if(raf){cancelAnimationFrame(raf);raf=0}};var raf=0;
var LET=LETTERS.filter(function(x){return x[0]!=="ء"});
var sound=function(l){return FATHA_SOUND[l]||""};
function shell(title,sub){clear();var a=A();a.innerHTML='<div class="gm"><div class="gm-top"><button class="sec gm-back" id="gmb">‹ Games</button><h2>'+title+'</h2><span class="gm-score" id="gms">0</span></div><p class="gm-sub">'+sub+'</p><div id="gmx"></div></div>';document.getElementById("gmb").onclick=menu;window.scrollTo(0,0);return document.getElementById("gmx")}
function score(n){var e=document.getElementById("gms");if(e)e.textContent="⭐ "+n}
function finish(name,s,max,again){clear();var x=document.getElementById("gmx");var st=s>=max*0.8?3:s>=max*0.5?2:1;var xp=Math.min(30,s*3);try{addXP(xp)}catch(e){}
x.innerHTML='<div class="card gm-end"><h2>'+("★".repeat(st))+("☆".repeat(3-st))+'</h2><p class="gm-big">'+s+' / '+max+'</p><p>+'+xp+' XP</p><p><button id="gma">▶ Play again</button></p><p><button class="sec" id="gmm">🎮 All games</button> <button class="sec" id="gmh">🏠 Home</button></p></div>';
document.getElementById("gma").onclick=again;document.getElementById("gmm").onclick=menu;document.getElementById("gmh").onclick=function(){clear();home()}}
function opts(wrap,choices,right,cb,cls){wrap.innerHTML="";var done=false;choices.forEach(function(c){var b=document.createElement("button");b.className="gm-opt "+(cls||"");b.innerHTML=c.h;b.onclick=function(){if(done)return;var r=c.v===right;if(r){done=true;b.classList.add("gm-ok");ok()}else{no(b);b.classList.add("gm-bad");b.disabled=true}cb(r,b)};wrap.appendChild(b)})}

/* ---------- 1. Wheel ---------- */
function wheel(){var x=shell("🎡 Spin the Wheel","Spin it. Choose the right sound for the letter it lands on.");var N=8,pts=0,round=0,R=8,busy=false,rot=0;
var cols=["#6a5ad6","#35a672","#ffc800","#e5595f","#4aa3df","#f08a3c","#8a6fe0","#2fb7a3"];
function draw(ls){var seg=360/N,gr=[];for(var i=0;i<N;i++)gr.push(cols[i]+" "+(i*seg)+"deg "+((i+1)*seg)+"deg");var s='<div class="gm-wheel" id="gmw" style="background:conic-gradient('+gr.join(",")+')">';for(var j=0;j<N;j++){s+='<span class="gm-wl gm-ar" data-a="'+(j*seg+seg/2)+'" style="transform:rotate('+(j*seg+seg/2)+'deg) translateY(calc(var(--wr) * -0.34)) rotate(-'+(j*seg+seg/2)+'deg)"><b class="gm-wi">'+ls[j][0]+'</b></span>'}s+='<i class="gm-hub"></i></div><div class="gm-pin">▼</div>';return s}
function fit(){var ws=document.querySelectorAll(".gm-wl");if(!ws.length)return;var go=function(){var cv=document.createElement("canvas").getContext("2d");ws.forEach(function(w){var cs=getComputedStyle(w);var px=parseFloat(cs.fontSize),lh=px;cv.font=cs.fontWeight+" "+px+'px "Scheherazade New",serif';cv.textAlign="center";var t=w.textContent,m=cv.measureText(t);var fa=m.fontBoundingBoxAscent,fd=m.fontBoundingBoxDescent;var base=(lh-(fa+fd))/2+fa;var cy=base+(m.actualBoundingBoxDescent-m.actualBoundingBoxAscent)/2;var cx=(m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2;var i=w.firstChild;i.style.transform="translate("+(-cx).toFixed(1)+"px,"+(-(cy-lh/2)).toFixed(1)+"px)"})};if(document.fonts&&document.fonts.load){document.fonts.load('700 40px "Scheherazade New"','\u0627').then(go,go)}else go()}
function next(){if(round>=R){finish("wheel",pts,R,wheel);return}round++;busy=false;var ls=pick(LET,N);
x.innerHTML='<div class="gm-wrap">'+draw(ls)+'</div><p class="gm-q" id="gmq">Round '+round+' / '+R+'</p><p><button id="gmspin">🎡 SPIN</button></p><div class="gm-opts" id="gmo"></div>';
fit();var g=document.getElementById("gmw");g.style.transform="rotate("+(rot%360)+"deg)";g.querySelectorAll(".gm-wl").forEach(function(w){var a=+w.dataset.a;w.style.transform="rotate("+a+"deg) translateY(calc(var(--wr) * -0.34)) rotate("+(-a-(rot%360))+"deg)"});
document.getElementById("gmspin").onclick=function(){if(busy)return;busy=true;this.disabled=true;var k=Math.floor(Math.random()*N);var seg=360/N;var target=360-(k*seg+seg/2);var cur=rot%360;var add=360*(RMo()?1:4)+((target-cur)%360+360)%360;rot=rot+add;var tr=RMo()?"none":"transform 3.2s cubic-bezier(.15,.7,.1,1)";g.style.transition=tr;g.style.transform="rotate("+rot+"deg)";g.querySelectorAll(".gm-wl").forEach(function(w){var a=+w.dataset.a;w.style.transition=tr;w.style.transform="rotate("+a+"deg) translateY(calc(var(--wr) * -0.34)) rotate("+(-a-rot)+"deg)"});
later(function(){var l=ls[k];var right=sound(l[0]);var pool=sh(LET.map(function(z){return sound(z[0])}).filter(function(v,i,a){return v!==right&&a.indexOf(v)===i})).slice(0,3);var ch=sh([right].concat(pool)).map(function(v){return{v:v,h:v}});
document.getElementById("gmq").innerHTML='<span class="gm-ar">'+l[0]+'</span> <small>'+l[1]+'</small><br>Which sound? ('+l[0]+' with fatha)';
opts(document.getElementById("gmo"),ch,right,function(r){if(r){pts++;score(pts);later(next,900)}else{later(function(){document.querySelectorAll(".gm-opt").forEach(function(b){if(b.textContent===right)b.classList.add("gm-ok")});later(next,1100)},300)}})},RMo()?50:3300)}}
score(0);next()}

/* ---------- 2. Boxes ---------- */
function boxes(){var x=shell("🎁 Pick a Box","Open a box. Match the Arabic word to the picture.");var pts=0,opened=0,total=8;var pool=LETTERS.filter(function(z){return z[0]!=="ء"}).map(function(z){return{ar:z[3],en:z[4],em:z[5],l:z[0]}}).concat(WORDS.map(function(w){return{ar:w[0],en:w[1],em:w[2],l:""}}));var qs=pick(pool,total);
function grid(){x.innerHTML='<p class="gm-q">Open all '+total+' boxes</p><div class="gm-boxes" id="gmbx"></div><div id="gmqz"></div>';var g=document.getElementById("gmbx");for(var i=0;i<total;i++){(function(i){var b=document.createElement("button");b.className="gm-box";b.textContent="🎁";b.setAttribute("aria-label","Box "+(i+1));b.onclick=function(){ask(i,b)};b.dataset.i=i;g.appendChild(b)})(i)}}
function ask(i,b){var q=qs[i];var wrong=pick(pool.filter(function(z){return z.en!==q.en}),2);var ch=sh([q].concat(wrong)).map(function(z){return{v:z.en,h:'<span class="gm-em">'+z.em+'</span><small>'+z.en+'</small>'}});
var z=document.getElementById("gmqz");z.innerHTML='<div class="gm-modal"><div class="card"><p class="gm-q">What does this word mean?</p><p class="gm-ar big">'+q.ar+'</p><div class="gm-opts grid3" id="gmo"></div></div></div>';
opts(document.getElementById("gmo"),ch,q.en,function(r){if(r){pts++;score(pts)}b.disabled=true;b.textContent=r?q.em:"❌";b.classList.add(r?"gm-ok":"gm-bad");opened++;later(function(){z.innerHTML="";if(opened>=total)finish("boxes",pts,total,boxes)},r?800:900)},"pic");
document.querySelectorAll(".gm-modal .gm-opt").forEach(function(o){})}
score(0);grid()}

/* ---------- 3. Matching cards ---------- */
function cards(){var x=shell("🃏 Matching Cards","Flip two cards. Match each letter with its picture word.");var n=6,ls=pick(LET,n),deck=[];ls.forEach(function(l){deck.push({k:l[0],h:'<span class="gm-ar">'+l[0]+'</span><small>'+l[1]+'</small>'});deck.push({k:l[0],h:'<span class="gm-em">'+l[5]+'</span><small class="gm-ar sm">'+l[3]+'</small>'})});deck=sh(deck);var open=[],lock=false,found=0,tries=0;
x.innerHTML='<p class="gm-q" id="gmt">Moves: 0</p><div class="gm-cards" id="gmc"></div>';var g=document.getElementById("gmc");
deck.forEach(function(c,i){var d=document.createElement("button");d.className="gm-card";d.innerHTML='<span class="gm-in"><span class="gm-f">?</span><span class="gm-b">'+c.h+'</span></span>';d.setAttribute("aria-label","Card "+(i+1));d.onclick=function(){if(lock||d.classList.contains("flip")||d.classList.contains("gm-ok"))return;d.classList.add("flip");open.push({c:c,d:d});if(open.length===2){tries++;document.getElementById("gmt").textContent="Moves: "+tries;lock=true;var a=open[0],b=open[1];if(a.c.k===b.c.k&&a.d!==b.d){later(function(){a.d.classList.add("gm-ok");b.d.classList.add("gm-ok");ok();found++;score(found);open=[];lock=false;if(found===n){var s=Math.max(1,Math.round(n*(n/Math.max(tries,n))*1));finish("cards",Math.min(n,Math.max(1,Math.round(n*n/tries))),n,cards)}},450)}else{later(function(){no(a.d);a.d.classList.remove("flip");b.d.classList.remove("flip");open=[];lock=false},900)}}};g.appendChild(d)});score(0)}

/* ---------- 4. Balloons ---------- */
function balloons(){var x=shell("🎈 Pop the Balloons","Pop the balloon with the right letter. Careful with look-alikes.");var pts=0,lives=3,round=0,R=10,alive=true;var cols=["#e5595f","#6a5ad6","#35a672","#ffc800","#4aa3df","#f08a3c"];
x.innerHTML='<div class="gm-hud"><span id="gml">❤️❤️❤️</span></div><p class="gm-q" id="gmq"></p><div class="gm-sky" id="gms2"></div>';var sky=document.getElementById("gms2");
function lifeUI(){document.getElementById("gml").textContent=lives>0?"❤️".repeat(lives):"💔"}
function next(){if(!alive)return;if(round>=R||lives<=0){alive=false;finish("balloons",pts,R,balloons);return}round++;sky.innerHTML="";
var tgt=LET[Math.floor(Math.random()*LET.length)];var pr=PAIRS.filter(function(p){return p.indexOf(tgt[0])>=0})[0];var twin=pr?pr[0]===tgt[0]?pr[1]:pr[0]:null;var others=pick(LET.filter(function(z){return z[0]!==tgt[0]&&z[0]!==twin}),twin?3:4).map(function(z){return z[0]});var set=sh([tgt[0]].concat(twin?[twin]:[]).concat(others));
document.getElementById("gmq").innerHTML='Pop the letter <b>'+tgt[1]+'</b> <small>('+sound(tgt[0])+')</small> &nbsp;·&nbsp; '+round+'/'+R;var ballons=[];var H=sky.clientHeight||380,W=sky.clientWidth||320;var dur=Math.max(7000,11000-round*350);var t0=performance.now();var settled=false;
set.forEach(function(l,i){var b=document.createElement("button");b.className="gm-balloon";b.style.background=cols[i%cols.length];b.style.left=(5+i*(86/set.length))+"%";b.style.setProperty("--d",(i%2?-1:1)*(6+i*2)+"px");b.innerHTML='<span class="gm-ar">'+l+'</span>';b.setAttribute("aria-label","Letter "+l);b.onclick=function(){if(settled||b.dataset.dead)return;if(l===tgt[0]){settled=true;pts++;score(pts);ok();b.classList.add("pop");b.dataset.dead=1;later(next,500)}else{b.dataset.dead=1;b.classList.add("pop");lives--;lifeUI();no(sky);if(lives<=0){settled=true;later(next,500)}}};b.dataset.off=(i*0.12*dur).toFixed(0);sky.appendChild(b);ballons.push(b)});
function step(t){if(!alive||settled)return;var e=t-t0;var allgone=true;ballons.forEach(function(b){if(b.dataset.dead)return;var p=(e-(+b.dataset.off||0))/dur;if(p<0){p=0}var y=(1-Math.min(p,1))*(H-70)+(RMo()?0:0);b.style.transform="translateY("+(y-(H-70))+"px)";if(p<1)allgone=false});
if(RMo()){}
var missed=ballons.every(function(b){var p=(e-(+b.dataset.off||0))/dur;return b.dataset.dead||p>=1});if(missed){settled=true;lives--;lifeUI();later(next,500);return}
raf=requestAnimationFrame(step)}
raf=requestAnimationFrame(step)}
lifeUI();score(0);next()}

function menu(){clear();var a=A();a.innerHTML='<div class="gm"><div class="gm-top"><button class="sec gm-back" id="gmh">‹ Home</button><h2>🎮 Games</h2><span></span></div><p class="gm-sub">Practise the letters from the lessons. Earn XP.</p><div class="gm-menu">'+
[["wheel","🎡","Spin the Wheel","Spin, then pick the sound"],["boxes","🎁","Pick a Box","Open boxes, match word to picture"],["cards","🃏","Matching Cards","Match letter with its picture word"],["balloons","🎈","Pop the Balloons","Pop the right letter"]].map(function(g){return '<button class="gm-tile" data-g="'+g[0]+'"><span class="gm-ti">'+g[1]+'</span><b>'+g[2]+'</b><small>'+g[3]+'</small></button>'}).join("")+'</div></div>';
document.getElementById("gmh").onclick=function(){home()};a.querySelectorAll(".gm-tile").forEach(function(b){b.onclick=function(){({wheel:wheel,boxes:boxes,cards:cards,balloons:balloons})[b.dataset.g]()}});window.scrollTo(0,0)}
window.ABMGames=menu;window.ABMGamesStop=clear;
function inject(){var a=A();if(!a||a.querySelector("#gm-entry")||!a.querySelector(".tabs"))return;var t=a.querySelector(".tabs");var d=document.createElement("div");d.id="gm-entry";d.innerHTML='<button class="gm-enter">🎮 Games · ألعاب</button>';d.firstChild.onclick=menu;t.parentNode.insertBefore(d,t.nextSibling)}
new MutationObserver(function(){inject()}).observe(document.body,{childList:true,subtree:true});inject();
})();
