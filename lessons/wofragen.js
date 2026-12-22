/* Lesson: questions with prepositions — Worauf? Worüber? Wofür? / Auf wen? Mit wem?
   Each question: [sentence, answer, explanation ar, fr, en, hint, options] */
(window.LESSONS=window.LESSONS||[]).push({
id:"wofragen",
de:"Worauf? Auf wen?",
title:{ar:"السؤال مع حرف الجر",fr:"Questions avec préposition",en:"Questions with prepositions"},
sub:{ar:"كيف نسأل ونجيب بفعل مع حرف جر، في Akkusativ وDativ، وما الفرق بين السؤال عن شيء والسؤال عن شخص. من الأسهل إلى الأصعب، مع تصحيح وشرح فوري.",
fr:"Comment poser une question et répondre avec un verbe à préposition, à l'accusatif et au datif, et la différence entre une chose et une personne. Du plus facile au plus difficile.",
en:"How to ask and answer with a verb + preposition, in the accusative and the dative, and the difference between asking about a thing and a person. From easiest to hardest."},
reviewTitle:{ar:"الجداول والقواعد للمراجعة",fr:"Tableaux et règles de révision",en:"Review tables and rules"},
review(lang,H){
 const X={ar:{t:"شيء",p:"شخص",v:"حرف الجر يبدأ بحرف علّة ← wor-",c:"حرف الجر يبدأ بحرف ساكن ← wo-",a:"في الجواب"},
  fr:{t:"chose",p:"personne",v:"préposition qui commence par une voyelle → wor-",c:"préposition qui commence par une consonne → wo-",a:"Dans la réponse"},
  en:{t:"thing",p:"person",v:"preposition starts with a vowel → wor-",c:"preposition starts with a consonant → wo-",a:"In the answer"}}[lang];
 const V=[["auf","worauf"],["an","woran"],["über","worüber"],["um","worum"],["aus","woraus"]],C=[["für","wofür"],["mit","womit"],["von","wovon"],["nach","wonach"],["zu","wozu"],["vor","wovor"],["bei","wobei"]];
 const P=[["warten auf + Akk","Worauf wartest du?","Auf wen wartest du?"],["denken an + Akk","Woran denkst du?","An wen denkst du?"],["sich ärgern über + Akk","Worüber ärgerst du dich?","Über wen ärgerst du dich?"],["sich interessieren für + Akk","Wofür interessierst du dich?","Für wen interessierst du dich?"],["schreiben mit + Dat","Womit schreibst du?","Mit wem schreibst du?"],["träumen von + Dat","Wovon träumst du?","Von wem träumst du?"]];
 const D=[["Wartest du auf den Bus?","Ja, ich warte darauf."],["Wartest du auf Tom?","Ja, ich warte auf ihn."],["Denkst du an die Prüfung?","Ja, ich denke daran."],["Denkst du an deine Mutter?","Ja, ich denke an sie."]];
 const tips={
 ar:["<b>السؤال الأول دائمًا: هل نسأل عن شيء أم عن شخص؟</b>",
 "<b>مع الشيء</b> كلمة السؤال لا تتغيّر بين Akkusativ وDativ: [[Worauf wartest du?]] (Akk) · [[Womit fährst du?]] (Dat). <b>مع الشخص</b> نختار [[wen]] (Akk) أو [[wem]] (Dat). <b>وفي الجواب</b> تتبع الأداة الحالة: [[auf den Bus · mit dem Bus]].",
 "<b>شيء ← wo(r) + حرف الجر:</b> [[Ich warte auf den Bus. → Worauf wartest du?]]",
 "<b>wo أم wor؟</b> إذا بدأ حرف الجر بحرف علّة نضيف r: [[worauf, woran, worüber, worum]]. وإذا بدأ بحرف ساكن: [[wofür, womit, wovon, wonach, wovor]].",
 "<b>شخص ← حرف الجر + wen أو wem:</b> [[Ich warte auf meinen Freund. → Auf wen wartest du?]]",
 "<b>wen أم wem؟</b> نفس حالة الفعل: [[warten auf + Akk → Auf wen?]] · [[sprechen mit + Dat → Mit wem?]].",
 "<b>انتبه — تصحيح لدفترك:</b> [[warten auf]] يأخذ Akkusativ، فنقول [[Auf wen wartest du?]]، وليس [[Auf wem]].",
 "<b>في الجواب:</b> شيء ← [[da(r)]] + حرف الجر: [[darauf, daran, dafür, damit]]. شخص ← حرف الجر + ضمير: [[auf ihn, an sie, mit ihr]].",
 "<b>في الكلام اليومي</b> يقول الألمان أحيانًا [[Auf was wartest du?]]، لكن الصيغة الصحيحة في الكتابة والامتحان هي [[Worauf wartest du?]]."],
 fr:["<b>Première question : on pose une question sur une chose ou sur une personne ?</b>",
 "<b>Avec une chose</b>, le mot interrogatif ne change pas entre accusatif et datif : [[Worauf wartest du?]] (Akk) · [[Womit fährst du?]] (Dat). <b>Avec une personne</b>, on choisit [[wen]] (Akk) ou [[wem]] (Dat). <b>Dans la réponse</b>, l'article suit le cas : [[auf den Bus · mit dem Bus]].",
 "<b>Chose → wo(r) + préposition :</b> [[Ich warte auf den Bus. → Worauf wartest du?]]",
 "<b>wo ou wor ?</b> Si la préposition commence par une voyelle, on ajoute r : [[worauf, woran, worüber, worum]]. Si elle commence par une consonne : [[wofür, womit, wovon, wonach, wovor]].",
 "<b>Personne → préposition + wen ou wem :</b> [[Ich warte auf meinen Freund. → Auf wen wartest du?]]",
 "<b>wen ou wem ?</b> Le même cas que le verbe : [[warten auf + Akk → Auf wen?]] · [[sprechen mit + Dat → Mit wem?]].",
 "<b>Attention — correction de ton cahier :</b> [[warten auf]] prend l'accusatif, donc [[Auf wen wartest du?]], pas [[Auf wem]].",
 "<b>Dans la réponse :</b> chose → [[da(r)]] + préposition : [[darauf, daran, dafür, damit]]. Personne → préposition + pronom : [[auf ihn, an sie, mit ihr]].",
 "<b>À l'oral</b>, on entend parfois [[Auf was wartest du?]], mais la forme correcte à l'écrit et à l'examen est [[Worauf wartest du?]]."],
 en:["<b>First question: are you asking about a thing or a person?</b>",
 "<b>With a thing</b>, the question word is the same for accusative and dative: [[Worauf wartest du?]] (Akk) · [[Womit fährst du?]] (Dat). <b>With a person</b>, choose [[wen]] (Akk) or [[wem]] (Dat). <b>In the answer</b>, the article follows the case: [[auf den Bus · mit dem Bus]].",
 "<b>Thing → wo(r) + preposition:</b> [[Ich warte auf den Bus. → Worauf wartest du?]]",
 "<b>wo or wor?</b> If the preposition starts with a vowel, add r: [[worauf, woran, worüber, worum]]. If it starts with a consonant: [[wofür, womit, wovon, wonach, wovor]].",
 "<b>Person → preposition + wen or wem:</b> [[Ich warte auf meinen Freund. → Auf wen wartest du?]]",
 "<b>wen or wem?</b> The same case as the verb: [[warten auf + Akk → Auf wen?]] · [[sprechen mit + Dat → Mit wem?]].",
 "<b>Careful — a correction to your notebook:</b> [[warten auf]] takes the accusative, so [[Auf wen wartest du?]], not [[Auf wem]].",
 "<b>In the answer:</b> thing → [[da(r)]] + preposition: [[darauf, daran, dafür, damit]]. Person → preposition + pronoun: [[auf ihn, an sie, mit ihr]].",
 "<b>In casual speech</b> people sometimes say [[Auf was wartest du?]], but the correct form for writing and exams is [[Worauf wartest du?]]."]}[lang];
 const G={ar:{h:"السؤال والجواب: شيء أو شخص × Akkusativ أو Dativ",s:"شيء",p:"شخص",q:"السؤال",a:"الجواب",k:"باختصار"},fr:{h:"Question et réponse : chose ou personne × accusatif ou datif",s:"chose",p:"personne",q:"question",a:"réponse",k:"en bref"},en:{h:"Question and answer: thing or person × accusative or dative",s:"thing",p:"person",q:"question",a:"answer",k:"short"}}[lang];
 const cells=[["Akkusativ","warten auf + Akk",[["s","Worauf wartest du?","Ich warte auf den Bus.","darauf"],["p","Auf wen wartest du?","Ich warte auf meinen Freund.","auf ihn"]]],
  ["Dativ","sprechen mit + Dat · fahren mit + Dat",[["s","Womit fährst du?","Ich fahre mit dem Bus.","damit"],["p","Mit wem sprichst du?","Ich spreche mit meinem Lehrer.","mit ihm"]]]];
 const grid=`<h3 class="rh">${H.esc(G.h)}</h3><div class="tables">${cells.map(([c,v,rows])=>`<div class="tb"><h3 style="color:${c=="Akkusativ"?"var(--blue)":"var(--red)"}">${c}<small>${H.esc(v)}</small></h3><ul class="exl">${rows.map(r=>`<li><small style="color:var(--soft)"><bdi>${H.esc(r[0]=="s"?G.s:G.p)}</bdi></small><br><b>${H.esc(r[1])}</b><br>— ${H.esc(r[2])}<br><small style="color:var(--soft)"><bdi>${H.esc(G.k)}:</bdi></small> <b>${H.esc(r[3])}</b></li>`).join("")}</ul></div>`).join("")}</div>`;
 const li=a=>`<ul class="exl">${a.map(r=>`<li><b>${H.esc(r[0])}</b> → ${H.esc(r[1])}</li>`).join("")}</ul>`;
 return grid+`<div class="tables">
<div class="tb"><h3>wor-<small>${H.esc(X.v)}</small></h3>${li(V)}</div>
<div class="tb"><h3>wo-<small>${H.esc(X.c)}</small></h3>${li(C)}</div>
<div class="tb"><h3>${H.esc(X.t)} / ${H.esc(X.p)}</h3><ul class="exl">${P.map(r=>`<li><small style="color:var(--soft)">${H.esc(r[0])}</small><br><b>${H.esc(r[1])}</b><br><b>${H.esc(r[2])}</b></li>`).join("")}</ul></div>
<div class="tb"><h3>${H.esc(X.a)}</h3><ul class="exl">${D.map(r=>`<li>${H.esc(r[0])}<br>— <b>${H.esc(r[1])}</b></li>`).join("")}</ul></div>
</div>
<ul class="tips">${tips.map(s=>`<li>${H.de(s)}</li>`).join("")}</ul>`;
},
levels:[
{name:{ar:"wo أم wor؟",fr:"wo ou wor ?",en:"wo or wor?"},task:{ar:"نسأل عن شيء — اختر كلمة السؤال (حرف الجر في التلميح)",fr:"On pose une question sur une chose — choisis le mot interrogatif (préposition dans l'indice)",en:"Asking about a thing — choose the question word (the preposition is in the hint)"},word:1,q:[
["___ wartest du?","Worauf","auf يبدأ بحرف علّة ← wor + auf.","auf commence par une voyelle → wor + auf.","auf starts with a vowel → wor + auf.","auf",["Worauf","Woauf","Wofauf","Worauff"]],
["___ interessierst du dich?","Wofür","für يبدأ بحرف ساكن ← wo + für.","für commence par une consonne → wo + für.","für starts with a consonant → wo + für.","für",["Wofür","Worfür","Wofüer","Wosfür"]],
["___ ärgerst du dich?","Worüber","über يبدأ بحرف علّة ← wor + über.","über commence par une voyelle → wor + über.","über starts with a vowel → wor + über.","über",["Worüber","Woüber","Wodüber","Worüberr"]],
["___ denkst du?","Woran","an يبدأ بحرف علّة ← wor + an.","an commence par une voyelle → wor + an.","an starts with a vowel → wor + an.","an",["Woran","Woan","Wodan","Worran"]],
["___ schreibst du?","Womit","mit يبدأ بحرف ساكن ← wo + mit.","mit commence par une consonne → wo + mit.","mit starts with a consonant → wo + mit.","mit",["Womit","Wormit","Wosmit","Womitt"]],
["___ träumst du?","Wovon","von يبدأ بحرف ساكن ← wo + von.","von commence par une consonne → wo + von.","von starts with a consonant → wo + von.","von",["Wovon","Worvon","Wodvon","Wovonn"]],
["___ fragt der Tourist?","Wonach","nach يبدأ بحرف ساكن ← wo + nach.","nach commence par une consonne → wo + nach.","nach starts with a consonant → wo + nach.","nach",["Wonach","Wornach","Wodnach","Wonnach"]],
["___ kümmerst du dich?","Worum","um يبدأ بحرف علّة ← wor + um.","um commence par une voyelle → wor + um.","um starts with a vowel → wor + um.","um",["Worum","Woum","Wodum","Worrum"]],
["___ hast du Angst?","Wovor","vor يبدأ بحرف ساكن ← wo + vor.","vor commence par une consonne → wo + vor.","vor starts with a consonant → wo + vor.","vor",["Wovor","Worvor","Wodvor","Wovorr"]],
["___ freut sich Jana am meisten?","Worauf","sich freuen auf ← wor + auf.","sich freuen auf → wor + auf.","sich freuen auf → wor + auf.","auf",["Worauf","Woauf","Wofauf","Worauff"]],
["___ besteht der Saft?","Woraus","aus يبدأ بحرف علّة ← wor + aus.","aus commence par une voyelle → wor + aus.","aus starts with a vowel → wor + aus.","aus",["Woraus","Woaus","Wodaus","Worraus"]]]},
{name:{ar:"شيء أم شخص؟",fr:"Chose ou personne ?",en:"Thing or person?"},task:{ar:"اقرأ الجواب: هل هو شيء أم شخص؟ ثم اختر السؤال",fr:"Lis la réponse : chose ou personne ? Puis choisis la question",en:"Read the answer: thing or person? Then choose the question"},word:1,q:[
["___ wartest du? — Auf den Bus.","Worauf","der Bus شيء ← Worauf.","der Bus est une chose → Worauf.","der Bus is a thing → Worauf.","",["Worauf","Auf wen","Auf wem","Woauf"]],
["___ wartest du? — Auf meine Schwester.","Auf wen","أختي شخص ← حرف الجر + wen (warten auf + Akk).","Ma sœur est une personne → préposition + wen (warten auf + Akk).","My sister is a person → preposition + wen (warten auf + Akk).","",["Auf wen","Worauf","Auf wem","Woauf"]],
["___ denkst du? — An meine Prüfung.","Woran","الامتحان شيء ← Woran.","L'examen est une chose → Woran.","The exam is a thing → Woran.","",["Woran","An wen","An wem","Woan"]],
["___ denkst du? — An meine Mutter.","An wen","أمي شخص ← An wen (denken an + Akk).","Ma mère est une personne → An wen (denken an + Akk).","My mother is a person → An wen (denken an + Akk).","",["An wen","Woran","An wem","Woan"]],
["___ sprichst du? — Mit meinem Lehrer.","Mit wem","المعلّم شخص ← Mit wem (mit + Dat).","Le professeur est une personne → Mit wem (mit + Dat).","The teacher is a person → Mit wem (mit + Dat).","",["Mit wem","Mit wen","Womit","Wormit"]],
["___ schreibst du? — Mit einem Bleistift.","Womit","قلم الرصاص شيء ← Womit.","Le crayon est une chose → Womit.","The pencil is a thing → Womit.","",["Womit","Mit wem","Mit wen","Wormit"]],
["___ ärgerst du dich? — Über die Hitze.","Worüber","الحرّ شيء ← Worüber.","La chaleur est une chose → Worüber.","The heat is a thing → Worüber.","",["Worüber","Über wen","Über wem","Woüber"]],
["___ ärgerst du dich? — Über meinen Bruder.","Über wen","أخي شخص ← Über wen (sich ärgern über + Akk).","Mon frère est une personne → Über wen (sich ärgern über + Akk).","My brother is a person → Über wen (sich ärgern über + Akk).","",["Über wen","Worüber","Über wem","Woüber"]],
["___ interessierst du dich? — Für Sport.","Wofür","الرياضة شيء ← Wofür.","Le sport est une chose → Wofür.","Sport is a thing → Wofür.","",["Wofür","Für wen","Für wem","Worfür"]],
["___ ist das Geschenk? — Für meine Oma.","Für wen","جدّتي شخص ← Für wen (für + Akk).","Ma grand-mère est une personne → Für wen (für + Akk).","My grandma is a person → Für wen (für + Akk).","",["Für wen","Wofür","Für wem","Worfür"]],
["___ träumst du? — Von einem großen Haus.","Wovon","البيت شيء ← Wovon.","La maison est une chose → Wovon.","The house is a thing → Wovon.","",["Wovon","Von wem","Von wen","Worvon"]],
["___ träumst du? — Von meiner Familie.","Von wem","العائلة أشخاص ← Von wem (von + Dat).","La famille, ce sont des personnes → Von wem (von + Dat).","Family means people → Von wem (von + Dat).","",["Von wem","Wovon","Von wen","Worvon"]]]},
{name:{ar:"wen أم wem؟",fr:"wen ou wem ?",en:"wen or wem?"},task:{ar:"نسأل عن شخص — Akkusativ ← wen، Dativ ← wem",fr:"On pose une question sur une personne — accusatif → wen, datif → wem",en:"Asking about a person — accusative → wen, dative → wem"},o:["wen","wem"],word:1,q:[
["Auf ___ wartest du?","wen","warten auf + Akkusativ ← wen. (في دفترك: «auf wem» — الصحيح auf wen.)","warten auf + accusatif → wen. (Ton cahier dit « auf wem » — c'est auf wen.)","warten auf + accusative → wen. (Your notebook says “auf wem” — it's auf wen.)"],
["Mit ___ sprichst du?","wem","mit + Dativ دائمًا ← wem.","mit + datif (toujours) → wem.","mit always takes the dative → wem."],
["An ___ denkst du?","wen","denken an + Akkusativ ← wen.","denken an + accusatif → wen.","denken an + accusative → wen."],
["Von ___ träumst du?","wem","von + Dativ دائمًا ← wem.","von + datif (toujours) → wem.","von always takes the dative → wem."],
["Für ___ ist das Geschenk?","wen","für + Akkusativ دائمًا ← wen.","für + accusatif (toujours) → wen.","für always takes the accusative → wen."],
["Bei ___ wohnst du?","wem","bei + Dativ دائمًا ← wem.","bei + datif (toujours) → wem.","bei always takes the dative → wem."],
["Über ___ sprecht ihr?","wen","sprechen über + Akkusativ ← wen.","sprechen über + accusatif → wen.","sprechen über + accusative → wen."],
["Nach ___ fragt der Mann?","wem","nach + Dativ دائمًا ← wem.","nach + datif (toujours) → wem.","nach always takes the dative → wem."],
["Um ___ kümmerst du dich?","wen","sich kümmern um + Akkusativ ← wen.","sich kümmern um + accusatif → wen.","sich kümmern um + accusative → wen."],
["Vor ___ hast du Angst?","wem","Angst haben vor + Dativ ← wem.","Angst haben vor + datif → wem.","Angst haben vor + dative → wem."],
["Zu ___ gehst du heute Abend?","wem","zu + Dativ دائمًا ← wem.","zu + datif (toujours) → wem.","zu always takes the dative → wem."],
["Über ___ ärgerst du dich?","wen","sich ärgern über + Akkusativ ← wen.","sich ärgern über + accusatif → wen.","sich ärgern über + accusative → wen."]]},
{name:{ar:"الجواب: Akk أم Dat؟",fr:"La réponse : Akk ou Dat ?",en:"The answer: Akk or Dat?"},task:{ar:"أجب عن السؤال — الأداة تتبع حالة الفعل",fr:"Réponds à la question — l'article suit le cas du verbe",en:"Answer the question — the article follows the verb's case"},word:1,q:[
["Auf wen wartest du? — Ich warte auf ___ Bruder.","meinen","warten auf + Akkusativ، مذكر ← meinen.","warten auf + accusatif, masculin → meinen.","warten auf + accusative, masculine → meinen.","",["meinen","meinem","meiner","mein"]],
["Mit wem sprichst du? — Ich spreche mit ___ Lehrer.","meinem","sprechen mit + Dativ، مذكر ← meinem.","sprechen mit + datif, masculin → meinem.","sprechen mit + dative, masculine → meinem.","",["meinem","meinen","meiner","mein"]],
["Worauf wartest du? — Ich warte auf ___ Bus.","den","warten auf + Akkusativ، مذكر ← den.","warten auf + accusatif, masculin → den.","warten auf + accusative, masculine → den.","",["den","dem","der","des"]],
["Womit fährst du zur Arbeit? — Ich fahre mit ___ Fahrrad.","dem","mit + Dativ، محايد ← dem.","mit + datif, neutre → dem.","mit + dative, neuter → dem.","",["dem","das","den","der"]],
["An wen denkst du? — Ich denke an ___ Mutter.","meine","denken an + Akkusativ، مؤنث ← meine.","denken an + accusatif, féminin → meine.","denken an + accusative, feminine → meine.","",["meine","meiner","meinem","meinen"]],
["Wovon träumst du? — Ich träume von ___ Reise.","einer","träumen von + Dativ، مؤنث ← einer.","träumen von + datif, féminin → einer.","träumen von + dative, feminine → einer.","",["einer","eine","einem","einen"]],
["Worüber ärgerst du dich? — Ich ärgere mich über ___ Lärm.","den","sich ärgern über + Akkusativ، مذكر ← den.","sich ärgern über + accusatif, masculin → den.","sich ärgern über + accusative, masculine → den.","",["den","dem","der","das"]],
["Von wem erzählst du? — Ich erzähle von ___ Oma.","meiner","erzählen von + Dativ، مؤنث ← meiner.","erzählen von + datif, féminin → meiner.","erzählen von + dative, feminine → meiner.","",["meiner","meine","meinem","meinen"]],
["Wofür interessierst du dich? — Ich interessiere mich für ___ Geschichte Deutschlands.","die","sich interessieren für + Akkusativ، die Geschichte مؤنث ← die.","sich interessieren für + accusatif, die Geschichte est féminin → die.","sich interessieren für + accusative, die Geschichte is feminine → die.","",["die","der","dem","den"]],
["Bei wem wohnst du? — Ich wohne bei ___ Eltern.","meinen","bei + Dativ، جمع ← meinen.","bei + datif, pluriel → meinen.","bei + dative, plural → meinen.","",["meinen","meine","meinem","meiner"]],
["Wovor hast du Angst? — Ich habe Angst vor ___ Hund.","dem","Angst haben vor + Dativ، مذكر ← dem.","Angst haben vor + datif, masculin → dem.","Angst haben vor + dative, masculine → dem.","",["dem","den","der","das"]],
["Um wen kümmerst du dich? — Ich kümmere mich um ___ Schwester.","meine","sich kümmern um + Akkusativ، مؤنث ← meine.","sich kümmern um + accusatif, féminin → meine.","sich kümmern um + accusative, feminine → meine.","",["meine","meiner","meinem","meinen"]]]},
{name:{ar:"كتابة السؤال",fr:"Écrire la question",en:"Writing the question"},task:{ar:"اقرأ الجواب ثم اكتب كلمة السؤال (مثل Worauf أو Auf wen)",fr:"Lis la réponse puis écris le mot interrogatif (comme Worauf ou Auf wen)",en:"Read the answer, then type the question word (like Worauf or Auf wen)"},w:1,q:[
["___ wartet er? — Er wartet auf den Bus.","Worauf","شيء + auf ← Worauf.","Chose + auf → Worauf.","Thing + auf → Worauf."],
["___ interessierst du dich? — Ich interessiere mich für Sport.","Wofür","شيء + für ← Wofür.","Chose + für → Wofür.","Thing + für → Wofür."],
["___ ärgerst du dich? — Ich ärgere mich über die Hitze.","Worüber","شيء + über ← Worüber.","Chose + über → Worüber.","Thing + über → Worüber."],
["___ sprichst du? — Ich spreche mit meinem Lehrer.","Mit wem","شخص + mit (Dativ) ← Mit wem.","Personne + mit (datif) → Mit wem.","Person + mit (dative) → Mit wem."],
["___ wartest du? — Ich warte auf dich.","Auf wen","شخص + auf (Akkusativ) ← Auf wen.","Personne + auf (accusatif) → Auf wen.","Person + auf (accusative) → Auf wen."],
["___ freut sich Jana? — Sie freut sich auf die Festivalzeit.","Worauf","شيء + auf ← Worauf.","Chose + auf → Worauf.","Thing + auf → Worauf."],
["___ ärgert sich Jana? — Sie ärgert sich über den Müll.","Worüber","شيء + über ← Worüber.","Chose + über → Worüber.","Thing + über → Worüber."],
["___ denkst du? — Ich denke an meine Familie.","An wen","أشخاص + an (Akkusativ) ← An wen.","Des personnes + an (accusatif) → An wen.","People + an (accusative) → An wen."],
["___ hast du Angst? — Ich habe Angst vor Spinnen.","Wovor","ليس شخصًا (حيوانات) + vor ← Wovor.","Pas une personne (des animaux) + vor → Wovor.","Not a person (animals) + vor → Wovor."],
["___ fragt der Tourist? — Er fragt nach dem Weg.","Wonach","شيء + nach ← Wonach.","Chose + nach → Wonach.","Thing + nach → Wonach."],
["___ kümmerst du dich? — Ich kümmere mich um meine Oma.","Um wen","شخص + um (Akkusativ) ← Um wen.","Personne + um (accusatif) → Um wen.","Person + um (accusative) → Um wen."],
["___ spielst du Fußball? — Mit meinen Freunden.","Mit wem","أشخاص + mit (Dativ) ← Mit wem.","Des personnes + mit (datif) → Mit wem.","People + mit (dative) → Mit wem."]]},
{name:{ar:"darauf أم auf ihn؟",fr:"darauf ou auf ihn ?",en:"darauf or auf ihn?"},task:{ar:"في الجواب: شيء ← da(r) + حرف الجر، شخص ← حرف الجر + ضمير",fr:"Dans la réponse : chose → da(r) + préposition, personne → préposition + pronom",en:"In the answer: thing → da(r) + preposition, person → preposition + pronoun"},word:1,q:[
["Wartest du auf den Bus? — Ja, ich warte ___.","darauf","der Bus شيء ← darauf.","der Bus est une chose → darauf.","der Bus is a thing → darauf.","",["darauf","auf ihn","auf ihm","worauf"]],
["Wartest du auf Tom? — Ja, ich warte ___.","auf ihn","Tom شخص ← auf ihn (Akkusativ).","Tom est une personne → auf ihn (accusatif).","Tom is a person → auf ihn (accusative).","",["auf ihn","darauf","auf ihm","worauf"]],
["Denkst du an die Prüfung? — Ja, ich denke oft ___.","daran","الامتحان شيء ← daran.","L'examen est une chose → daran.","The exam is a thing → daran.","",["daran","an sie","an ihr","woran"]],
["Denkst du an deine Mutter? — Ja, ich denke oft ___.","an sie","الأم شخص ← an sie (Akkusativ).","La mère est une personne → an sie (accusatif).","The mother is a person → an sie (accusative).","",["an sie","daran","an ihr","an ihn"]],
["Sprichst du mit Anna? — Ja, ich spreche ___.","mit ihr","Anna شخص ← mit ihr (Dativ).","Anna est une personne → mit ihr (datif).","Anna is a person → mit ihr (dative).","",["mit ihr","damit","mit sie","mit ihm"]],
["Interessierst du dich für Politik? — Nein, ich interessiere mich nicht ___.","dafür","السياسة شيء ← dafür.","La politique est une chose → dafür.","Politics is a thing → dafür.","",["dafür","für sie","für ihr","wofür"]],
["Ärgerst du dich über den Lärm? — Ja, ich ärgere mich ___.","darüber","الضجيج شيء ← darüber.","Le bruit est une chose → darüber.","The noise is a thing → darüber.","",["darüber","über ihn","über ihm","worüber"]],
["Freust du dich auf die Ferien? — Ja, ich freue mich ___.","darauf","العطلة شيء ← darauf.","Les vacances sont une chose → darauf.","The holidays are a thing → darauf.","",["darauf","auf sie","auf ihr","worauf"]]]},
{name:{ar:"صحيح أم خطأ؟",fr:"Vrai ou faux ?",en:"Right or wrong?"},task:{ar:"هل الجملة صحيحة؟",fr:"Cette phrase est-elle correcte ?",en:"Is this sentence correct?"},o:["R","W"],word:1,tf:1,q:[
["Auf wen wartest du?","R","warten auf + Akkusativ ← wen ✓","warten auf + accusatif → wen ✓","warten auf + accusative → wen ✓"],
["Auf wem wartest du?","W","warten auf + Akkusativ: Auf wen wartest du?","warten auf + accusatif : Auf wen wartest du ?","warten auf + accusative: Auf wen wartest du?"],
["Mit wem sprichst du?","R","mit + Dativ ← wem ✓","mit + datif → wem ✓","mit + dative → wem ✓"],
["Mit wen sprichst du?","W","mit + Dativ: Mit wem sprichst du?","mit + datif : Mit wem sprichst du ?","mit + dative: Mit wem sprichst du?"],
["Worauf wartet er?","R","auf ← wor + auf ✓","auf → wor + auf ✓","auf → wor + auf ✓"],
["Woauf wartet er?","W","auf يبدأ بحرف علّة ← Worauf.","auf commence par une voyelle → Worauf.","auf starts with a vowel → Worauf."],
["Wofür interessierst du dich?","R","für ← wo + für ✓","für → wo + für ✓","für → wo + für ✓"],
["Worfür interessierst du dich?","W","für يبدأ بحرف ساكن ← Wofür.","für commence par une consonne → Wofür.","für starts with a consonant → Wofür."],
["Worüber ärgerst du dich?","R","über ← wor + über ✓","über → wor + über ✓","über → wor + über ✓"],
["An wem denkst du? — An meine Mutter.","W","denken an + Akkusativ: An wen denkst du?","denken an + accusatif : An wen denkst du ?","denken an + accusative: An wen denkst du?"],
["Über wen sprecht ihr? — Über unseren Lehrer.","R","شخص + über (Akkusativ) ← Über wen ✓","Personne + über (accusatif) → Über wen ✓","Person + über (accusative) → Über wen ✓"],
["Wartest du auf Tom? — Ja, ich warte darauf.","W","Tom شخص ← Ja, ich warte auf ihn.","Tom est une personne → Ja, ich warte auf ihn.","Tom is a person → Ja, ich warte auf ihn."],
["Kommt der Bus bald? Ich warte schon lange darauf.","R","der Bus شيء ← darauf ✓","der Bus est une chose → darauf ✓","der Bus is a thing → darauf ✓"],
["Wovon träumst du? — Von einer Reise nach Japan.","R","شيء + von ← Wovon ✓","Chose + von → Wovon ✓","Thing + von → Wovon ✓"]]}
]
});
