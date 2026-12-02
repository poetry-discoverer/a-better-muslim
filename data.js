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
var lessonsBuild=function(){
 const out=[];const P=n=>String(n).padStart(2,"0");
 ROWS.forEach((g,i)=>out.push({id:"u1-l"+P(i+1),unit:1,title:"Row "+(i+1)+": "+g.join(" "),type:"letters",letters:g}));
 out.push({id:"u1-l07",unit:1,title:"Names review",type:"letters-review",letters:FL.filter((_,i)=>i%2===0)});
 const B=[["ا","ب","ت","ث","ج","ح","خ","د","ذ"],["ر","ز","س","ش","ص","ض","ط","ظ","ع"],["غ","ف","ق","ك","ل","م","ن","ه","و","ي"]];
 let k=0;const U2=(o)=>out.push(Object.assign({id:"u2-l"+P(++k),unit:2},o));
 B.forEach((g,i)=>{const L2=g.flatMap(c=>c==="ا"?["ا","ء"]:[c]);for(let j=0;j<L2.length;j+=5){const part=L2.slice(j,j+5);U2({title:"Book lesson "+(i+1)+" · part "+(j/5+1)+": "+part.join(" "),type:"bookfatha",letters:part})}});
 for(let j=0;j<FL.length;j+=10)U2({title:"Book lesson 4 · letters in the word · part "+(j/10+1),type:"positions",letters:FL.slice(j,j+10)});
 U2({title:"Book lesson 5 · similar letters · look-alikes",type:"similar",which:0,letters:FL});
 U2({title:"Book lesson 5 · similar letters · sound-alikes",type:"similar",which:1,letters:FL});
 [8,9,10,11,12].forEach((pg,pi)=>{const ws=DRILLS[pg];const st=pg===12?6:8;for(let j=0;j<ws.length;j+=st)U2({title:"Book p."+pg+" · Lesson "+(pi+6)+" · part "+(j/st+1),type:"drill",pg,variant:(pi+j/st)%2,words:ws.slice(j,j+st)})});
 U2({title:"Fatha review",type:"fatha-review",letters:FL.filter((_,i)=>i%2===0)});
 return out;
}
const UNITS2={1:{title:"Unit 1 · The letters (page 2)",emoji:"🔤"},2:{title:"Unit 2 · Fatha (pages 3-11)",emoji:"🌟"}};
Object.assign(UNITS,UNITS2);

