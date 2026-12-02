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

// --- Unit 4: Damma (book pages 18-23) ---
const DG=c=>c==="ا"?"أُ":c+"ُ";
const DSOUND=c=>FATHA_SOUND[c].replace(/a( \(heavy\))?$/,(m,h)=>"u"+(h||""));
const DROWS=[["ا","ب","ت","ث","ج"],["ح","خ","د","ذ","ر"]];
const VSETS="ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي".split(" ");
UNITS[4]={title:"Unit 4 · Damma (pages 18-23)",emoji:""};
Object.assign(DRILLS,{
19:"أُذِنَ بُثِبَ دُلِيَ دُقِبَ جُحِعَ حُهِدَ خُلِقَ دُعِيَ ذُبِحَ رُجِهَ زُرِعَ سُيِلَ شُكِرَ صُعِقَ ضُرِبَ طُرِحَ ظُلِهَ غُتِقَ غُلِبَ فُجِلَ قُثِلَ كُثِبَ لُعِنَ مُخِعَ ثُسِيَ هُدِيَ وُجِدَ وُضِعَ شُرِبَ زُسِمَ فُثِحَ دُبِعَ".split(" "),
20:"بُسِطَ وُزِنَ سُكِنَ خُبِزَ أُسِرَ يُذِلَ ثُرِكَ ثُبِتَ جُبِرَ حُرِثَ خُلِصَ دُخِلَ ذُكِرَ رُفِعَ زُجِرَ سُهِمَ شُرِحَ ضُبِطَ صُلِبَ عُهِدَ لُبِسَ مُحِضَ نُهِضَ هُبِشَ وُقِفَ شُحِذَ رُؤُفَ يُشِقُ كَمُلَ فَصُحَ مَرَحَ زَمُنَ".split(" "),
21:"غُسِلَ أُكِلَ حُسِرَ نُقِلَ فُرِصَ غُرِفَ عُقِدَ حُجِرَ سُبُل رُسُل أُفُق نُظُم ظُهِيَ ثُلِبَ لُطِفَ مَثُلَ دُبُرُه فُقُطِعَ عُمُرَا يُعِدُه فُقُتِلَ نَبُوءَة غُلِبَت خُمسَه سُدسُه فَسُقِيَ لَبُدَ قَبِهَت يَعِدُكُم كَلِمَتُه يَعِظُه عُنُقَك".split(" "),
22:"سَجَدَ فَخَشَعَ|قَرَأَ كُتُبَهُ|ثُلِيَ فَفُهِمَ|قُرِئَ وَكُتِبَ|وَقَفَ وَيَقِفُ|لُبِسَ وَخُلِعَ|جُرِحَ وَشُفِيَ|جُمِعَ وَقُسِمَ|بُعِثَ وَحُشِرَ|قُطِعَ فَوَصَلَ|زُرِقَ فَحَمِدَ|رَضِيَ وَفَرِحَ|كُتِبَ وَرُزُقَ|حَسُنَ عَمَلُكَ|خُلِصَ عَسَلُكَ|أُكِلَ بَلَحُكَ|فُقِدَ وَوُجِدَ|شَكَرَ وَشُكِرَ|نَظُفَ جَسَدُكَ|وَزَنَ وَيَزِنُ|جَمُلَ ثَمَرُكَ|قُطِفَ عِنَبُكَ فَأُكِلَ|شَرِبَ عُمَرُ لَبَنَهُ".split("|"),
23:"خَرَجَ عُمَرُ وَدَخَلَ|وَبَسَطَ فُرْشَهُ فَقَعَدَ|شَرِبَ فَذَهَبَ ظَمَؤُهُ|نَصَبَ سُرُرُهُ بِغُرْفَتِهِ|مَرِضَ فَضَعُفَ بَدَنُهُ|رَكِبَ جَمَلَهُ لِيَصِلَ رَحِمَهُ|كَتَبَ وَرَقَهُ بِقَلَمِهِ|وَقَرَأَ كُتُبَهُ فَعَلِمَ|وَسَلَكَ طُرُقَ سَلَفِهِ فَهُدِيَ|وَنَجَحَ وَلَدُهُ فَفَرِحَ|ظُلِمَ فَصَبَرَ فَنُصِرَ|كَمُلَ أَدَبُهُ فَحَسُنَ خُلُقُهُ".split("|")});
Object.assign(DRILLNOTE,{19:"Read each letter: first with damma, then kasra, then fatha.",20:"Read the first two letters together, then add the last one.",21:"Read the whole word smoothly, as one sound.",22:"Read the two words together, like one idea.",23:"Read the sentence smoothly, word by word."});
const _lb4=lessonsBuild;lessonsBuild=function(){const out=_lb4();let k=0;const P=n=>String(n).padStart(2,"0");
 DROWS.forEach((g,i)=>out.push({id:"u4-l"+P(++k),unit:4,title:"Book p.18 · letters with damma · part "+(i+1)+": "+g.join(" "),type:"damma",letters:g}));
 for(let j=0;j<VSETS.length;j+=3)out.push({id:"u4-l"+P(++k),unit:4,title:"Book p.18 · three vowels · part "+(j/3+1)+": "+VSETS.slice(j,j+3).join(" "),type:"vowelset",letters:VSETS.slice(j,j+3)});
 [19,20,21,22,23].forEach((pg,pi)=>{const ws=DRILLS[pg];const st=pg>=22?6:8;for(let j=0;j<ws.length;j+=st)out.push({id:"u4-l"+P(++k),unit:4,title:"Book p."+pg+" · Lesson "+(pi+3)+" · part "+(j/st+1),type:"drill",pg,variant:(pi+j/st)%2,words:ws.slice(j,j+st)})});
 out.push({id:"u4-l"+P(++k),unit:4,title:"Damma review",type:"damma-review",letters:DROWS.flat().concat(VSETS).filter((_,i)=>i%2===0)});
 return out};

