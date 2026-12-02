// Original lesson content for A Better Muslim - Noor al-Bayan course (unit 1: letters + fatha)
const LETTERS=[
["ا","Alif","alif","أَسَد","lion","🦁"],["ب","Ba","ba","بَطَّة","duck","🦆"],["ت","Ta","ta","تُفَّاحَة","apple","🍎"],["ث","Tha","tha","ثَعْلَب","fox","🦊"],
["ج","Jeem","ja","جَمَل","camel","🐪"],["ح","Ha (deep)","ha","حِصَان","horse","🐴"],["خ","Kha","kha","خَرُوف","sheep","🐑"],
["د","Dal","da","دَجَاجَة","chicken","🐔"],["ذ","Dhal","dha","ذُرَة","corn","🌽"],["ر","Ra","ra","رِيشَة","feather","🪶"],["ز","Zay","za","زَرَافَة","giraffe","🦒"],
["س","Seen","sa","سَمَكَة","fish","🐟"],["ش","Sheen","sha","شَمْس","sun","☀️"],["ص","Sad (heavy)","sa2","صَارُوخ","rocket","🚀"],["ض","Dad (heavy)","da2","ضِفْدَع","frog","🐸"],
["ط","Ta (heavy)","ta2","طَائِرَة","plane","✈️"],["ظ","Dha (heavy)","dha2","ظَرْف","envelope","✉️"],["ع","Ayn","a","عِنَب","grapes","🍇"],["غ","Ghayn","gha","غَيْمَة","cloud","☁️"],
["ف","Fa","fa","فِيل","elephant","🐘"],["ق","Qaf (deep)","qa","قَمَر","moon","🌙"],["ك","Kaf","ka","كِتَاب","book","📖"],
["ل","Lam","la","لَيْمُون","lemon","🍋"],["م","Meem","ma","مَوْز","banana","🍌"],["ن","Noon","na","نَجْمَة","star","⭐"],
["ه","Ha (light)","ha2","هَدِيَّة","gift","🎁"],["و","Waw","wa","وَرْدَة","rose","🌹"],["ء","Hamza","hamza","أَرْنَب","rabbit","🐰"],["ي","Ya","ya","يَد","hand","✋"]];
// syllable sounds with fatha (English approximation)
const FATHA_SOUND={ا:"a",ء:"a",ب:"ba",ت:"ta",ث:"tha",ج:"ja",ح:"ḥa",خ:"kha",د:"da",ذ:"dha",ر:"ra",ز:"za",س:"sa",ش:"sha",ص:"ṣa (heavy)",ض:"ḍa (heavy)",ط:"ṭa (heavy)",ظ:"ẓa (heavy)",ع:"ʿa",غ:"gha",ف:"fa",ق:"qa",ك:"ka",ل:"la",م:"ma",ن:"na",ه:"ha",و:"wa",ي:"ya"};
const FG=c=>c==="ا"?"أَ":c+"َ";
const GROUPS=[["ا","ب","ت","ث"],["ج","ح","خ"],["د","ذ","ر","ز"],["س","ش"],["ص","ض"],["ط","ظ"],["ع","غ"],["ف","ق","ك"],["ل","م","ن"],["ه","و","ء","ي","ة"]];
const WORDS=[["قَمَر","moon","🌙"],["جَمَل","camel","🐪"],["بَقَر","cow","🐄"],["شَجَر","tree","🌳"],["سَمَك","fish","🐟"],["ثَمَر","fruit","🍇"],["نَهَر","river","🏞️"],["حَجَر","stone","🪨"],["ذَهَب","gold","🪙"],["وَرَق","paper","📄"],["بَطَل","hero","🦸"],["قَلَم","pen","🖊️"]];
const FL=LETTERS.map(x=>x[0]);
const L=Object.fromEntries(LETTERS.map(x=>[x[0],x]));
const UNITS={1:{title:"Unit 1 · The letters",emoji:"🔤"},2:{title:"Unit 2 · Fatha",emoji:"🌟"}};
const TIPS={"ذ":"Dhal is a soft th, like the th in \"this\".","ه":"Ha is a light h, like the h in \"hat\".","ك":"Kaf is a light k, like the k in \"kite\".","ء":"Hamza is a small stop in the throat, like the pause in \"uh-oh\".","ة":"Ta marbuta (round ta) only comes at the end of a word.","ظ":"Dha is a heavy th: the mouth is full.","ب":"Ba has one dot below.","ت":"Ta has two dots above.","ث":"Tha has three dots above; put the tongue tip between the teeth.","ج":"Jeem has one dot inside.","ح":"Ha is a deep breathy h from the throat.","خ":"Kha is like clearing the throat softly.","ص":"Sad is a heavy s: the mouth is full.","ض":"Dad is a heavy d: the mouth is full.","ط":"Ta here is heavy: mouth full.","ع":"Ayn comes from deep in the throat.","غ":"Ghayn is like a soft gargle.","ق":"Qaf is a deep k from the back of the throat."};

