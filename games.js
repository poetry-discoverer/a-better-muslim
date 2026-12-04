// Lesson games for A Better Muslim. Four games per lesson, built only from the lesson's own cards.
// No external code, no network. Entry: a game button on each lesson row and on the lesson-complete screen.
(function(){
"use strict";
var A=function(){return document.querySelector("#app")};
var sh=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a};
var RMo=function(){return window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches};
var ok=function(){try{good()}catch(e){}};var no=function(el){try{bad(el)}catch(e){}};
var timers=[],raf=0;
var later=function(f,t){var id=setTimeout(f,t);timers.push(id);return id};
var clear=function(){timers.forEach(clearTimeout);timers=[];if(raf){cancelAnimationFrame(raf);raf=0}};
var ARABIC=/[\u0621-\u064A\u0671]/;
var cps=function(s){return Array.from(s)};
var CUR=null; // lesson id the player last opened

/* ---------- centre a glyph on its real ink, not on the line box ---------- */
function inkc(ws){ws=Array.prototype.slice.call(ws);if(!ws.length)return;
 var go=function(){var cv=document.createElement("canvas").getContext("2d");
  ws.forEach(function(w){var i=w.firstChild;
   if(!i||!i.classList||!i.classList.contains("gm-wi")){var t0=w.textContent;w.innerHTML='<b class="gm-wi"></b>';w.firstChild.textContent=t0;i=w.firstChild}
   var cs=getComputedStyle(w),px=parseFloat(cs.fontSize),lh=parseFloat(cs.lineHeight)||px;
   cv.font=cs.fontWeight+" "+px+'px "Scheherazade New",serif';cv.textAlign="center";
   var m=cv.measureText(w.textContent),fa=m.fontBoundingBoxAscent,fd=m.fontBoundingBoxDescent;
   var base=(lh-(fa+fd))/2+fa,cy=base+(m.actualBoundingBoxDescent-m.actualBoundingBoxAscent)/2,cx=(m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2;
   i.style.transform="translate("+(-cx).toFixed(1)+"px,"+(-(cy-lh/2)).toFixed(1)+"px)"})};
 if(document.fonts&&document.fonts.load){document.fonts.load('700 40px "Scheherazade New"','\u0627').then(go,go)}else go()}

/* ---------- lesson content ---------- */
function findLesson(id){var l=LESSONS.find(function(x){return x.id===id});if(!l&&typeof MLESSONS!=="undefined")l=MLESSONS.find(function(x){return x.id===id});if(!l&&typeof FRLESSONS!=="undefined")l=FRLESSONS.find(function(x){return x.id===id});return l}
function allLessons(l){if(typeof FRLESSONS!=="undefined"&&FRLESSONS.indexOf(l)>=0)return FRLESSONS;return (typeof MLESSONS!=="undefined"&&MLESSONS.indexOf(l)>=0)?MLESSONS:LESSONS}
function textOf(html){var d=document.createElement("div");d.innerHTML=html;return d}
function tokens(s){return String(s||"").replace(/\u00a0/g," ").split(/[\s·]+/).filter(function(t){return t&&ARABIC.test(t)&&cps(t).length<=12})}
function harvest(l,T,P){
 var cs;try{cs=window.cards(l)}catch(e){cs=[]}
 cs.forEach(function(c){
  if(c.t==="learn"){var d=textOf(c.html);var el=d.querySelector(".big,.word");if(el)tokens(el.textContent).forEach(function(t){T[t]=1;P[t]=1})}
  else if(c.t==="q"){(c.opts||[]).forEach(function(o){var s=textOf(String(o[0])).textContent;tokens(s).forEach(function(t){P[t]=1});if(o[1]===c.ans)tokens(s).forEach(function(t){T[t]=1})})}
 })}
function lessonData(id){
 var l=findLesson(id);if(!l)return null;var T={},P={};harvest(l,T,P);
 var ALL=allLessons(l),i0=ALL.indexOf(l);
 var before=ALL.filter(function(x,k){return k<i0&&x.unit===l.unit});
 var k=0;while(Object.keys(T).length<6&&k<before.length){harvest(before[k++],T,P)}
 var targets=Object.keys(T),pool=Object.keys(P);
 if(targets.length>12)targets=sh(targets).slice(0,12);
 if(pool.length<6){before.forEach(function(x){harvest(x,{},P)});pool=Object.keys(P)}
 if(targets.length&&targets.every(function(t){return cps(t).length===1})){var tp={};targets.forEach(function(t){tp[t]=1});before.forEach(function(x){var T2={};harvest(x,T2,{});Object.keys(T2).forEach(function(t){if(cps(t).length===1)tp[t]=1})});if(Object.keys(tp).length>=4)pool=Object.keys(tp)}
 return {id:id,title:l.title||id,items:targets,pool:pool}}

/* ---------- look-alike distractors ---------- */
function sim(a,b){var A1=cps(a),B1=cps(b),m={};A1.forEach(function(c){m[c]=(m[c]||0)+1});var s=0;B1.forEach(function(c){if(m[c]>0){m[c]--;s++}});return s*2-Math.abs(A1.length-B1.length)*2+Math.random()}
function lookalikes(t,pool,n){var c=pool.filter(function(x){return x!==t});c.sort(function(a,b){return sim(t,b)-sim(t,a)});var top=sh(c.slice(0,Math.max(n+3,6)));return top.slice(0,n)}
var LABEL=function(t){var cc=cps(t);if(cc.length===1&&typeof L!=="undefined"&&L[t])return L[t][1];return null};
var fs=function(t){var n=cps(t).length;return n<=2?"3.4rem":n<=4?"2.7rem":n<=7?"2.1rem":"1.6rem"};
var big=function(t){return '<span class="gm-ar" style="font-size:'+fs(t)+';line-height:1.25">'+t+'</span>'};
function splitForm(t){var m=t.replace(/(.[\u064B-\u0652\u0651\u0670\u06E1]*)/gu,"$1|").split("|").filter(function(x){return x.trim()});return m.length>1?m.join(" · "):null}

/* ---------- shell ---------- */
function shell(title,sub,back){clear();var a=A();
 a.innerHTML='<div class="gm"><div class="gm-top"><button class="sec gm-back" id="gmb">\u2039 Back</button><h2>'+title+'</h2><span class="gm-score" id="gms">0</span></div><p class="gm-sub">'+sub+'</p><div id="gmx"></div></div>';
 document.getElementById("gmb").onclick=back||function(){hub(CUR)};window.scrollTo(0,0);return document.getElementById("gmx")}
function score(n){var e=document.getElementById("gms");if(e)e.textContent="\u2B50 "+n}
function finish(s,max,again,id){clear();var x=document.getElementById("gmx");if(!x)return;var st=s>=max*0.8?3:s>=max*0.5?2:1,xp=Math.min(30,s*3);try{addXP(xp)}catch(e){}
 x.innerHTML='<div class="card gm-end"><h2>'+"\u2605".repeat(st)+"\u2606".repeat(3-st)+'</h2><p class="gm-big">'+s+' / '+max+'</p><p>+'+xp+' XP</p><p><button id="gma">\u25B6 Play again</button></p><p><button class="sec" id="gmm">\uD83C\uDFAE All games</button> <button class="sec" id="gmh">\uD83C\uDFE0 Home</button></p></div>';
 document.getElementById("gma").onclick=again;document.getElementById("gmm").onclick=function(){hub(id)};document.getElementById("gmh").onclick=function(){clear();home()}}
function opts(wrap,choices,right,cb,cls){wrap.innerHTML="";var done=false;
 choices.forEach(function(c){var b=document.createElement("button");b.className="gm-opt "+(cls||"");b.innerHTML=c.h;
  b.onclick=function(){if(done)return;var r=c.v===right;if(r){done=true;b.classList.add("gm-ok");ok()}else{no(b);b.classList.add("gm-bad");b.disabled=true}cb(r,b)};wrap.appendChild(b)});
 inkc(wrap.querySelectorAll(".gm-ar"))}
// build 4 options for target t: letter names for single letters, otherwise look-alike texts
function choicesFor(d,t){var lb=LABEL(t);
 if(lb){var names=[];d.pool.forEach(function(p){var n=LABEL(p);if(n&&n!==lb&&names.indexOf(n)<0)names.push(n)});
  if(names.length<3&&typeof LETTERS!=="undefined")LETTERS.forEach(function(z){if(z[1]!==lb&&names.indexOf(z[1])<0)names.push(z[1])});
  return {q:"Which letter is this?",right:lb,ch:sh([lb].concat(sh(names).slice(0,3))).map(function(n){return{v:n,h:n}})}}
 var qs=[];var lq=longQ(d,t);if(lq)qs.push(lq);var tq=letterQ(d,t);if(tq)qs.push(tq);if(!qs.length)return null;return qs[(qn++)%qs.length]}
var qn=0;
var LMK=/[\u064E\u064F\u0650\u064B\u064C\u064D]/;
function letterOK(ch){return typeof L!=="undefined"&&L[ch]&&"\u0627\u0621\u0649\u0629".indexOf(ch)<0}
function letterPick(t){var cs=cps(String(t)),c=[];for(var i=0;i<cs.length;i++){var ch=cs[i];if(!letterOK(ch))continue;var j=i+1,sh2="";if(cs[j]==="\u0651"){sh2="\u0651";j++}if(cs[j]&&LMK.test(cs[j]))c.push({ch:ch,mk:cs[j],pair:ch+sh2+cs[j]})}return c.length?c[Math.floor(Math.random()*c.length)]:null}
function otherLetters(ch,n){var o=LETTERS.map(function(z){return z[0]}).filter(function(z){return z!==ch&&letterOK(z)});return sh(o).slice(0,n)}
function letterQ(d,t){var p=letterPick(t);if(!p)return null;var nm=L[p.ch][1],names=otherLetters(p.ch,3).map(function(z){return L[z][1]}).filter(function(n){return n!==nm});names=names.slice(0,3);
 return {q:'Which letter is this?<br>'+big(p.pair),right:nm,ch:sh([nm].concat(names)).map(function(n){return{v:n,h:n}})}}

function hasQ(d,t){return !!(LABEL(t)||longQ(d,t)||letterPick(t))}
function hasMaddW(w){var cs=cps(String(w));for(var i=0;i<cs.length-1;i++){if((cs[i]==="\u064E"&&cs[i+1]==="\u0627")||(cs[i]==="\u064F"&&cs[i+1]==="\u0648")||(cs[i]==="\u0650"&&cs[i+1]==="\u064A"))return true}return false}
function balloonOK(d,t){return !!LABEL(t)||letterPick(t)||(hasMaddW(t)&&d.pool.filter(function(p){return !LABEL(p)&&!hasMaddW(p)}).length>=3)}
function playable(d,kind){return d.items.filter(function(t){return kind==="balloons"?balloonOK(d,t):hasQ(d,t)})}
var BAREL=/[\u0640\u064B-\u0652\u0651\u0670\u06E1]/g;
var ALF=function(c){return /[\u0623\u0625\u0622\u0671]/.test(c)?"\u0627":c};
function firstQ(d,t){var first=cps(String(t).replace(BAREL,""))[0];
 var others=[];d.pool.forEach(function(x){var f=cps(String(x).replace(BAREL,""))[0];if(f&&ALF(f)!==ALF(first)&&others.indexOf(f)<0)others.push(f)});
 if(others.length<3&&typeof LETTERS!=="undefined")LETTERS.forEach(function(z){var f=z[0];if(f&&ALF(f)!==ALF(first)&&others.indexOf(f)<0)others.push(f)});
 return {q:"Which letter does it start with?",right:first,ch:sh([first].concat(sh(others).slice(0,3))).map(function(n){return{v:n,h:big(n)}})}}
var MARKS={"\u064E":"\u0640\u064E","\u064F":"\u0640\u064F","\u0650":"\u0640\u0650","\u0652":"\u0640\u0652"};
function markQ(d,t){var cs=cps(String(t)),i=0;
 while(i<cs.length&&(cs[i]==="\u0640"||!ARABIC.test(cs[i])))i++;
 if(i>=cs.length)return null;
 var j=i+1;if(cs[j]==="\u0651")j++;
 var mk=cs[j];if(!MARKS[mk])return null;
 var right=MARKS[mk],mp=Object.keys(MARKS).map(function(k){return MARKS[k]}).filter(function(m){return m!==right});
 return {q:"Which mark is on the first letter?",right:right,ch:sh([right].concat(sh(mp).slice(0,3))).map(function(m){return{v:m,h:'<span class="gm-ar" style="font-size:3rem;line-height:1.25">'+m+'</span>'}})}}
function countQ(d,t){var n=cps(String(t).replace(BAREL,"")).length;if(n<1)return null;
 var set=[];[n,n+1,n-1,n+2,n-2].forEach(function(x){if(x>0&&set.indexOf(x)<0)set.push(x)});
 var ch=sh(set).slice(0,4);if(ch.indexOf(n)<0)ch[0]=n;
 return {q:"How many letters are in this word?",right:String(n),ch:sh(ch).map(function(x){return{v:String(x),h:'<span style="font-size:2.4rem;font-weight:800">'+x+'</span>'}})}}
function longQ(d,t){var cs=cps(String(t)),lg=null;
 for(var i=0;i<cs.length-1;i++){if((cs[i]==="\u064E"&&cs[i+1]==="\u0627")||(cs[i]==="\u064F"&&cs[i+1]==="\u0648")||(cs[i]==="\u0650"&&cs[i+1]==="\u064A")){lg=cs[i+1];break}}
 if(!lg)return null;
 var others=[];d.pool.forEach(function(x){var f=cps(String(x).replace(BAREL,""))[0];if(f&&ALF(f)!==ALF(lg)&&others.indexOf(f)<0)others.push(f)});
 if(others.length<3&&typeof LETTERS!=="undefined")LETTERS.forEach(function(z){var f=z[0];if(f&&ALF(f)!==ALF(lg)&&others.indexOf(f)<0)others.push(f)});
 if(!others.length)return null;
 return {q:"Which letter is the long one (madd)?",right:lg,ch:sh([lg].concat(sh(others).slice(0,3))).map(function(n){return{v:n,h:big(n)}})}}
function isLong(ch){return ch.some(function(c){return c.h.indexOf("gm-ar")>=0&&cps(c.v).length>4})}

/* ---------- 1. Wheel ---------- */
function wheel(id){var d=lessonData(id);var PLW=playable(d,"wheel");var N=Math.max(4,Math.min(8,PLW.length));var segItems;
 var x=shell("\uD83C\uDFA1 Spin the Wheel","Spin it. Then answer about what it landed on.");var pts=0,round=0,R=6,busy=false,rot=0;
 var cols=["#6a5ad6","#35a672","#ffc800","#e5595f","#4aa3df","#f08a3c","#8a6fe0","#2fb7a3"];
 var segFS=function(){var m=0;segItems.forEach(function(t){m=Math.max(m,cps(t).length)});return m<=2?"2.9rem":m<=4?"2.1rem":m<=6?"1.6rem":"1.25rem"};
 function draw(){var seg=360/N,gr=[];for(var i=0;i<N;i++)gr.push(cols[i]+" "+(i*seg)+"deg "+((i+1)*seg)+"deg");
  var s='<div class="gm-wheel" id="gmw" style="background:conic-gradient('+gr.join(",")+')">';
  for(var j=0;j<N;j++){var a=j*seg+seg/2;s+='<span class="gm-wl gm-ar" data-a="'+a+'" style="font-size:'+segFS()+';transform:rotate('+a+'deg) translateY(calc(var(--wr) * -0.34)) rotate(-'+a+'deg)"><b class="gm-wi"></b></span>'}
  return s+'<i class="gm-hub"></i></div><div class="gm-pin">\u25C0</div>'}
 function next(){if(round>=R){finish(pts,R,function(){wheel(id)},id);return}round++;busy=false;
  segItems=sh(PLW).slice(0,N);while(segItems.length<N)segItems.push(PLW[segItems.length%PLW.length]);
  x.innerHTML='<div class="gm-wrap">'+draw()+'</div><p class="gm-q" id="gmq">Round '+round+' / '+R+'</p><p><button id="gmspin">\uD83C\uDFA1 SPIN</button></p><div class="gm-opts" id="gmo"></div>';
  var g=document.getElementById("gmw");g.querySelectorAll(".gm-wl").forEach(function(w,i){w.firstChild.textContent=segItems[i]});inkc(g.querySelectorAll(".gm-wl"));
  document.getElementById("gmspin").onclick=function(){if(busy)return;busy=true;this.disabled=true;var k=Math.floor(Math.random()*N),seg=360/N,target=(90-(k*seg+seg/2)+720)%360,cur=rot%360,add=360*(RMo()?1:4)+((target-cur)%360+360)%360;rot+=add;
   var tr=RMo()?"none":"transform 3.2s cubic-bezier(.15,.7,.1,1)";g.style.transition=tr;g.style.transform="rotate("+rot+"deg)";
   g.querySelectorAll(".gm-wl").forEach(function(w){var a=+w.dataset.a;w.style.transition=tr;w.style.transform="rotate("+a+"deg) translateY(calc(var(--wr) * -0.34)) rotate("+(-a-rot)+"deg)"});
   later(function(){var t=segItems[k],c=choicesFor(d,t);
    document.getElementById("gmq").innerHTML='<span class="gm-land">'+big(t)+'</span><br>'+c.q;inkc(document.querySelectorAll("#gmq .gm-ar"));
    var o=document.getElementById("gmo");if(isLong(c.ch))o.classList.add("one");
    opts(o,c.ch,c.right,function(r){if(r){pts++;score(pts);later(next,900)}else later(function(){document.querySelectorAll(".gm-opt").forEach(function(b){if(b.textContent===c.right||b.querySelector(".gm-ar")&&b.textContent===c.right)b.classList.add("gm-ok")});later(next,1100)},300)})},RMo()?50:3300)}}
 score(0);next()}

/* ---------- 2. Boxes ---------- */
function boxes(id){var d=lessonData(id);var total=8;var x=shell("\uD83C\uDF81 Pick a Box","Open a box. Read the word, then answer.");var pts=0,opened=0;
 var qs=[];var base=sh(playable(d,"boxes"));for(var i=0;i<total;i++)qs.push(base[i%base.length]);
 x.innerHTML='<p class="gm-q">Open all '+total+' boxes</p><div class="gm-boxes" id="gmbx"></div><div id="gmqz"></div>';var g=document.getElementById("gmbx");
 qs.forEach(function(q,i){var b=document.createElement("button");b.className="gm-box";b.textContent="\uD83C\uDF81";b.setAttribute("aria-label","Box "+(i+1));b.onclick=function(){ask(q,b)};g.appendChild(b)});
 function ask(t,b){var z=document.getElementById("gmqz");b.disabled=true;
  z.innerHTML='<div class="gm-modal"><div class="card"><p class="gm-q">Look at this word</p><div class="gm-show" id="gmshow">'+big(t)+'</div><div class="gm-opts" id="gmo"></div></div></div>';inkc(z.querySelectorAll(".gm-ar"));
  later(function(){if(!document.body.contains(z))return;var qq=z.querySelector(".gm-q");if(!qq)return;var c=choicesFor(d,t);qq.innerHTML=c.q;inkc(z.querySelectorAll(".gm-q .gm-ar"));
   var o=document.getElementById("gmo");if(isLong(c.ch))o.classList.add("one");
   opts(o,c.ch,c.right,function(r){if(r){pts++;score(pts)}b.textContent=r?"\u2705":"\u274C";b.classList.add(r?"gm-ok":"gm-bad");opened++;later(function(){z.innerHTML="";if(opened>=total)finish(pts,total,function(){boxes(id)},id)},r?700:900)})},RMo()?400:1600)}
 score(0)}

/* ---------- 3. Matching cards ---------- */
function match(id){var d=lessonData(id);var n=Math.max(4,Math.min(6,d.items.length));var x=shell("\uD83C\uDCCF Matching Cards","Flip two cards. Match each pair.");
 var its=sh(d.items).slice(0,n);while(its.length<n)its.push(d.pool[its.length%d.pool.length]);
 var deck=[];its.forEach(function(t,i){var lb=LABEL(t),sp=splitForm(t);
  deck.push({k:i,h:'<span class="gm-ar" style="font-size:'+fs(t)+';line-height:1.2">'+t+'</span>',ar:1});
  deck.push({k:i,h:lb?'<small class="gm-nm">'+lb+'</small>':sp?'<span class="gm-ar gm-sp">'+sp+'</span>':'<span class="gm-ar" style="font-size:'+fs(t)+';line-height:1.2;color:#35a672">'+t+'</span>',ar:!lb})});
 deck=sh(deck);var open=[],lock=false,found=0,tries=0;
 x.innerHTML='<p class="gm-q" id="gmt">Moves: 0</p><div class="gm-cards" id="gmc"></div>';var g=document.getElementById("gmc");
 deck.forEach(function(c,i){var b=document.createElement("button");b.className="gm-card";b.innerHTML='<span class="gm-in"><span class="gm-f">?</span><span class="gm-b">'+c.h+'</span></span>';b.setAttribute("aria-label","Card "+(i+1));
  b.onclick=function(){if(lock||b.classList.contains("flip")||b.classList.contains("gm-ok"))return;b.classList.add("flip");open.push({c:c,b:b});
   if(open.length===2){tries++;document.getElementById("gmt").textContent="Moves: "+tries;lock=true;var p=open[0],q=open[1];
    if(p.c.k===q.c.k&&p.b!==q.b){later(function(){p.b.classList.add("gm-ok");q.b.classList.add("gm-ok");ok();found++;score(found);open=[];lock=false;if(found===n)finish(Math.min(n,Math.max(1,Math.round(n*n/tries))),n,function(){match(id)},id)},450)}
    else later(function(){no(p.b);p.b.classList.remove("flip");q.b.classList.remove("flip");open=[];lock=false},900)}};g.appendChild(b)});
 inkc(g.querySelectorAll(".gm-b > .gm-ar:not(.gm-sp)"));score(0)}

/* ---------- 4. Balloons ---------- */
function balloons(id){var d=lessonData(id);var pts=0,lives=3,round=0,R=8,alive=true;var cols=["#e5595f","#6a5ad6","#35a672","#ffc800","#4aa3df","#f08a3c"];
 var x=shell("\uD83C\uDF88 Pop the Balloons","Read the prompt, then pop the right balloon.");
 x.innerHTML='<div class="gm-hud"><span id="gml">\u2764\uFE0F\u2764\uFE0F\u2764\uFE0F</span></div><p class="gm-q" id="gmq"></p><div class="gm-sky" id="gms2"></div>';var sky=document.getElementById("gms2");
 var order=sh(playable(d,"balloons"));
 function lifeUI(){var e=document.getElementById("gml");e.textContent=(lives>0?"\u2764\uFE0F".repeat(lives):"\uD83D\uDC94")+(e.dataset.r?"  \u00b7  "+e.dataset.r:"")}
 function next(){if(!alive)return;if(round>=R||lives<=0){alive=false;finish(pts,R,function(){balloons(id)},id);return}
  var t=order[round%order.length];round++;sky.innerHTML="";
  var fl=function(w){return cps(String(w).replace(/[\u0640\u064B-\u0652\u0651\u0670\u06E1]/g,""))[0]};var AL=function(c){return /[\u0623\u0625\u0622\u0671]/.test(c)?"\u0627":c};var wordMode=!LABEL(t);
  var BARE2=/[\u0640\u064B-\u0652\u0651\u0670\u06E1]/g;
  var hasMadd=function(w){var cs=cps(String(w));for(var i=0;i<cs.length-1;i++){if((cs[i]==="\u064E"&&cs[i+1]==="\u0627")||(cs[i]==="\u064F"&&cs[i+1]==="\u0648")||(cs[i]==="\u0650"&&cs[i+1]==="\u064A"))return true}return false};
  var letters=function(w){return cps(String(w).replace(BARE2,"")).length};
  var maddOK=wordMode&&hasMadd(t)&&d.pool.filter(function(p){return !LABEL(p)&&!hasMadd(p)}).length>=3;
  var lp=(wordMode&&!maddOK)?letterPick(t):null;var tgt=t;
  var shown,lbl;
  if(lp){tgt=lp.pair;lbl=L[lp.ch][1];shown=sh([lp.pair].concat(otherLetters(lp.ch,3).map(function(z){return z+lp.mk})))}
  else if(wordMode){shown=sh([t].concat(sh(d.pool.filter(function(p){return !LABEL(p)&&!hasMadd(p)})).slice(0,3)))}
  else{shown=sh([t].concat(lookalikes(t,d.pool.filter(function(p){return LABEL(p)}),4)))}
  var matchFn=function(s){return s===tgt};
  var lb=LABEL(t);document.getElementById("gmq").innerHTML=(lp?'Pop the letter <b>'+lbl+'</b>':lb?'Pop the letter <b>'+lb+'</b>':'Pop the word with the long letter')+' ';document.getElementById("gml").dataset.r=round+"/"+R;lifeUI();inkc(document.querySelectorAll("#gmq .gm-ar"));
  var bl=[],H=sky.clientHeight||380,dur=Math.max(7000,11000-round*350),t0=performance.now(),settled=false;var W=sky.clientWidth||320;var wd=function(s){var n=cps(s).length;return Math.min(Math.floor(W*0.42),Math.max(68,n*17+34))};
  shown.forEach(function(s,i){var b=document.createElement("button");b.className="gm-balloon";b.style.background=cols[i%cols.length];var w=wd(s);b.style.width=w+"px";var span=Math.max(0,W-w-8);b.style.left=(4+(shown.length>1?i*span/(shown.length-1):span/2))+"px";
   var n=cps(s).length;b.innerHTML='<span class="gm-ar" style="font-size:'+(n>5?"1.3rem":n>2?"1.6rem":"2.5rem")+'">'+s+'</span>';b.setAttribute("aria-label","Balloon "+(i+1));
   b.onclick=function(){if(settled||b.dataset.dead)return;if(matchFn(s)){settled=true;pts++;score(pts);ok();b.classList.add("pop");b.dataset.dead=1;later(next,500)}else{b.dataset.dead=1;b.classList.add("pop");lives--;lifeUI();no(sky);if(lives<=0){settled=true;later(next,500)}}};
   b.dataset.off=(i*0.12*dur).toFixed(0);sky.appendChild(b);bl.push(b)});
  inkc(sky.querySelectorAll(".gm-balloon .gm-ar"));
  function step(now){if(!alive||settled)return;var e=now-t0;
   bl.forEach(function(b){if(b.dataset.dead)return;var p=Math.min(1,Math.max(0,(e-(+b.dataset.off||0))/dur));b.style.transform="translateY("+(-(p*(H-86)))+"px)"});
   var missed=bl.every(function(b){return b.dataset.dead||(e-(+b.dataset.off||0))/dur>=1});
   if(missed){settled=true;lives--;lifeUI();later(next,500);return}
   raf=requestAnimationFrame(step)}
  raf=requestAnimationFrame(step)}
 lifeUI();score(0);next()}

/* ---------- per-lesson hub ---------- */
function hub(id){clear();CUR=id;var d=lessonData(id);var a=A();
 if(!d||d.pool.length<4){a.innerHTML='<div class="gm"><div class="card"><p>Games are not available for this lesson yet.</p><p><button id="gmh">Home</button></p></div></div>';document.getElementById("gmh").onclick=function(){home()};return}
 a.innerHTML='<div class="gm"><div class="gm-top"><button class="sec gm-back" id="gmh">\u2039 Back</button><h2>\uD83C\uDFAE Games</h2><span></span></div><p class="gm-sub">'+String(d.title).replace(/</g,"&lt;")+'</p><div class="gm-menu">'+
 [["wheel","\uD83C\uDFA1","Spin the Wheel","Spin, then answer"],["boxes","\uD83C\uDF81","Pick a Box","Open, read, answer"],["match","\uD83C\uDCCF","Matching Cards","Find the pairs"],["balloons","\uD83C\uDF88","Pop the Balloons","Pop the right one"]].filter(function(g){return g[0]==="match"||playable(d,g[0]).length>0}).map(function(g){return '<button class="gm-tile" data-g="'+g[0]+'"><span class="gm-ti">'+g[1]+'</span><b>'+g[2]+'</b><small>'+g[3]+'</small></button>'}).join("")+'</div></div>';
 document.getElementById("gmh").onclick=function(){home()};
 a.querySelectorAll(".gm-tile").forEach(function(b){b.onclick=function(){({wheel:wheel,boxes:boxes,match:match,balloons:balloons})[b.dataset.g](id)}});window.scrollTo(0,0)}
window.ABMGames={open:hub,test:{playable:playable,lessonData:lessonData,wheel:wheel,boxes:boxes,match:match,balloons:balloons}};
window.ABMGamesStop=clear;

/* ---------- entry points: lesson rows and the lesson-complete screen ---------- */
if(typeof start==="function"){var _s=start;window.start=function(id,i){CUR=id;return _s.apply(this,arguments)}}
function inject(){var a=A();if(!a)return;if(!a.querySelector(".gm")&&(timers.length||raf))clear();if(typeof S!=="undefined"&&S.res&&S.res.id)CUR=S.res.id;
 a.querySelectorAll(".node[data-id]").forEach(function(n){if(n.querySelector(".gm-n"))return;var b=document.createElement("button");b.className="gm-n";b.setAttribute("aria-label","Games for this lesson");b.textContent="\uD83C\uDFAE";
  b.onclick=function(e){e.stopPropagation();hub(n.dataset.id)};n.appendChild(b)});
 var hm=a.querySelector("#hm");if(hm&&!a.querySelector("#gm-fin")&&CUR&&/Lesson complete/.test(a.textContent)){var p=document.createElement("p");p.id="gm-fin";p.innerHTML='<button class="gm-enter" id="gmf">\uD83C\uDFAE Play games for this lesson</button>';hm.parentNode.insertBefore(p,hm);document.getElementById("gmf").onclick=function(){hub(CUR)}}}
new MutationObserver(function(){inject()}).observe(document.body,{childList:true,subtree:true});inject();
})();
