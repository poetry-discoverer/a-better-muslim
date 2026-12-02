// Al-Minhaj track (A Better Muslim, second course) - content from Al-Minhaj L1, rewritten/rebuilt, identity stripped
const MDRILLS={
"m70":"سَأَ سَعَ هَمَ حَمَ فَعَ فَحَ بَتَ ذَكَ ثَمَ مَثَ فَدَ دَفَ بَسَ سَبَ تَكَ كَتَ".split(" "),
"m71":"رَضَ ضَرَ قَصَ صَقَ ظَرَ رَظَ طَقَ قَطَ طَغَ غَطَ قَضَ ضَقَ صَخَ خَصَ خَطَ طَخَ".split(" "),
"m72":"تَبَ طَبَ قَتَ قَطَ رَقَ حَضَ فَصَ صَفَ ذَهَ ظَهَ طَعَ عَطَ كَتَ قَذَ طَفَ فَطَ".split(" "),
"m73":"كَدَ قَضَ صَوَ وَصَ بَصَ صَبَ بَطَ طَبَ كَذَ قَتَ مَضَ رَدَ ظَعَ وَصَ فَدَ فَضَ".split(" "),
"m74":"غَصَ غَسَ دَصَ تَصَ حَدَ رَكَ كَرَ قَرَ صَهَ سَحَ مَدَ رَضَ شَتَ شَطَ عَذَ عَظَ".split(" "),
"m75":"حَرَ عَرَ حَظَ حَذَ دَسَ تَصَ زَعَ وَسَ عَقَ قَعَ فَرَ رَفَ لَطَ طَلَ بَخَ خَبَ".split(" "),
"m76":"أَخَذَ سَأَلَ دَرَأَ بَسَطَ عَبَدَ كَتَبَ تَرَكَ فَتَحَ بَهَتَ ثَلَبَ مَثَلَ بَحَثَ".split(" "),
"m79":"جَمَلَ سَجَدَ عَرَجَ حَمَدَ لَحَمَ فَتَحَ خَلَعَ بَخَعَ سَلَخَ".split(" "),
"m80":"دَمَعَ صَدَمَ فَسَدَ ذَكَرَ كَذَبَ نَبَذَ رَفَعَ عَرَضَ عَصَرَ زَرَعَ نَزَعَ لَمَزَ".split(" "),
"m81":"سَكَنَ كَسَبَ عَبَسَ شَفَعَ كَشَفَ خَمَشَ صَرَحَ نَصَحَ نَكَصَ ضَرَبَ حَضَرَ رَفَضَ".split(" "),
"m82":"طَرَحَ خَطَرَ وَسَطَ ظَعَنَ نَظَرَ وَعَظَ عَقَدَ فَعَلَ جَمَعَ غَرَسَ شَغَلَ بَلَغَ".split(" "),
"m83":"فَقَدَ نَفَعَ عَطَفَ قَصَدَ سَقَطَ خَلَقَ كَتَمَ سَكَبَ مَسَكَ لَمَسَ خَلَفَ فَصَلَ".split(" "),
"m84":"مَرَجَ نَشَأَ هَمَجَ حَمَلَ مَنَعَ حَكَمَ وَزَنَ أَلَهَ".split(" "),
"m86":"وَجَدَ نَزَغَ حَسَدَ غَضَبَ لَفَظَ كَسَبَ ذَهَبَ كَذَبَ نَزَلَ سَأَلَ حَمَلَ عَمَلَ كَتَمَ عَزَمَ غَرَضَ حَكَمَ".split(" "),
"m87":"وَلَدَ نَبَذَ سَلَفَ كَشَفَ أَمَرَ مَكَرَ بَلَغَ وَعَدَ عَدَدَ ضَرَبَ كَتَبَ بَسَطَ خَتَمَ ظَلَمَ زَعَمَ فَرَضَ".split(" "),
"m90":"تَرَكَ سَرَقَ فَصَلَ رَفَثَ مَرَجَ صَرَفَ شَرَحَ صَلَحَ وَقَعَ طَبَعَ شَرَعَ رَفَعَ حَضَرَ نَظَرَ جَهَرَ ظَهَرَ".split(" "),
"m91":"فَخَلَفَ وَصَدَفَ وَقَذَفَ وَخَسِفَ وَحَفَظَةَ وَقَعَدَ وَزَهَقَ وَوَضَعَ فَمَكَثَ فَخَرَجَ فَحَشَرَ وَذَكَرَ".split(" "),
"m96":"بِبَ رِحَ مِظَ لِجَ خِصَ قِبَ ضِحَ لِأَ ظِرَ بِعَ خِسَ ثِقَ غِضَ ذِكَ ثِمَ قِطَ".split(" "),
"m97":"يِئَ شِيَ شِهَ صِفَ يِشَ عِوَ خِلَ عِصَ فِئَ قِبَ غِسَ ثِقَ مِرَ ظِرَ مِئَ وِقَ".split(" "),
"m98":"رِحِمَ فِرِحَ بِخِلَ تَجِدُ سِخِطَ لَبِثَ كِرِهَ بَقِيَ بَرِقَ خَطِفَ خَسِرَ سَخِرَ غَضِبَ حَفِظَ حَسِبَ وَبِعَ".split(" "),
"m100":"يَئِسَ نَسِيَ شَهِدَ سَفِهَ يَشَائِ أَثَرِ خَلَتِ بَدَتِ شِيَةَ قِبَلِ عِوَجَ غَسَقِ فَلِمَ لَحِظَ وَلِيَ ثِقَةَ".split(" "),
"m101":"قِبَلَكَ تَبِعَكَ خَزَنَةِ وَرَثَةِ ثَمَرِهِ".split(" "),
"m106":"هُبُ صُلُ أُقُ سُقُ سُئُ كُرُ قُرُ صُفُ رُسُ رُقُ ثُلُ صُبُ عُنُ كُبُ ظُغُ يُهُ".split(" "),
"m107":"فُجُ نُرُ وُفُ لُقُ ذُرُ ضُرُ هُبُ حُسُ يُصُ ظُلُ قُطُ يُهُ شُرُ مُهُ ثُسُ ثُصُ".split(" "),
"m108":"هُدِيَ نُقِرَ أُفِكَ سُقِطَ سُئِلَ قُرِئَ ذُبِحَ تَصِفُ رُسُلُ تَصِلُ مَثَلُ حَصَبُ يَكُنِ كَبُرَ سُبُلَ ظُرُفَ".split(" "),
"m111":"وَجُمِعَ وَظُفِرَ وَوَضَعَ لَقُضِيَ وَنُذِرَ وَنَضَعَ وَيَهُبُ وَحَسُنَ وَمَثَلُ ءَأَلِدُ فَطُبِعَ فَبَهِتَ جَعَلَهُ لَعَلِمَهُ فَأَخَذَهُ فَأَكَلَهُ".split(" "),
"m112":"فَعَظُمَ أَحَدَهُمُ فَبَصَرُكَ عَضُدَكَ أَعِظُكَ تَأَذَرُ عَمَلُكَ فَقُطِعَ خُمُسَهُ".split(" "),
};
const MDRILLNOTE={
"m70":"Read each letter, then join them.",
"m71":"Read each letter, then join them.",
"m72":"Read each letter, then join them.",
"m73":"Read each letter, then join them.",
"m74":"Read each letter, then join them.",
"m75":"Read each letter, then join them.",
"m76":"Read each letter, then join them.",
"m79":"Read each letter, then join them.",
"m80":"Read each letter, then join them.",
"m81":"Read each letter, then join them.",
"m82":"Read each letter, then join them.",
"m83":"Read each letter, then join them.",
"m84":"Read the whole phrase smoothly, as one breath.",
"m86":"Read each letter, then join them.",
"m87":"Read each letter, then join them.",
"m90":"Read each letter, then join them.",
"m91":"Read the whole phrase smoothly, as one breath.",
"m96":"Read each letter, then join them.",
"m97":"Read each letter, then join them.",
"m98":"Read each letter, then join them.",
"m100":"Read the whole phrase smoothly, as one breath.",
"m101":"Read each letter, then join them.",
"m106":"Read each letter, then join them.",
"m107":"Read each letter, then join them.",
"m108":"Read the whole phrase smoothly, as one breath.",
"m111":"Read the whole phrase smoothly, as one breath.",
"m112":"Read the whole phrase smoothly, as one breath.",
};
Object.assign(DRILLS,MDRILLS);Object.assign(DRILLNOTE,MDRILLNOTE);
const MUNITS={1:{title:"Unit 1 · The 29 letters",emoji:"🔤"},2:{title:"Unit 2 \u00b7 Al-Fath",emoji:"\ud83c\udf1f"},3:{title:"Unit 3 \u00b7 Al-Kasr",emoji:"\ud83d\udcab"},4:{title:"Unit 4 \u00b7 Al-Dam",emoji:"\ud83c\udf19"},5:{title:"Unit 5 \u00b7 Al-Modod",emoji:"\ud83d\udcd6"},6:{title:"Unit 6 \u00b7 Al-Sukon",emoji:"\u2b55"},7:{title:"Unit 7 \u00b7 Al-Tanween",emoji:"\u3030"},8:{title:"Unit 8 \u00b7 Al-Tashdeed",emoji:"\ud83d\udcaa"},9:{title:"Unit 9 \u00b7 Reading",emoji:"\ud83d\udcda"}};
const MLESSONS=(function(){const out=[];const P=n=>String(n).padStart(2,"0");
const MG=[["ا","ب","ت","ث","ج","ح"],["خ","د","ذ","ر","ز","س"],["ش","ص","ض","ط","ظ"],["ع","غ","ف","ق","ك","ل"],["م","ن","ه","و","ي","ء"]];
MG.forEach((g,i)=>out.push({id:"m1-l"+P(i+1),unit:1,title:"Letters "+(i+1)+": "+g.join(" "),type:"letters",letters:g}));
out.push({id:"m1-l05",unit:1,title:"Letter shapes inside words",type:"positions",letters:["ب","ت","ج","ح","س","ع","ف","ق","م","ي"]});
let k2=0;const UM2=function(o){out.push(Object.assign({id:"m2-l"+P(++k2),unit:2},o))};
const DRM2=function(t,pg,st){const ws=MDRILLS[pg];for(let j=0;j<ws.length;j+=st)UM2({title:t+" · part "+(j/st+1),type:"drill",pg,variant:(j/st)%2,words:ws.slice(j,j+st)})};
let k3=0;const UM3=function(o){out.push(Object.assign({id:"m3-l"+P(++k3),unit:3},o))};
const DRM3=function(t,pg,st){const ws=MDRILLS[pg];for(let j=0;j<ws.length;j+=st)UM3({title:t+" · part "+(j/st+1),type:"drill",pg,variant:(j/st)%2,words:ws.slice(j,j+st)})};
let k4=0;const UM4=function(o){out.push(Object.assign({id:"m4-l"+P(++k4),unit:4},o))};
const DRM4=function(t,pg,st){const ws=MDRILLS[pg];for(let j=0;j<ws.length;j+=st)UM4({title:t+" · part "+(j/st+1),type:"drill",pg,variant:(j/st)%2,words:ws.slice(j,j+st)})};
DRM2("Al-Fath · drill p.70","m70",8);
DRM2("Al-Fath · drill p.71","m71",8);
DRM2("Al-Fath · drill p.72","m72",8);
DRM2("Al-Fath · drill p.73","m73",8);
DRM2("Al-Fath · drill p.74","m74",8);
DRM2("Al-Fath · drill p.75","m75",8);
DRM2("Al-Fath · drill p.76","m76",6);
DRM2("Al-Fath · drill p.79","m79",6);
DRM2("Al-Fath · drill p.80","m80",8);
DRM2("Al-Fath · drill p.81","m81",8);
DRM2("Al-Fath · drill p.82","m82",6);
DRM2("Al-Fath · drill p.83","m83",8);
DRM2("Al-Fath · drill p.84","m84",6);
DRM2("Al-Fath · drill p.86","m86",8);
DRM2("Al-Fath · drill p.87","m87",8);
DRM2("Al-Fath · drill p.90","m90",8);
DRM2("Al-Fath · drill p.91","m91",8);
DRM3("Al-Kasr · drill p.96","m96",8);
DRM3("Al-Kasr · drill p.97","m97",8);
DRM3("Al-Kasr · drill p.98","m98",8);
DRM3("Al-Kasr · drill p.100","m100",8);
DRM3("Al-Kasr · drill p.101","m101",6);
DRM4("Al-Dam · drill p.106","m106",8);
DRM4("Al-Dam · drill p.107","m107",8);
DRM4("Al-Dam · drill p.108","m108",8);
DRM4("Al-Dam · drill p.111","m111",8);
DRM4("Al-Dam · drill p.112","m112",6);
return out})();