const AR_NAME={ا:"أَلِف",ء:"هَمْزَة",ب:"بَاء",ت:"تَاء",ث:"ثَاء",ج:"جِيم",ح:"حَاء",خ:"خَاء",د:"دَال",ذ:"ذَال",ر:"رَاء",ز:"زَاي",س:"سِين",ش:"شِين",ص:"صَاد",ض:"ضَاد",ط:"طَاء",ظ:"ظَاء",ع:"عَيْن",غ:"غَيْن",ف:"فَاء",ق:"قَاف",ك:"كَاف",ل:"لَام",م:"مِيم",ن:"نُون",ه:"هَاء",و:"وَاو",ي:"يَاء"};

// --- Book-order structure (Noor al-Bayan, pages 2-11) ---
const ROWS=[["ا","ب","ت","ث","ج"],["ح","خ","د","ذ","ر"],["ز","س","ش","ص","ض"],["ط","ظ","ع","غ","ف"],["ق","ك","ل","م","ن"],["ه","و","ء","ي"]];
const BOOKWORD={ا:["أَقْصَى","Al-Aqsa","🕌"],ء:["أَقْصَى","Al-Aqsa","🕌"],ب:["بَيْت","house","🏠"],ت:["تَمْر","dates","🌴"],ث:["ثَلَّاجَة","fridge","🧊"],ج:["جَمَل","camel","🐪"],ح:["حَمَامَة","dove","🕊️"],خ:["خَرُوف","sheep","🐑"],د:["دَائِرَة","circle","⭕"],ذ:["ذَيْل","tail","🐕"],ر:["رَغِيف","loaf of bread","🥖"],ز:["زَرَافَة","giraffe","🦒"],س:["سَمَكَة","fish","🐟"],ش:["شَمْعَة","candle","🕯️"],ص:["صَارُوخ","rocket","🚀"],ض:["ضَابِط","officer","👮"],ط:["طَائِرَة","plane","✈️"],ظ:["ظَرْف","envelope","✉️"],ع:["عَلَم","flag","🚩"],غ:["غَسَّالَة","washing machine","🧺"],ف:["فَرَاشَة","butterfly","🦋"],ق:["قَلَم","pen","🖊️"],ك:["كَعْبَة","Kaaba","🕋"],ل:["لَيْمُون","lemon","🍋"],م:["مَوْز","banana","🍌"],ن:["نَخْلَة","palm tree","🌴"],ه:["هَرَم","pyramid","🔺"],و:["وَرْدَة","rose","🌹"],ي:["يَد","hand","✋"]};
const NOJOIN="ادذرزوء";
const FORMS=c=>NOJOIN.includes(c)?[FG(c),"ـ"+FG(c)]:[FG(c),FG(c)+"ـ","ـ"+FG(c)+"ـ","ـ"+FG(c)];
const PAIRS=[["ب","ن"],["ت","ي"],["ث","ش"],["ج","خ"],["ز","ر"],["ذ","د"],["ض","ص"],["ظ","ط"],["غ","ع"],["ق","ف"],["ك","ل"],["ه","ح"]];
const SOUNDPAIRS=[["ق","ك"],["ز","ذ"],["ث","س"],["ظ","ذ"],["ط","ت"],["ض","د"],["ص","س"],["ح","ه"],["ع","ا"],["غ","خ"]];
function lessonsBuild(){
 const out=[];const P=n=>String(n).padStart(2,"0");
 ROWS.forEach((g,i)=>out.push({id:"u1-l"+P(i+1),unit:1,title:"Row "+(i+1)+": "+g.join(" "),type:"letters",letters:g}));
 out.push({id:"u1-l07",unit:1,title:"Names review",type:"letters-review",letters:FL});
 const B=[["ا","ب","ت","ث","ج","ح","خ","د","ذ"],["ر","ز","س","ش","ص","ض","ط","ظ","ع"],["غ","ف","ق","ك","ل","م","ن","ه","و","ي"]];
 let k=0;const U2=(o)=>out.push(Object.assign({id:"u2-l"+P(++k),unit:2},o));
 B.forEach((g,i)=>{const L2=g.flatMap(c=>c==="ا"?["ا","ء"]:[c]);for(let j=0;j<L2.length;j+=5){const part=L2.slice(j,j+5);U2({title:"Book lesson "+(i+1)+" · part "+(j/5+1)+": "+part.join(" "),type:"bookfatha",letters:part})}});
 U2({title:"Book lesson 4 · letters in the word",type:"positions",letters:FL});
 U2({title:"Book lesson 5 · similar letters",type:"similar",letters:FL});
 [WORDS.slice(0,4),WORDS.slice(4,8),WORDS.slice(8,12)].forEach((w,i)=>U2({title:"Drill "+(i+1)+" · read words",type:"words",words:w}));
 U2({title:"Fatha review",type:"fatha-review",letters:FL});
 return out;
}
const UNITS2={1:{title:"Unit 1 · The letters (page 2)",emoji:"🔤"},2:{title:"Unit 2 · Fatha (pages 3-11)",emoji:"🌟"}};
Object.assign(UNITS,UNITS2);