// --- Unit 5: Madd / long vowels (book pages 24-38) ---
UNITS[5]={title:"Unit 5 · Long vowels (pages 24-38)",emoji:"📖"};
const MA1=[["عَ","عَا"],["بَ","بَا"],["تَ","تَا"],["ثَ","ثَا"],["جَ","جَا"],["حَ","حَا"],["خَ","خَا"],["دَ","دَا"],["ذَ","ذَا"],["رَ","رَا"]];
const MA2=[["زَا","زِى"],["سَا","سِى"],["شَا","شِى"],["صَا","صِى"],["ضَا","ضِى"],["طَا","طِى"],["ظَا","ظِى"],["عَا","عِى"],["غَا","غِى"],["فَا","فِى"]];
const MY1=[["إِ","إِى"],["بِ","بِى"],["تِ","تِى"],["ثِ","ثِى"],["جِ","جِى"],["حِ","حِى"],["خِ","خِى"],["دِ","دِى"],["ذِ","ذِى"],["رِ","رِى"]];
const MW1=[["أُ","أُو"],["بُ","بُو"],["ثُ","ثُو"],["تُ","تُو"],["جُ","جُو"],["حُ","حُو"],["خُ","خُو"],["دُ","دُو"],["ذُ","ذُو"],["رُ","رُو"],["زُ","زُو"],["سُ","سُو"]];
const MTR=[["شَا","شِى","شُو"],["صَا","صِى","صُو"],["ضَا","ضِى","ضُو"],["طَا","طِى","طُو"],["ظَا","ظِى","ظُو"],["عَا","عِى","عُو"],["غَا","غِى","غُو"],["فَا","فِى","فُو"],["قَا","قِى","قُو"],["كَا","كِى","كُو"],["لَا","لِى","لُو"],["مَا","مِى","مُو"],["نَا","نِى","نُو"],["هَا","هِى","هُو"],["وِى","وُو","وَا"],["يَا","يِى","يُو"]];
const MPAIRS24=[["قَمَ","قَامَ"],["عَدَ","عَادَ"],["سَدَ","سَادَ"],["مَلَ","مَالَ"],["فَقَ","فَاقَ"],["ثَمَ","ثَامَ"],["جَدَ","جَادَ"],["كَتَبَ","كَاتِبُ"],["ذَهَبَ","ذَاهِبُ"],["بَسَطَ","بَاسِطُ"],["عَبَدَ","عَابِدُ"],["ثَبَتَ","ثَابِتُ","ثَبَاتُ"],["سَمِعَ","سَامِعُ","سَمَاعُ"]];
const MPAIRS28=[["قِلَ","قِيلَ"],["شِدَ","شِيدَ"],["رِحَ","رِيحَ"],["غِبَ","غِيبَ"],["سِدِ","سِيدِى"],["طِرِى","طِيرِى"],["كِلِ","كِيلِى"],["صِدِى","صِيدِى"],["غَرِمَ","غَرِيمُ"],["سَمِعَ","سَمِيعُ"],["شَهِدَ","شَهِيدُ"],["نَعِمَ","نَعِيمُ"],["عَلِمَ","عَلِيمُ"],["أَمِنَ","أَمِينُ"]];
const MPAIRS33=[["صُمِ","صُومِى"],["قُلِ","قُولِى"],["كُنِ","كُونِى"],["يُجِ","يُوجِى"],["عُدِ","عُودِى"],["ثُبِ","ثُوبِى"],["شُهِدَ","شُوهِدَ"],["حُسِبَ","حُوسِبَ"],["لُحِظَ","لُوحِظَ"]];
Object.assign(DRILLS,{
"24w":"زَا سَا شَا صَا ضَا طَا ظَا عَا غَا فَا قَا كَا لَا مَا نَا هَا وَا يَا".split(" "),
"25":"ءَادَمُ هَاجَرَ طَاقَةً نَاقَةٌ غَالِبٌ ظَالِمٌ حَارِبَ جَامِعٌ ثَالِثُ دَابِرٌ ثَانِىَ خَالِكَ بَادِىَ فَاطِرَ دَاعِىَ يَخَافُ يُزَالُ يُغَاثُ يُطَافُ يُحَاسَبُ مَغَارِبُ مَغَانِمُ لَيَالِىَ مَفَاتِيحُ هُنَالِكَ دَعَانَا قَالَتَا مَاذَا طَعَامِكَ مِزَاجُهَا يُدَافِعُ أُكُلُهَا شَذَعَانُ نَاشِئَةً فَأَذَاقَهُ مَنَاكِيًا أَصَابَهَا تَحَاوُرُكُمَا رِعَايَتِهَا كَوَاعِبَ".split(" "),
"26":"صَوَابٌ سَحَابٌ بَنَاهَا ذَوَاتَا قَضَاهَا تَفَاهَمَا تَنَاصَرَا تَقَارَبَا تَدَارَكَا تَسَالَفَا يُدَافِعُ يُنَاقِشُ يُحَالِفُ يَتَرَاجَعُ يَتَوَاضَعُ أَسَاوِرَ أَكَابِرَ أَحَاسِينُ هَدَايَا قَضَايَا غَابَاتُ خَالَاتُ آتَاهَا آخِرَنَا آثَارَهَا".split(" "),
"26s":"آمَنَ آدَمُ|تَابَ وَأَنَابَ|هَاجَرَ وَجَاهَدَ|أَقَامَ صَلَاتَهُ|رَجَاهُ فَهَدَاهُ|أَجَابَهُ فَدَعَاهُ|أَطَاعَ عُمَرُ أَبَاهُ فَفَازَ بِرِضَا خَالِقِهِ".split("|"),
"27a":"بَا تَا ثَا يَا كَا شَا سِى حِى نُو لُو كُو".split(" "),
"27b":"مَلِكِ|صِرَطَ|هَذَا|إِلَى|ذَلِكَ|بَنِيهَا|هَذَانِ|سَعَى|يُرَى|مَتَاعُ|وَمَنُوةَ|يُجَاهِدُ|نَصَرَى|أُوتِيكَ|تَظَاهَرَا|فَحَشَرَ فَنَادَى|هُنَالِكَ دَعَا|وَأَرْنَا مَنَاسِكَنَا|كَذَلِكَ قَالَ|عَلَيهَا سَافِلُهَا|تَابَ وَءَامَنَ|تُرُودُ فَتَنَهَا|فَتَعَاطَى فَعَقَرَ|وَقَالَ مَا يَهُمْكُمَا|قَالَ لَا تَخَافَا|إِذَا تَلَيْهَا|ثُلُثَ وَرُبْعَ".split("|"),
"28w":"قِى كِى لِى مِى نِى هِى وِى يِى".split(" "),
"29":"أَخَى أَبِى كُلِى ذَوِى نُرِى حِينَ دِينَ فِيمَ تَبِيدَ رَفِيعُ مَقَامِى بَنَاتِى عِبَادِى مِيعَادُ فِيهَا تُثِيرُ يُصِيبُ يُزِيغُ يُقِيمَا سَبِيلِى عَذِى نُسُكِى أُحِيطَ بَدِيعُ عِزِينَ تَخَافِى بَصِيرُ فَرِيقَانِ ءَامِينَ عَمِينَ زِينَةُ عَشِيرَتَكَ أَبَابِيلَ حَاضِرِى صَرِيحَ سَرَابِيلَ خَالِدِينَ مَحَارِيبَ سَلِفِينَ فَكِهِينَ".split(" "),
"30":"عَصَانِى حِسَابِى لَقِينَا أُجِيبُ تَلِينُ يَضِيقُ دِيوَانُ مِيزَانُ آثِيمِينَ أَكِلِينَ آيَاتِى آخِذِينَ قَرَاطِيسُ فِدَائِى مُصِيبُهَا فُرُشِى".split(" "),
"30s":"صَلَاحِى فِى صَلَاتِى وَصِيَامِى|رَاحَتِى فِى طَاعَةِ خَالِقِى|زَارَنِى خَالِى وَمَعَهُ خَالَتِى|أُحَافِظُ عَلَى كُتُبِى وَأَدَوَاتِى|صَامَ وَقَامَ فَزَادَ إِيمَانُهُ|يَسِيرُ سَامِى مَعَ أَخِيهِ شَادِى|زَارَ أَبِى صَدِيقَهُ|لَبِسَ أَخِى مَلَابِسَهُ".split("|"),
"31":"وَقِيلِهِ|شِيعَتِهِ|لِصَاحِبِهِ|عَمَلِهِ|فَرَءَاهُ|هَذِهِ نَاقَةٌ|وَصَاحِبَتِهِ وَبَنِيهِ|سَنُعِيدُهَا سِيرَتَهَا|بَلِ قَادِرِينَ|سَرَابِيلَ تَقِيكُمُ|فِيهَا مَنَافِعُ وَمَشَارِبُ|وَلِىَ فِيهَا مَعَارِبُ|وَكُتُبِهِ وَرُسُلِهِ ءَايَتُنَا فَنَسِينَهَا|كَذَلِكَ يُرِيهِمُ خَالِدِينَ فِيهَا".split("|"),
"33":"أُوتُ مُوهِنُ يُولِجُ طُوبَى نُودِى شُورَى دُونِ ثُوبُوا رَسُولُ يَقُولُ يَحُورُ يَغُوثُ حُدُودُ هَارُونَ أُخُوكَ نُورِثُ تَمُورُ يُوسُفُ أَكُونَ صُدُورِ يُوثُقُ طَالُوتُ رُوحَنَا سَاهُونَ أَبُوهُمَا".split(" "),
"34":"قُومِهَا قُطُوفُهَا قُلُوبُنَا بُيُوتَ خُسُوفٍ مَلَكُوتُ شُرُوحٌ دَخَلُوهُ يُوعَظُ فُجُورَهَا ثُورُونَ يُرِيدُونَ رُوحِنَا أُوذِنَى أُوفِدَ تَدُودَانِ آسَفُونَا آمِنُونَ آتُونِي أُوتِينَا نُوحِيهَا قَامُوسِي طَابُورِي عَادُونِي خُصُوصٌ رُفُوفٌ وَارِدُهَا مَقَالِيدُ حُوتَهُمَا غُرُوبِهَا ثُبُوتِهَا يُوفِضُونَ".split(" "),
"35":"وُورِي دَاوُودُ|لَهُ مَا فِي|مَعَهُ فِي|خَلَقَهُ وَبَدَأَ|قَرِينُهُ هَذَا|فَوَكَزَهُ مُوسَى|بَرَزُوا لِجَالُوتَ وَجُنُودِهِ|وَقَتَلَ دَاوُودُ جَالُوتَ|وَحَبِطَ مَا صَنَعُوا فِيهَا|أُوتِيَ كِتَابَهُ بِيَمِينِهِ|وَكَانُوا لَنَا خَاشِعِينَ|قَالُوا هَذَا مَا وَعَدَنَا|فَقَعُوا لَهُ سَاجِدِينَ|مَالُهُ وَوَلَدُهُ|تَكُونُ لَهُ عَقِبَةُ|لَهُ بِرَازِقِينَ|وَخَرَقُوا لَهُ بَنِينَ|قَالَ لَهُ صَاحِبُهُ".split("|"),
"36":"حَدِيثُ مُوسَى|ءَامَنُوا وَعَمِلُوا|وَلَا يَكَادُ يَبِينُ|فَغَلَبُوا هُنَالِكَ|فِيهَا فُرْكَةُ|سَتَجِدُونَ ءَاخَرِينَ|فَيَكِيدُوا لَكَ|صَدَقُوا مَا عَاهَدُوا|نَسِيَا حُوتَهُمَا|قَالُوا بَلِ هَذِهِ بِضَاعَتُنَا|فِيهَا مَعَايِشُ|وَمَا كَانُوا سَبِيقِينَ|قَالُوا تَقَاسَمُوا|وَطُورِ سِينِينَ|يُرِيدُوا خِيَانَتَكَ|فِيهَا رُوَاسِىَ|كَانُوا يُسْرِعُونَ|إِلَيْهَهُ هُوَ|وَبَرَكَ فِيهَا|هَهُنَا قَاعِدُونَ|فَلَا رَفَثَ وَلَا فُسُوقَ|لَسَاحِرَانِ يُرِيدَانِ|فَلَا تَلُومُونِى وَلُومُوا|لَا تَقُولُوا رَاعِنَا|فَسَلِكَهُ يَتَبِيعُ|تَرَكَ ءَالَ مُوسَى".split("|"),
"37":"وَيَخَافُونَ عَذَابَهُ|بِمَا تَفِيضُونَ فِيهِ|فَإِذَا رَكِبُوا|هَارُونَ وَمُوسَى|وَحِينَ تَضَعُونَ|وَهُوَ يُعِظُهُ|فِى صُحُفِ مُوسَى|وَتَعَابِجَانِيهِ|وَيَقُولُونَ مَتَى|رَءَا قَمِيصَهُ|يَغَايِتُنَا يُوقِنُونَ|وَلَا يَكَادُ يُسِيغُهُ|وَأُوذُوا فِى سَبِيلِى|فَذُوقُوا عَذَابِى وَنُذُرِ|وَجُنُودَهُمَا|كَانُوا خَطِئِينَ|أَرَونِى مَاذَا خَلَقُوا|وَكَانُوا لَنَا عَبِيدِينَ|كَانُوا فِيهَا فَكِهِينَ|قَالُوا لَيُوسُفَ وَأَخُوهُ|كَادَ يَزِيغُ قُلُوبُ|فُومِهَا وَعَدَسِهَا وَبَصِلِهَا|أُعِيدُوا فِيهَا".split("|"),
"38":"سَامِي وَيُوسُفُ صَدِيقَانِ|سَامِي يَزُورُ أَقَارِبَهُ وَيُسَاعِدُ جِيرَانَهُ|يُوسُفُ قَرَأَ كِتَابَهُ وَذَاكَرَ دُرُوسَهُ|سَامِي يَزُورُ يُوسُفَ فِي مَرَضِهِ|يُوسُفُ بَرِئَ فَحَمِدَ خَالِقَهُ|عَائِشَةُ وَخَدِيجَةُ جَارَتَانِ|عَائِشَةُ: تُطِيعُ وَالِدَتَهَا وَأَبَاهَا وَتُحَافِظُ عَلَى كُتُبِهَا|خَدِيجَةُ: تُحَافِظُ عَلَى صَلَاتِهَا وَتَقُولُ سَعَادَتِي فِي دِينِي وَطَاعَةِ خَالِقِي".split("|")});
Object.assign(DRILLNOTE,{"24w":"Stretch the vowel: count two beats, aa.","25":"Read the whole word smoothly; stretch the long vowel.","26":"Read each word, then write it from memory.","26s":"Read the sentence smoothly, word by word.","27a":"The tiny alif above the letter means: stretch it, aa.","27b":"Watch for the small alif; read the long vowel.","28w":"Stretch the vowel: count two beats, ee.","29":"Read the whole word smoothly; stretch the long vowel.","30":"Read each word, then write it from memory.","30s":"Read the sentence smoothly, word by word.","31":"Small ya and small ha: هِى = ـهِ = هِ ; يَ = ىَ ; يِ = ىِ. Read the long vowel.","33":"Read the whole word smoothly; stretch the long vowel.","34":"Read each word, then write it from memory.","35":"The tiny waw above the letter means: stretch it, oo.","36":"Review: read each piece smoothly with its long vowel.","37":"Review: read each piece smoothly with its long vowel.","38":"Read the story sentence by sentence."});
const _lb5=lessonsBuild;lessonsBuild=function(){const out=_lb5();let k=0;const P=n=>String(n).padStart(2,"0");
 const U5=(o)=>out.push(Object.assign({id:"u5-l"+P(++k),unit:5},o));
 const MP=(t,items,note)=>U5({title:t,type:"mpair",items,note});
 const MN=(t,pairs)=>U5({title:t,type:"minpairs",pairs});
 const DR=(t,pg,st)=>{const ws=DRILLS[pg];for(let j=0;j<ws.length;j+=st)U5({title:t+" · part "+(j/st+1),type:"drill",pg,variant:(j/st)%2,words:ws.slice(j,j+st)})};
 MP("Book p.24 · madd with alif: letters",MA1,"Fatha + alif = long aa. Say the short one, then stretch the long one.");
 DR("Book p.24 · madd with alif: letters drill","24w",9);
 MN("Book p.24 · short word, long word · part 1",MPAIRS24.slice(0,7));
 MN("Book p.24 · short word, long word · part 2",MPAIRS24.slice(7));
 DR("Book p.25 · madd with alif: Quran words","25",10);
 DR("Book p.26 · madd with alif: spelling","26",9);
 DR("Book p.26 · madd with alif: sentences","26s",7);
 DR("Book p.27 · the small alif: letters","27a",6);
 DR("Book p.27 · the small alif: Quran words","27b",7);
 MP("Book p.28 · madd with ya: letters",MY1,"Kasra + ya = long ee. Say the short one, then stretch the long one.");
 MP("Book p.28 · alif madd or ya madd?",MA2,"Same letter, two long sounds: aa with alif, ee with ya.");
 DR("Book p.28 · madd with ya: letters drill","28w",8);
 MN("Book p.28 · short word, long word · part 1",MPAIRS28.slice(0,7));
 MN("Book p.28 · short word, long word · part 2",MPAIRS28.slice(7));
 DR("Book p.29 · madd with ya: Quran words","29",10);
 DR("Book p.30 · madd with ya: spelling","30",8);
 DR("Book p.30 · madd with ya: sentences","30s",8);
 DR("Book p.31 · the small ya: Quran words","31",7);
 MP("Book p.32 · madd with waw: letters · part 1",MW1.slice(0,6),"Damma + waw = long oo. Say the short one, then stretch the long one.");
 MP("Book p.32 · madd with waw: letters · part 2",MW1.slice(6),"Damma + waw = long oo. Say the short one, then stretch the long one.");
 MP("Book p.32 · three long sounds together · part 1",MTR.slice(0,8),"aa with alif, ee with ya, oo with waw. Say all three.");
 MP("Book p.32 · three long sounds together · part 2",MTR.slice(8),"aa with alif, ee with ya, oo with waw. Say all three.");
 MN("Book p.33 · short word, long word",MPAIRS33);
 DR("Book p.33 · madd with waw: Quran words","33",10);
 DR("Book p.34 · madd with waw: spelling","34",8);
 DR("Book p.35 · the small waw: Quran words","35",6);
 DR("Book p.36 · madd review · Quran words","36",7);
 DR("Book p.37 · madd review · more Quran words","37",6);
 DR("Book p.38 · madd review: stories","38",8);
 return out};
