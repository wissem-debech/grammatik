/* Lesson: Verben mit Präpositionen — a step-by-step path to memorize each verb's
   preposition and case.
   Step 1: the four groups of prepositions (Akkusativ, Dativ, Wechsel, Genitiv).
   Step 2: the rule — the preposition gives the case, with three exceptions.
   Step 3: learn the verbs in two packs (Akkusativ verbs, Dativ verbs).
   Each question: [sentence, answer, explanation ar, fr, en, hint, options] */
{
const VERBS=[
 ["für","A",[["sich interessieren","Ich interessiere mich für Sport."],["danken","Ich danke dir für die Hilfe."],["sich entschuldigen (Sache)","Ich entschuldige mich für den Fehler."],["sich entscheiden","Sie entscheidet sich für das rote Kleid."]]],
 ["um","A",[["sich kümmern","Ich kümmere mich um den Hund."],["bitten","Er bittet um Hilfe."],["sich bewerben","Sie bewirbt sich um die Stelle."]]],
 ["auf","A",[["warten","Ich warte auf den Bus."],["sich freuen (kommt noch)","Ich freue mich auf die Ferien."],["aufpassen","Pass auf dich auf!"],["Lust haben","Ich habe Lust auf einen Tee."],["antworten","Er antwortet auf die Frage."],["sich vorbereiten","Ich bereite mich auf die Prüfung vor."],["hoffen","Wir hoffen auf gutes Wetter."]]],
 ["über","A",[["sich ärgern","Ich ärgere mich über die Hitze."],["sich freuen (schon da)","Ich freue mich über das Geschenk."],["sprechen","Wir sprechen über den Film."],["nachdenken","Ich denke über die Frage nach."],["sich informieren","Sie informiert sich über den Kurs."],["berichten","Jana berichtet über das Festival."],["sich beschweren","Er beschwert sich über den Lärm."]]],
 ["an","A",[["denken","Ich denke an dich."],["sich erinnern","Ich erinnere mich an den Urlaub."],["glauben","Sie glaubt an ihre Chance."],["sich gewöhnen","Ich gewöhne mich an das Wetter."]]],
 ["mit","D",[["sprechen","Ich spreche mit meinem Lehrer."],["telefonieren","Sie telefoniert mit ihrer Mutter."],["anfangen","Wir fangen mit der Arbeit an."],["aufhören","Er hört mit dem Rauchen auf."],["sich treffen","Ich treffe mich mit Freunden."]]],
 ["von","D",[["träumen","Ich träume von einer Reise."],["erzählen","Er erzählt von seinem Urlaub."],["abhängen","Das hängt vom Wetter ab."],["sich verabschieden","Wir verabschieden uns von den Gästen."]]],
 ["nach","D",[["fragen","Er fragt nach dem Weg."],["suchen","Ich suche nach meinem Schlüssel."]]],
 ["zu","D",[["gratulieren","Ich gratuliere dir zum Geburtstag."],["einladen","Ich lade dich zu meiner Party ein."]]],
 ["bei","D",[["sich bedanken (Person)","Ich bedanke mich bei dir."],["sich entschuldigen (Person)","Ich entschuldige mich bei dir."]]],
 ["aus","D",[["bestehen","Der Saft besteht aus Orangen."]]],
 ["vor","D",[["Angst haben","Das Kind hat Angst vor dem Hund."],["warnen","Ich warne dich vor dem Hund."]]],
 ["an","D",[["teilnehmen","Ich nehme an dem Kurs teil."],["arbeiten","Er arbeitet an einem Projekt."]]]];
const CN={A:{ar:"Akkusativ",fr:"accusatif",en:"accusative"},D:{ar:"Dativ",fr:"datif",en:"dative"}};
const FIXD=["mit","von","nach","zu","bei","aus"],FIXA=["für","um"];
/* the rule behind each case, so every explanation repeats the memory rule */
const why=(p,c)=>FIXD.includes(p)?[`${p} من مجموعة Dativ الثابتة.`,`${p} est toujours suivi du datif.`,`${p} always takes the dative.`]
 :FIXA.includes(p)?[`${p} من مجموعة Akkusativ الثابتة.`,`${p} est toujours suivi de l'accusatif.`,`${p} always takes the accusative.`]
 :p=="vor"?["vor مع الأفعال ← Dativ.","vor avec un verbe → datif.","vor with a verb → dative."]
 :p=="an"&&c=="D"?["استثناء: an هنا Dativ.","Exception : ici, an prend le datif.","Exception: here an takes the dative."]
 :p=="an"?["an مع الأفعال ← غالبًا Akkusativ.","an avec un verbe → le plus souvent accusatif.","an with a verb → usually accusative."]
 :[`${p} مع الأفعال ← Akkusativ.`,`${p} avec un verbe → accusatif.`,`${p} with a verb → accusative.`];
const ex=(v,p,c,a2="",f2="",e2="")=>{const w=why(p,c);return [`${v} + ${p} + ${CN[c].ar} — ${w[0]}${a2?" "+a2:""}`,`${v} + ${p} + ${CN[c].fr} — ${w[1]}${f2?" "+f2:""}`,`${v} + ${p} + ${CN[c].en} — ${w[2]}${e2?" "+e2:""}`]};
const Q=(s,a,v,p,c,opts,hint="")=>[s,a,...ex(v,p,c),hint,opts];
const W=(s,ok,v,p,c)=>[s,"W",...ex(v,p,c,"الصحيح: "+ok,"Correct : "+ok,"Correct: "+ok)];
const F=(s,a)=>[s,a,...(a=="auf"?["sich freuen auf ← شيء قادم (لم يحدث بعد).","sich freuen auf → quelque chose qui va venir.","sich freuen auf → something still to come."]:["sich freuen über ← شيء حدث أو وصل.","sich freuen über → quelque chose qui est déjà arrivé.","sich freuen über → something that has already happened or arrived."])];
/* step 1: groups of prepositions */
const GR={A:"Akkusativ",D:"Dativ",W:"Akk / Dat",G:"Genitiv"};
const gx={A:["من مجموعة Akkusativ: durch · ohne · gegen · für · um · bis.","Groupe de l'accusatif : durch · ohne · gegen · für · um · bis.","Accusative group: durch · ohne · gegen · für · um · bis."],
 D:["من مجموعة Dativ: aus · bei · mit · nach · seit · von · zu.","Groupe du datif : aus · bei · mit · nach · seit · von · zu.","Dative group: aus · bei · mit · nach · seit · von · zu."],
 W:["حرف جر متغيّر: Wo؟ ← Dativ · Wohin؟ ← Akkusativ.","Préposition mixte : Wo ? → datif · Wohin ? → accusatif.","Two-way preposition: Wo? → dative · Wohin? → accusative."],
 G:["من مجموعة Genitiv: während · wegen · trotz · statt.","Groupe du génitif : während · wegen · trotz · statt.","Genitive group: während · wegen · trotz · statt."]};
const P=(p,g)=>[p+" + ___",GR[g],...gx[g]];
const PB=["bis + ___","Akkusativ","bis من مجموعة Akkusativ، ويأتي غالبًا بدون أداة: bis Montag. ومع الأداة: bis zum.","bis est dans le groupe de l'accusatif ; on l'emploie surtout sans article : bis Montag. Avec un article : bis zum.","bis is in the accusative group; it's mostly used without an article: bis Montag. With an article: bis zum."];

(window.LESSONS=window.LESSONS||[]).push({
id:"verbpraep",rev:2,
de:"Verben mit Präpositionen",
title:{ar:"الأفعال مع حروف الجر",fr:"Les verbes à préposition",en:"Verbs with prepositions"},
sub:{ar:"طريق من 3 خطوات للحفظ: 1) مجموعات حروف الجر الأربع · 2) القاعدة: حرف الجر يحدد الحالة · 3) الأفعال في حزمتين، Akkusativ ثم Dativ.",
fr:"Un parcours en 3 étapes pour mémoriser : 1) les quatre groupes de prépositions · 2) la règle : la préposition donne le cas · 3) les verbes en deux paquets, accusatif puis datif.",
en:"A 3-step path to memorize: 1) the four groups of prepositions · 2) the rule: the preposition gives the case · 3) the verbs in two packs, accusative then dative."},
reviewTitle:{ar:"خطوات الحفظ",fr:"Les étapes pour mémoriser",en:"Steps to memorize"},
review(lang,H){
 const T={
 ar:{s1:"الخطوة 1 — احفظ مجموعات حروف الجر الأربع",s2:"الخطوة 2 — القاعدة: حرف الجر يحدد الحالة",s3:"الخطوة 3 — احفظ الأفعال في حزمتين",pa:"الحزمة 1 — أفعال Akkusativ",pd:"الحزمة 2 — أفعال Dativ",
  g:{A:"دائمًا [[Akkusativ]]",D:"دائمًا [[Dativ]]",W:"متغيّرة: [[Wo?]] ← [[Dativ]] · [[Wohin?]] ← [[Akkusativ]]",G:"للمعرفة فقط — لا تأتي مع هذه الأفعال"},
  h:{A:"احفظها بالترتيب: [[durch · ohne · gegen · für · um · bis]]. ملاحظتان: [[bis]] يأتي غالبًا بدون أداة ([[bis Montag]])، ومع الأداة نقول [[bis zum]]. و[[entlang]] يأخذ [[Akkusativ]] عندما يأتي بعد الاسم: [[den Fluss entlang]].",D:"احفظها كجملة واحدة بإيقاع: [[aus – bei – mit – nach – seit – von – zu]]، ومعها [[gegenüber]].",W:"9 حروف للمكان: فوق، تحت، أمام، خلف، بين…",G:"في الكتابة: [[Genitiv]] ([[wegen des Wetters]]). في الكلام يُسمع أحيانًا [[Dativ]] مع [[wegen]] و[[trotz]] ([[wegen dem Wetter]])."},
  r:[["mit · von · nach · zu · bei · aus","دائمًا [[Dativ]]"],["für · um","دائمًا [[Akkusativ]]"],["auf · über","مع الأفعال ← غالبًا [[Akkusativ]]"],["an","مع الأفعال ← [[Akkusativ]]، إلا [[teilnehmen an]] و[[arbeiten an]] ← [[Dativ]]"],["vor","مع الأفعال ← [[Dativ]]"]],
  rr:"إذن: احفظ <b>حرف الجر</b> مع كل فعل، والحالة تأتي من هذا الجدول. أهم الاستثناءات في هذا المستوى: [[teilnehmen an]] و[[arbeiten an]] و[[vor]]، وكلها [[Dativ]]. (في مستوى أعلى ستجد أفعالًا أخرى مع [[an + Dativ]] مثل [[zweifeln an]] و[[leiden an]].)"},
 fr:{s1:"Étape 1 — apprends les quatre groupes de prépositions",s2:"Étape 2 — la règle : la préposition donne le cas",s3:"Étape 3 — apprends les verbes en deux paquets",pa:"Paquet 1 — verbes à l'accusatif",pd:"Paquet 2 — verbes au datif",
  g:{A:"toujours accusatif",D:"toujours datif",W:"mixtes : Wo ? → datif · Wohin ? → accusatif",G:"génitif (à connaître — pas utilisé avec ces verbes)"},
  h:{A:"Apprends-les dans l'ordre : durch · ohne · gegen · für · um · bis. Deux remarques : bis s'emploie surtout sans article (bis Montag) ; avec un article, on dit bis zum. entlang prend l'accusatif quand il est placé après le nom : den Fluss entlang.",D:"Apprends-les comme une phrase rythmée : aus – bei – mit – nach – seit – von – zu (+ gegenüber)",W:"9 prépositions de lieu : dessus, dessous, devant, derrière, entre…",G:"À l'écrit : génitif (wegen des Wetters). À l'oral, on entend parfois le datif avec wegen et trotz (wegen dem Wetter)."},
  r:[["mit · von · nach · zu · bei · aus","toujours datif"],["für · um","toujours accusatif"],["auf · über","avec un verbe → presque toujours accusatif"],["an","avec un verbe → accusatif, sauf teilnehmen an et arbeiten an → datif"],["vor","avec un verbe → datif"]],
  rr:"Donc : apprends <b>la préposition</b> de chaque verbe, et le cas vient de ce tableau. Les exceptions les plus importantes à ce niveau : teilnehmen an, arbeiten an et vor, toutes au datif. (Plus tard, tu verras d'autres verbes avec an + datif, comme zweifeln an et leiden an.)"},
 en:{s1:"Step 1 — learn the four groups of prepositions",s2:"Step 2 — the rule: the preposition gives the case",s3:"Step 3 — learn the verbs in two packs",pa:"Pack 1 — accusative verbs",pd:"Pack 2 — dative verbs",
  g:{A:"always accusative",D:"always dative",W:"two-way: Wo? → dative · Wohin? → accusative",G:"genitive (good to know — not used with these verbs)"},
  h:{A:"Learn them in order: durch · ohne · gegen · für · um · bis. Two notes: bis is mostly used without an article (bis Montag); with an article it becomes bis zum. entlang takes the accusative when it comes after the noun: den Fluss entlang.",D:"Learn them as one rhythmic line: aus – bei – mit – nach – seit – von – zu (+ gegenüber)",W:"9 place prepositions: on, under, in front of, behind, between…",G:"In writing: genitive (wegen des Wetters). In speech you sometimes hear the dative with wegen and trotz (wegen dem Wetter)."},
  r:[["mit · von · nach · zu · bei · aus","always dative"],["für · um","always accusative"],["auf · über","with a verb → almost always accusative"],["an","with a verb → accusative, except teilnehmen an and arbeiten an → dative"],["vor","with a verb → dative"]],
  rr:"So: learn <b>the preposition</b> of each verb, and the case comes from this table. The most important exceptions at this level: teilnehmen an, arbeiten an and vor, all dative. (Later you'll meet other verbs with an + dative, such as zweifeln an and leiden an.)"}}[lang];
 const G=[["A","Akkusativ","durch · für · gegen · ohne · um · bis · entlang","var(--blue)"],["D","Dativ","aus · bei · mit · nach · seit · von · zu · gegenüber","var(--red)"],["W","Wechselpräpositionen","an · auf · hinter · in · neben · über · unter · vor · zwischen","#7a4fd0"],["G","Genitiv","während · wegen · trotz · statt / anstatt · innerhalb · außerhalb · oberhalb · unterhalb","var(--green)"]];
 const mark=(s,p)=>H.esc(s).replace(new RegExp("(^|\\s)("+p+"|vom|zum)(?=\\s)"),'$1<span class="art">$2</span>');
 const card=([p,c,vs])=>`<div class="tb"><h3 style="color:${c=="A"?"var(--blue)":"var(--red)"}">${p} + ${c=="A"?"Akkusativ":"Dativ"}</h3><ul class="exl">${vs.map(v=>`<li><b>${H.esc(v[0])}</b><br>${mark(v[1],p)}</li>`).join("")}</ul></div>`;
 return `<h3 class="rh">${H.esc(T.s1)}</h3><div class="tables">${G.map(([k,n,l,col])=>`<div class="tb"><h3 style="color:${col}">${n}<small>${H.de(H.esc(T.g[k]))}</small></h3><p class="pl">${H.esc(l)}</p><p class="pn">${H.de(H.esc(T.h[k]))}</p></div>`).join("")}</div>
<h3 class="rh">${H.esc(T.s2)}</h3><div class="tb"><table class="kt"><tbody>${T.r.map(r=>`<tr><td class="deu"><b>${H.esc(r[0])}</b></td><td class="tr">${H.de(H.esc(r[1]))}</td></tr>`).join("")}</tbody></table><p class="pn">${H.de(T.rr)}</p></div>
<h3 class="rh">${H.esc(T.s3)}</h3><p class="sub"><b>${H.esc(T.pa)}</b></p><div class="tables">${VERBS.filter(v=>v[1]=="A").map(card).join("")}</div>
<p class="sub" style="margin-top:16px"><b>${H.esc(T.pd)}</b></p><div class="tables">${VERBS.filter(v=>v[1]=="D").map(card).join("")}</div>`;
},
levels:[
{name:{ar:"الخطوة 1: المجموعات",fr:"Étape 1 : les groupes",en:"Step 1: the groups"},task:{ar:"إلى أي مجموعة ينتمي حرف الجر؟",fr:"À quel groupe appartient la préposition ?",en:"Which group does the preposition belong to?"},o:["Akkusativ","Dativ","Akk / Dat","Genitiv"],word:1,q:[
P("durch","A"),P("mit","D"),P("auf","W"),P("für","A"),P("von","D"),P("wegen","G"),P("ohne","A"),P("nach","D"),P("in","W"),P("um","A"),P("bei","D"),P("über","W"),P("gegen","A"),P("zu","D"),P("vor","W"),P("seit","D"),P("trotz","G"),P("aus","D"),P("an","W"),PB]},
{name:{ar:"الخطوة 2: الحالة",fr:"Étape 2 : le cas",en:"Step 2: the case"},task:{ar:"طبّق القاعدة: ما الحالة بعد حرف الجر مع هذا الفعل؟",fr:"Applique la règle : quel cas après la préposition avec ce verbe ?",en:"Apply the rule: which case follows the preposition with this verb?"},o:["Akkusativ","Dativ"],word:1,q:[
Q("sprechen mit + ___","Dativ","sprechen","mit","D"),
Q("sich interessieren für + ___","Akkusativ","sich interessieren","für","A"),
Q("warten auf + ___","Akkusativ","warten","auf","A"),
Q("träumen von + ___","Dativ","träumen","von","D"),
Q("sich kümmern um + ___","Akkusativ","sich kümmern","um","A"),
Q("sich ärgern über + ___","Akkusativ","sich ärgern","über","A"),
Q("fragen nach + ___","Dativ","fragen","nach","D"),
Q("denken an + ___","Akkusativ","denken","an","A"),
Q("Angst haben vor + ___","Dativ","Angst haben","vor","D"),
Q("gratulieren zu + ___","Dativ","gratulieren","zu","D"),
Q("teilnehmen an + ___","Dativ","teilnehmen","an","D"),
Q("sich erinnern an + ___","Akkusativ","sich erinnern","an","A"),
Q("sich bedanken bei + ___","Dativ","sich bedanken (Person)","bei","D"),
Q("antworten auf + ___","Akkusativ","antworten","auf","A")]},
{name:{ar:"الحزمة 1: أفعال Akk",fr:"Paquet 1 : verbes Akk",en:"Pack 1: Akk verbs"},task:{ar:"اختر حرف الجر — كل هذه الأفعال تأخذ Akkusativ",fr:"Choisis la préposition — tous ces verbes prennent l'accusatif",en:"Choose the preposition — all these verbs take the accusative"},o:["auf","über","an","für","um"],word:1,q:[
Q("Ich warte ___ den Bus.","auf","warten","auf","A"),
Q("Ich interessiere mich ___ Musik.","für","sich interessieren","für","A"),
Q("Er kümmert sich ___ seine Oma.","um","sich kümmern","um","A"),
Q("Wir sprechen ___ den Film.","über","sprechen","über","A"),
Q("Ich denke oft ___ dich.","an","denken","an","A"),
Q("Sie ärgert sich ___ das Wetter.","über","sich ärgern","über","A"),
Q("Ich danke dir ___ die Hilfe.","für","danken","für","A"),
Q("Er bittet ___ Hilfe.","um","bitten","um","A"),
Q("Wir hoffen ___ gutes Wetter.","auf","hoffen","auf","A"),
Q("Erinnerst du dich ___ den Urlaub?","an","sich erinnern","an","A"),
Q("Sie entscheidet sich ___ das rote Kleid.","für","sich entscheiden","für","A"),
Q("Der Lehrer antwortet ___ die Frage.","auf","antworten","auf","A"),
Q("Wir informieren uns ___ den Kurs.","über","sich informieren","über","A"),
Q("Ich gewöhne mich langsam ___ das Wetter.","an","sich gewöhnen","an","A")]},
{name:{ar:"الحزمة 2: أفعال Dat",fr:"Paquet 2 : verbes Dat",en:"Pack 2: Dat verbs"},task:{ar:"اختر حرف الجر — كل هذه الأفعال تأخذ Dativ",fr:"Choisis la préposition — tous ces verbes prennent le datif",en:"Choose the preposition — all these verbs take the dative"},o:["mit","von","nach","zu","bei","aus","vor"],word:1,q:[
Q("Ich telefoniere ___ meiner Mutter.","mit","telefonieren","mit","D"),
Q("Sie träumt ___ einer Reise.","von","träumen","von","D"),
Q("Der Tourist fragt ___ dem Weg.","nach","fragen","nach","D"),
Q("Wir gratulieren dir ___ deinem Geburtstag.","zu","gratulieren","zu","D"),
Q("Ich bedanke mich ___ dir.","bei","sich bedanken (Person)","bei","D"),
Q("Der Saft besteht ___ Orangen.","aus","bestehen","aus","D"),
Q("Das Kind hat Angst ___ dem Hund.","vor","Angst haben","vor","D"),
Q("Er hört ___ dem Rauchen auf.","mit","aufhören","mit","D"),
Q("Er erzählt ___ seinem Bruder.","von","erzählen","von","D"),
Q("Ich suche ___ meinem Schlüssel.","nach","suchen","nach","D"),
Q("Ich lade dich ___ meiner Party ein.","zu","einladen","zu","D"),
Q("Ich warne dich ___ dem Hund.","vor","warnen","vor","D"),
Q("Wir verabschieden uns ___ den Gästen.","von","sich verabschieden","von","D"),
Q("Ich treffe mich heute ___ Freunden.","mit","sich treffen","mit","D")]},
{name:{ar:"sich freuen auf / über",fr:"sich freuen auf / über",en:"sich freuen auf / über"},task:{ar:"شيء قادم ← auf · شيء حدث أو وصل ← über",fr:"Ce qui va venir → auf · ce qui est déjà là → über",en:"Something coming → auf · something already here → über"},o:["auf","über"],word:1,q:[
F("Ich freue mich ___ die Ferien nächste Woche.","auf"),
F("Ich freue mich ___ das Geschenk, das ich bekommen habe.","über"),
F("Die Kinder freuen sich schon ___ Weihnachten.","auf"),
F("Er freut sich ___ die gute Note in der Prüfung von gestern.","über"),
F("Wir freuen uns ___ euren Besuch morgen.","auf"),
F("Sie hat sich sehr ___ die Blumen gefreut.","über"),
F("Ich freue mich schon ___ das Wochenende.","auf"),
F("Wir haben uns ___ deinen Brief gefreut, der gestern angekommen ist.","über")]},
{name:{ar:"حرف الجر + الأداة",fr:"Préposition + article",en:"Preposition + article"},task:{ar:"حرف الجر يحدد الحالة، والحالة تحدد الأداة",fr:"La préposition donne le cas, le cas donne l'article",en:"The preposition gives the case, the case gives the article"},word:1,q:[
Q("Ich warte auf ___ Bus.","den","warten","auf","A",["den","dem","der","des"]),
Q("Er spricht mit ___ Chef.","dem","sprechen","mit","D",["dem","den","der","das"]),
Q("Sie denkt an ___ Urlaub.","den","denken","an","A",["den","dem","der","das"]),
Q("Wir nehmen an ___ Konferenz teil.","der","teilnehmen","an","D",["der","die","den","dem"]),
Q("Ich ärgere mich über ___ Wetter.","das","sich ärgern","über","A",["das","dem","der","den"]),
Q("Er träumt von ___ Haus am Meer.","einem","träumen","von","D",["einem","ein","einen","einer"]),
Q("Ich interessiere mich für ___ Geschichte Deutschlands.","die","sich interessieren","für","A",["die","der","den","dem"]),
Q("Das Kind hat Angst vor ___ Gewitter.","dem","Angst haben","vor","D",["dem","das","den","der"]),
Q("Sie kümmert sich um ___ Kinder.","die","sich kümmern","um","A",["die","den","der","dem"]),
Q("Er fragt nach ___ Preis.","dem","fragen","nach","D",["dem","den","der","das"]),
Q("Ich erinnere mich an ___ Lehrerin.","meine","sich erinnern","an","A",["meine","meiner","meinen","meinem"]),
Q("Ich bedanke mich bei ___ Nachbarin.","der","sich bedanken (Person)","bei","D",["der","die","den","dem"])]},
{name:{ar:"كتابة حرف الجر",fr:"Écrire la préposition",en:"Writing the preposition"},task:{ar:"اكتب حرف الجر من الذاكرة (الفعل في التلميح)",fr:"Écris la préposition de mémoire (le verbe est dans l'indice)",en:"Type the preposition from memory (the verb is in the hint)"},w:1,q:[
Q("Ich interessiere mich ___ Sport.","für","sich interessieren","für","A",undefined,"sich interessieren"),
Q("Er wartet ___ den Bus.","auf","warten","auf","A",undefined,"warten"),
Q("Ich ärgere mich ___ die Hitze.","über","sich ärgern","über","A",undefined,"sich ärgern"),
Q("Wir sprechen ___ dem Lehrer über die Prüfung.","mit","sprechen","mit","D",undefined,"sprechen"),
Q("Sie träumt ___ einem Auto.","von","träumen","von","D",undefined,"träumen"),
Q("Ich denke oft ___ dich.","an","denken","an","A",undefined,"denken"),
Q("Kannst du dich ___ die Katze kümmern?","um","sich kümmern","um","A",undefined,"sich kümmern"),
Q("Er fragt ___ der Uhrzeit.","nach","fragen","nach","D",undefined,"fragen"),
Q("Ich habe Angst ___ Spinnen.","vor","Angst haben","vor","D",undefined,"Angst haben"),
Q("Wir gratulieren dir ___ deinem neuen Job.","zu","gratulieren","zu","D",undefined,"gratulieren"),
Q("Pass gut ___ dich auf!","auf","aufpassen","auf","A",undefined,"aufpassen"),
Q("Ich bedanke mich ___ meiner Lehrerin.","bei","sich bedanken (Person)","bei","D",undefined,"sich bedanken"),
Q("Er nimmt ___ einem Deutschkurs teil.","an","teilnehmen","an","D",undefined,"teilnehmen"),
Q("Der Lehrer antwortet ___ die Fragen der Schüler.","auf","antworten","auf","A",undefined,"antworten")]},
{name:{ar:"مختلط",fr:"Mélange",en:"Mixed"},task:{ar:"اختر حرف الجر والأداة معًا",fr:"Choisis la préposition et l'article ensemble",en:"Choose the preposition and the article together"},word:1,q:[
Q("Ich warte ___ Freundin.","auf meine","warten","auf","A",["auf meine","auf meiner","an meine","für meiner"]),
Q("Er telefoniert ___ Mutter.","mit seiner","telefonieren","mit","D",["mit seiner","mit seine","über seine","an seiner"]),
Q("Sie interessiert sich ___ Film.","für den","sich interessieren","für","A",["für den","für dem","über den","an dem"]),
Q("Wir nehmen ___ Kurs teil.","an einem","teilnehmen","an","D",["an einem","an einen","auf einen","mit einen"]),
Q("Ich denke oft ___ Urlaub.","an den","denken","an","A",["an den","an dem","auf den","über dem"]),
Q("Er ärgert sich ___ Hitze.","über die","sich ärgern","über","A",["über die","über der","auf der","mit die"]),
Q("Sie träumt ___ Haus.","von einem","träumen","von","D",["von einem","von ein","über einem","nach einen"]),
Q("Wir kümmern uns ___ Oma.","um unsere","sich kümmern","um","A",["um unsere","um unserer","für unserer","mit unsere"]),
Q("Das Kind hat Angst ___ Dunkelheit.","vor der","Angst haben","vor","D",["vor der","vor die","über die","auf der"]),
Q("Ich erinnere mich gern ___ Kindheit.","an meine","sich erinnern","an","A",["an meine","an meiner","über meiner","von meine"]),
Q("Er erzählt ___ Reise.","von seiner","erzählen","von","D",["von seiner","von seine","über seiner","an seine"]),
Q("Ich entschuldige mich ___ Fehler.","für den","sich entschuldigen (Sache)","für","A",["für den","für dem","bei dem","über dem"])]},
{name:{ar:"صحيح أم خطأ؟",fr:"Vrai ou faux ?",en:"Right or wrong?"},task:{ar:"هل الجملة صحيحة؟",fr:"Cette phrase est-elle correcte ?",en:"Is this sentence correct?"},o:["R","W"],word:1,tf:1,q:[
Q("Ich warte auf den Bus.","R","warten","auf","A"),
W("Ich warte für den Bus.","Ich warte auf den Bus.","warten","auf","A"),
Q("Ich interessiere mich für Sport.","R","sich interessieren","für","A"),
W("Ich interessiere mich an Sport.","Ich interessiere mich für Sport.","sich interessieren","für","A"),
Q("Er spricht mit seinem Lehrer.","R","sprechen","mit","D"),
W("Er spricht mit seinen Lehrer.","Er spricht mit seinem Lehrer.","sprechen","mit","D"),
Q("Ich denke an dich.","R","denken","an","A"),
Q("Sie hat Angst vor dem Hund.","R","Angst haben","vor","D"),
W("Sie hat Angst vor den Hund.","Sie hat Angst vor dem Hund.","Angst haben","vor","D"),
Q("Wir nehmen an dem Kurs teil.","R","teilnehmen","an","D"),
Q("Ich freue mich auf die Ferien im nächsten Monat.","R","sich freuen","auf","A"),
W("Er kümmert sich für seine Mutter.","Er kümmert sich um seine Mutter.","sich kümmern","um","A"),
Q("Ich träume von einer Reise.","R","träumen","von","D"),
W("Ich ärgere mich über dem Lärm.","Ich ärgere mich über den Lärm.","sich ärgern","über","A")]}
]
});
}
