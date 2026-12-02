// Public Wordwall games (third-party, free, no account needed to play; verified to load 2026-12-02). Opens in a new tab.
const WW=(t,u)=>({t,u});
const LINKS={
 letters:[WW("Arabic letters: match up (names)","https://wordwall.net/resource/6875561/arabic/arabic-letters-%d8%a7%d9%84%d8%ad%d8%b1%d9%88%d9%81-%d8%a7%d9%84%d9%87%d8%ac%d8%a7%d8%a6%d9%8a%d8%a9"),WW("Qaida: letters balloon pop (set 1)","https://wordwall.net/resource/86334597/lesson-1-set-1-qaida-noorania"),WW("Arabic letters: matching pairs","https://wordwall.net/resource/90301565/arabic-letters")],
 fatha:[WW("Letters with fatha: balloon pop","https://wordwall.net/resource/3214716/arabic-alphabets-letters-with-sound-fatha-level-a0"),WW("Letters with fatha: open the box","https://wordwall.net/resource/20156454/quran/arabic-letters-with-fatha"),WW("Letters with fatha (Arabic): watch and memorize","https://wordwall.net/resource/42737335/%D8%A7%D9%84%D8%AD%D8%B1%D9%88%D9%81-%D8%A3-%D9%89-%D8%A8%D8%A7%D9%84%D9%81%D8%AA%D8%AD%D8%A9")],
 vowels:[WW("Fathah, kasrah and dammah: quiz","https://wordwall.net/resource/66280676/fathah-kasrah-dammah")],
 words:[WW("Reading words with fatha: match up","https://wordwall.net/resource/8504244/arabic/reading-words-with-short-vowel-fatha")]};
function linksFor(l){const k=l.type.startsWith("letters")?["letters"]:l.type==="fatha-intro"?["vowels","fatha"]:l.type==="words"?["words"]:["fatha"];return k.flatMap(x=>LINKS[x]).slice(0,3)}
function linksBox(l){const a=linksFor(l);return a.length?`<div class="card"><h3>📎 Extra practice</h3><p class="tip">Free games on another website (opens in a new tab, may show ads).</p>${a.map(x=>`<p><a target="_blank" rel="noopener" href="${x.u}">${x.t}</a></p>`).join("")}</div>`:""}