const DRILLS={11:"سَمَح نَهَر وَلَج رَبَأ عَرَض خَلَد قَنَص صَهَر صَدَر مَقَت نَبَض طَلَق أَثَر قَنَع لَقَط نَسَف نَصَف فَتَن فَطَر شَمَخ طَرَق تَرَك رَقَد رَكَض فَقَد لَمَس هَمَز حَسَد عَثَر جَثَم وَلَد وَرَد بَسَط بَصَع غَبَق نَكَص نَقَص نَثَر نَفَث لَفَح".split(" "),8:"أَمَر سَأَل لَجَأ بَطَش نَبَذ ثَقَب تَجَر كَتَب ثَبَت ثَرَد نَشَر بَعَث جَلَس سَجَد نَسَج حَبَس طَحَن مَسَح خَضَع نَخَر نَسَخ نَفَد صَدَع قَعَد ذَهَب لَذَع أَخَذ رَزَق رَكَع قَرَأ غَسَل نَصَر".split(" "),9:"وَعَظ حَرَث أَكَل ضَجَع قَرَض ظَهَر زَحَف لَزَق غَمَز سَكَب مَسَخ عَبَس شَرَع خَشَع خَمَش صَدَق بَصَم فَحَص ضَرَب هَضَم غَمَض طَلَع خَطَب غَبَط ظَلَم نَظَر لَحَظ عَكَف سَعَل قَلَع غَفَر ضَغَط".split(" "),10:"صَعَد وَلَه فَطَم شَغَف مَضَغ نَفَخ شَفَع شَرَح قَنَت سَقَط خَلَق كَسَر شَكَر مَلَك لَطَم حَلَف قَفَل مَلَأ هَمَس هَجَم نَشَأ مَنَح سَكَن هَتَف نَهَب نَدَه يَنَع دَيَن يَفَع وَعَز صَنَع صَمَد".split(" ")};
Object.assign(DRILLS,{12:"رَكَعَ وَسَجَدَ|دَخَلَ وَجَلَسَ|مَسَكَ فَنَظَرَ|قَنَتَ فَذَكَرَ|زَرَعَ وَحَصَدَ|عَرَفَ وَكَتَمَ|حَلَفَ فَصَدَقَ|سَأَلَ فَعَرَفَ|غَرَسَ فَنَبَتَ|خَلَقَ فَرَزَقَ|بَسَطَ فَوَهَبَ|عَبَدَ فَشَكَرَ|قَفَزَ فَوَقَعَ|عَبَسَ وَبَسَرَ|قَرَأَ وَكَتَبَ فَنَجَحَ|حَكَمَ وَعَدَلَ فَصَدَقَ|قَطَعَ وَنَشَرَ فَصَنَعَ|طَحَنَ وَنَخَلَ فَعَجَنَ".split("|"),14:"يَبِسَ حَبِطَ عَيِمَ وَثِقَ وَجِلَ رَجِمَ بَجِلَ قَيِمَ حَيِرَ حَرِصَ حَزِنَ أَسِفَ خَشِيَ نَصِيَ نَضِيَ خَطِفَ حَظِيَ لَعِيَ نَفِحِ سَفِبَ حَفِظَ بَقِيَ بَكِمَ عَلِمَ سَجِعَ حَيِقَ عَجِهَ عَوِرَ رَكِبَ سَعِكَ شَرِبَ ظَفِرَ".split(" "),15:"ضَحِكَ مَرِحَ عَمِلَ عَقِلَ حَيِيَ غَضِبَ خَجِلَ جَهِلَ أَذِنَ أَلِفَ صَحِبَ عَنِتَ شَعِثَ رَقِبَ دَكِنَ صَبِبَ كَثِبَ بَشِمَ خَصِبَ دَسِمَ صَدِئَ نَضِحَ قَضِمَ لَظِيَ نَغِضَ لَغِبَ نَبِلَ دَهِشَ حَنِفَ دَفِئَ ظَمِئَ بَرِئَ".split(" "),16:"سَمِعَ نَشِطَ حَمِدَ بَرِقَ كَمِهَ عَقِلَ إِرَمَ فِئَةَ مِئَةَ هِبَةَ وَذَرِ وَرَقِ صِفَةَ وَهِمَ هَلِعَ دَلِهَ صَحِبَكَ بِيَدِكَ قِبَلَكَ فَظِفِقَ وَقَعَتِ فَقَزِعَ تَبِعَكَ وَوَرِثَ بِيَدِهِ بِعِظَمِ وَرَثَةٌ لِأَهَبَ عَقِبِهِ لَخَبِطَ قَدَمِكَ وَعَنَتِ".split(" "),17:"عَطِسَ فَحَمِدَ|رَكِبَ وَرَدِفَ|بَرِئَ فَشَكَرَ|سَكِتَ فَسَلِمَ|ذَكَرَ فَخَشِيَ|فَهِمَ وَعَلِمَ|كَرِهَ وَسَخِطَ|رَكَضَ فَتَعِبَ|مَرِضَ فَصَبَرَ|حَفِظَ فَقَوِيَ|عَمِلَ فَرَبِحَ|طَعِمَ فَشَبِعَ|فَرِحَ فَضَحِكَ|نَعِمَ وَأَمِنَ|سَهِرَ فَتَعِبَ|قَعَدَ وَشَهِدَ|صَدَقَ فَرَبِحَ|كَذِبَ فَخَسِرَ|وَلِيَ فَعَدَلَ فَأَمِنَ|عَلِمَ بِكَ فَأَذِنَ لَكَ|أَكَلَ وَشَرِبَ - فَحَمِدَ وَلَبِسَ - وَخَرَجَ لِعَمَلِهِ".split("|")});
const DRILLWORD=w=>w.replace(/\u064E$/,"");
const DRILLNOTE={11:"Read the whole word smoothly, as one sound.",8:"Read each letter, then join them.",9:"Read the letters, then read the whole word.",10:"Read the first two letters together, then add the last one."};
Object.assign(DRILLNOTE,{12:"Read the two words together, like one idea.",14:"Read the first two letters together, then add the last one.",15:"Read the first two letters together, then the last letter, then the whole word.",16:"Read the whole word smoothly, as one sound.",17:"Read the two words together, like one idea."});

const FK=c=>c==="ا"?"إِ":c+"ِ";
const KSOUND=c=>FATHA_SOUND[c].replace(/a( \(heavy\))?$/,(m,h)=>"i"+(h||""));
const KROWS=[["ا","ب","ت","ث","ج"],["ح","خ","د","ذ"],["ر","ز","س","ش"]];
const KPAIRS=["ص","ض","ط","ظ","ع","غ","ف","ق","ك","ل","م","ن","ه","و","ي"];
UNITS[3]={title:"Unit 3 · Kasra (pages 13-17)",emoji:"💫"};
const _lb=lessonsBuild;lessonsBuild=function(){const out=_lb();let k=0;const P=n=>String(n).padStart(2,"0");
 KROWS.forEach((g,i)=>out.push({id:"u3-l"+P(++k),unit:3,title:"Book p.13 · letters with kasra · part "+(i+1)+": "+g.join(" "),type:"kasra",letters:g}));
 out.push({id:"u3-l"+P(++k),unit:3,title:"Book p.13 · fatha and kasra together · part 1",type:"kasra-pairs",letters:KPAIRS.slice(0,8)});
 out.push({id:"u3-l"+P(++k),unit:3,title:"Book p.13 · fatha and kasra together · part 2",type:"kasra-pairs",letters:KPAIRS.slice(8)});
 [14,15,16,17].forEach((pg,pi)=>{const ws=DRILLS[pg];const st=pg===17?7:8;for(let j=0;j<ws.length;j+=st)out.push({id:"u3-l"+P(++k),unit:3,title:"Book p."+pg+" · Lesson "+(pi+2)+" · part "+(j/st+1),type:"drill",pg,variant:(pi+j/st)%2,words:ws.slice(j,j+st)})});
 out.push({id:"u3-l"+P(++k),unit:3,title:"Kasra review",type:"kasra-review",letters:KROWS.flat().concat(KPAIRS).filter((_,i)=>i%2===0)});
 return out};
