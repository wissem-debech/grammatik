/* Lesson: Genitiv — der Tipp des Monats, das Haus der Nachbarin
   Each question: [sentence, answer, explanation ar, fr, en, hint, options, translation] */
{
const T3=(ar,fr,en)=>[ar,fr,en];
const S=(s,a,ex,hint="",opts)=>[s,a,...ex,hint,opts];
const AR=x=>x.replace(/→/g,"←");
/* explanations by gender (x like "der Monat → des Monats") */
const G={
m:(x)=>T3(`مذكّر: der ← des، والاسم يأخذ -s أو -es: ${AR(x)}.`,`Masculin : der → des, et le nom prend -s ou -es : ${x}.`,`Masculine: der → des, and the noun takes -s or -es: ${x}.`),
n:(x)=>T3(`محايد: das ← des، والاسم يأخذ -s أو -es: ${AR(x)}.`,`Neutre : das → des, et le nom prend -s ou -es : ${x}.`,`Neuter: das → des, and the noun takes -s or -es: ${x}.`),
f:(x)=>T3(`مؤنث: die ← der، والاسم بدون نهاية: ${AR(x)}.`,`Féminin : die → der, et le nom ne prend pas de terminaison : ${x}.`,`Feminine: die → der, and the noun takes no ending: ${x}.`),
p:(x)=>T3(`جمع: die ← der، والاسم بدون نهاية: ${AR(x)}.`,`Pluriel : die → der, et le nom ne prend pas de terminaison : ${x}.`,`Plural: die → der, and the noun takes no ending: ${x}.`),
nd:(x)=>T3(`مذكّر من مجموعة n-Deklination: der ← des، والاسم يأخذ -n (وليس -s): ${AR(x)}.`,`Masculin de la n-Deklination : der → des, et le nom prend -n (pas -s) : ${x}.`,`Masculine n-noun (n-Deklination): der → des, and the noun takes -n (not -s): ${x}.`),
es:(x)=>T3(`الاسم ينتهي بـ -s أو -ß أو -x أو -z ← لا بدّ من -es: ${AR(x)}.`,`Le nom finit par -s, -ß, -x ou -z → -es obligatoire : ${x}.`,`The noun ends in -s, -ß, -x or -z → -es is required: ${x}.`),
name:(x)=>T3(`مع الأسماء: نضيف -s مباشرة بدون أداة وبدون فاصلة علوية: ${AR(x)}.`,`Avec les prénoms : on ajoute -s directement, sans article ni apostrophe : ${x}.`,`With names: add -s directly, with no article and no apostrophe: ${x}.`),
land:(x)=>T3(`أسماء البلدان بدون أداة تأخذ -s: ${AR(x)}.`,`Les noms de pays sans article prennent -s : ${x}.`,`Country names without an article take -s: ${x}.`)};
/* possessive / ein-words */
const PW={
m:(x)=>T3(`مذكّر أو محايد ← -es: ${AR(x)}.`,`Masculin ou neutre → -es : ${x}.`,`Masculine or neuter → -es: ${x}.`),
f:(x)=>T3(`مؤنث ← -er: ${AR(x)}.`,`Féminin → -er : ${x}.`,`Feminine → -er: ${x}.`),
p:(x)=>T3(`جمع ← -er: ${AR(x)}.`,`Pluriel → -er : ${x}.`,`Plural → -er: ${x}.`)};

(window.LESSONS=window.LESSONS||[]).push({
id:"genitiv",
de:"Genitiv",
title:{ar:"حالة الإضافة — Genitiv",fr:"Le génitif",en:"The genitive"},
sub:{ar:"der Tipp des Monats · das Haus der Nachbarin — كيف نعبّر عن «لِمَن» و«مِن» بالـ Genitiv: الأدوات، ونهاية الاسم، والأسماء. من الأسهل إلى الأصعب، مع تصحيح وشرح فوري.",
fr:"der Tipp des Monats · das Haus der Nachbarin — exprimer « de » avec le génitif : les articles, la terminaison du nom et les prénoms. Du plus facile au plus difficile, avec correction et explication immédiates.",
en:"der Tipp des Monats · das Haus der Nachbarin — saying “of” with the genitive: articles, the noun ending and names. From easiest to hardest, with instant corrections and explanations."},
reviewTitle:{ar:"القواعد خطوة خطوة",fr:"Les règles étape par étape",en:"The rules step by step"},
review(lang,H){
 const D=lang==="ar"?' dir="rtl" style="direction:rtl;font-family:Cairo,sans-serif"':"";
 const RL=lang==="ar"?' dir="rtl" style="direction:rtl;text-align:right;font-family:Cairo,sans-serif;font-size:15px"':"";
 const mk=s=>H.esc(s).replace(/\[\[(.+?)\]\]/g,'<span class="art">$1</span>').replace(/\{\{(.+?)\}\}/g,'<span class="e">$1</span>');
 const X={
 ar:{f:"الفكرة",idea:["Genitiv يجيب عن السؤال [[Wessen?]] أي: لِمَن هذا الشيء؟","في الكلام نقول غالبًا [[von + Dativ]]، وفي الكتابة نستعمل Genitiv:"],
  art:"الأدوات في Genitiv",end:"نهاية الاسم",
  e:["المذكّر والمحايد: الاسم يأخذ [[-s]] أو [[-es]]:<br>[[des Monats · des Autors · des Treffens]]","[[-es]] إجباري إذا انتهى الاسم بـ [[-s, -ß, -x, -z, -tz]]:<br>[[des Hauses · des Fußes · des Satzes]]","كثير من الأسماء ذات المقطع الواحد تأخذ غالبًا [[-es]]:<br>[[des Kindes · des Mannes]]","المؤنث والجمع: بدون نهاية:<br>[[der Kollegin · der Gruppen · der Kinder]]","استثناء (n-Deklination) ← [[-n]] بدل [[-s]]:<br>[[des Nachbarn · des Kollegen · des Herrn]]"],
  nm:"الأسماء والبلدان",
  nmx:["نضيف [[-s]] مباشرة، بدون أداة وبدون فاصلة علوية. وإذا انتهى الاسم بـ [[-s, -ß, -x, -z]] نضع فاصلة علوية فقط: [[Klaus' Auto]]","اسم الشخص يأتي <b>قبل</b> الشيء، واسم البلد يأتي <b>بعده</b>:"]},
 fr:{f:"L'idée",idea:["Le génitif répond à la question « à qui ? / de qui ? » (Wessen ?).","À l'oral, on dit souvent von + datif ; à l'écrit, on utilise le génitif :"],
  art:"Les articles au génitif",end:"La terminaison du nom",
  e:["Masculin et neutre : le nom prend <b>-s</b> ou <b>-es</b> :<br>des Monats · des Autors · des Treffens","<b>-es</b> est obligatoire si le nom finit par -s, -ß, -x, -z, -tz :<br>des Hauses · des Fußes · des Satzes","Beaucoup de noms d'une syllabe prennent souvent <b>-es</b> :<br>des Kindes · des Mannes","Féminin et pluriel : pas de terminaison :<br>der Kollegin · der Gruppen · der Kinder","Exception (n-Deklination) → <b>-n</b> au lieu de -s :<br>des Nachbarn · des Kollegen · des Herrn"],
  nm:"Les prénoms et les pays",nmx:["On ajoute <b>-s</b> directement, sans article ni apostrophe. Si le prénom finit par -s, -ß, -x, -z, on met seulement une apostrophe : Klaus' Auto","Le prénom vient <b>avant</b> la chose, le nom de pays <b>après</b> :"]},
 en:{f:"The idea",idea:["The genitive answers “whose? / of whom?” (Wessen?).","In speech people often say von + dative; in writing the genitive is used:"],
  art:"Articles in the genitive",end:"The noun ending",
  e:["Masculine and neuter: the noun takes <b>-s</b> or <b>-es</b>:<br>des Monats · des Autors · des Treffens","<b>-es</b> is required if the noun ends in -s, -ß, -x, -z, -tz:<br>des Hauses · des Fußes · des Satzes","Many one-syllable nouns usually take <b>-es</b>:<br>des Kindes · des Mannes","Feminine and plural: no ending:<br>der Kollegin · der Gruppen · der Kinder","Exception (n-Deklination) → <b>-n</b> instead of -s:<br>des Nachbarn · des Kollegen · des Herrn"],
  nm:"Names and countries",nmx:["Add <b>-s</b> directly, with no article and no apostrophe. If the name ends in -s, -ß, -x, -z, add only an apostrophe: Klaus' Auto","A person's name comes <b>before</b> the thing; a country name comes <b>after</b> it:"]}}[lang];
 const de=s=>lang==="ar"?H.de(s):s;
 const VG=[["der Tipp von dem Monat","der Tipp [[des]] {{Monats}}"],["das Haus von der Nachbarin","das Haus [[der]] {{Nachbarin}}"],["am Ende von dem Treffen","am Ende [[des]] {{Treffens}}"],["die Themen von den Gruppen","die Themen [[der]] {{Gruppen}}"]];
 const AT=[["der","des","eines","meines"],["das","des","eines","meines"],["die","der","einer","meiner"],["die (Pl.)","der","—","meiner"]];
 const NM=[["das Auto von Peter","Peters Auto"],["die Tasche von Anna","Annas Tasche"],["die Hauptstadt von Deutschland","die Hauptstadt Deutschlands"]];
 const tips={
 ar:["<b>من دفترك:</b><br>[[Tipp von dem Monat → Tipp des Monats]]<br>[[das Haus von der Nachbarin → das Haus der Nachbarin]]",
 "<b>انتبه للإملاء:</b> [[der Tipp]] بحرفَي [[pp]]، والجمع [[die Tipps]].",
 "<b>من كتابك (Lerntipp):</b> مع [[des]] يأخذ الاسم [[-s]]:<br>[[des Monats, des Artikels, des Autors]]",
 "<b>Genitiv يأتي بعد الاسم،</b> مثل الإضافة في العربية: «شريك الزميلة» =<br>[[der Partner der Kollegin]]",
 "<b>للأرقام والأجزاء:</b><br>[[53 % der Menschen]]<br>[[ein Drittel der Männer]]<br>[[die Hälfte des Kuchens]]",
 "<b>للمستوى القادم:</b> بعض حروف الجر تأخذ Genitiv:<br>[[wegen des Wetters]]<br>[[trotz des Regens]]<br>[[während des Kurses]]"],
 fr:["<b>D'après ton cahier :</b> [[Tipp von dem Monat]] → [[Tipp des Monats]] · [[Das Haus von der Nachbarin]] → [[Das Haus der Nachbarin]]",
 "<b>Attention à l'orthographe :</b> [[der Tipp]] s'écrit avec deux [[p]], pluriel [[die Tipps]].",
 "<b>D'après ton livre (Lerntipp) :</b> avec [[des]] → nom + [[s]] : [[des Monats, des Artikels, des Autors]].",
 "<b>Le génitif vient après le nom :</b> [[der Partner der Kollegin]] = le compagnon de la collègue.",
 "<b>Pour les chiffres et les parties :</b> [[53 % der Menschen · ein Drittel der Männer · die Hälfte des Kuchens]].",
 "<b>Pour plus tard :</b> certaines prépositions demandent le génitif : [[wegen des Wetters · trotz des Regens · während des Kurses]]."],
 en:["<b>From your notebook:</b> [[Tipp von dem Monat]] → [[Tipp des Monats]] · [[Das Haus von der Nachbarin]] → [[Das Haus der Nachbarin]]",
 "<b>Watch the spelling:</b> [[der Tipp]] has a double [[p]], plural [[die Tipps]].",
 "<b>From your book (Lerntipp):</b> with [[des]] → noun + [[s]]: [[des Monats, des Artikels, des Autors]].",
 "<b>The genitive comes after the noun:</b> [[der Partner der Kollegin]] = the colleague's partner.",
 "<b>For numbers and parts:</b> [[53 % der Menschen · ein Drittel der Männer · die Hälfte des Kuchens]].",
 "<b>Coming later:</b> some prepositions take the genitive: [[wegen des Wetters · trotz des Regens · während des Kurses]]."]}[lang];
 return `<div class="tables">
<div class="tb"><h3${D}>${H.esc(X.f)}<small><bdi dir="ltr">Wessen?</bdi></small></h3>
<ul class="exl"${RL}>${X.idea.map(s=>`<li>${de(s)}</li>`).join("")}</ul>
<ul class="exl">${VG.map(r=>`<li><small style="color:var(--soft)">${H.esc(r[0])}</small><br>→ ${mk(r[1])}</li>`).join("")}</ul></div>
<div class="tb"><h3${D}>${H.esc(X.art)}</h3><table class="tight"><thead><tr><th>Nom.</th><th>Gen.</th><th>ein</th><th>mein</th></tr></thead><tbody>${AT.map(r=>`<tr><td class="g">${H.esc(r[0])}</td><td><span class="e">${H.esc(r[1])}</span></td><td><span class="e">${H.esc(r[2])}</span></td><td><span class="e">${H.esc(r[3])}</span></td></tr>`).join("")}</tbody></table></div>
<div class="tb"><h3${D}>${H.esc(X.end)}</h3><ol class="steps"${lang==="ar"?' dir="rtl"':""}>${X.e.map(s=>`<li>${de(s)}</li>`).join("")}</ol></div>
<div class="tb"><h3${D}>${H.esc(X.nm)}</h3><ul class="exl"${RL}><li>${de(X.nmx[0])}</li><li>${de(X.nmx[1])}</li></ul><ul class="exl">${NM.map(r=>`<li><small style="color:var(--soft)">${H.esc(r[0])}</small><br>→ <span class="e">${H.esc(r[1])}</span></li>`).join("")}</ul></div>
</div>
<ul class="tips">${tips.map(s=>`<li>${H.de(s)}</li>`).join("")}</ul>`;
},
levels:[
{name:{ar:"des أم der؟",fr:"des ou der ?",en:"des or der?"},task:{ar:"مذكّر ومحايد ← des · مؤنث وجمع ← der",fr:"Masculin et neutre → des · féminin et pluriel → der",en:"Masculine and neuter → des · feminine and plural → der"},o:["des","der"],word:1,q:[
S("Der Tipp ___ Monats ist super.","des",G.m("der Monat → des Monats")),
S("Der Partner ___ Kollegin hat mir Tipps gegeben.","der",G.f("die Kollegin → der Kollegin")),
S("Am Ende ___ Treffens tauschen wir die Nummern aus.","des",G.n("das Treffen → des Treffens")),
S("Die Themen ___ Gruppen sind sehr vielfältig.","der",G.p("die Gruppen → der Gruppen")),
S("53 % ___ Menschen sind in einem Verein aktiv.","der",G.p("die Menschen → der Menschen")),
S("Ein Drittel ___ Männer spielt Fußball.","der",G.p("die Männer → der Männer")),
S("Die Tipps ___ Autors helfen mir.","des",G.m("der Autor → des Autors")),
S("Das ist das Haus ___ Nachbarin.","der",G.f("die Nachbarin → der Nachbarin")),
S("Der Hund ___ Lehrers ist süß.","des",G.m("der Lehrer → des Lehrers")),
S("Die Farbe ___ Fahrrads gefällt mir.","des",G.n("das Fahrrad → des Fahrrads")),
S("Wie ist der Name ___ Straße?","der",G.f("die Straße → der Straße")),
S("Das Zimmer ___ Kinder ist sehr groß.","der",G.p("die Kinder → der Kinder")),
S("Die Tür ___ Hauses ist offen.","des",G.es("das Haus → des Hauses")),
S("Der Anfang ___ Films war langweilig.","des",G.m("der Film → des Films"))]},
{name:{ar:"نهاية الاسم",fr:"La terminaison du nom",en:"The noun ending"},task:{ar:"اختر الشكل الصحيح للاسم (الاسم في التلميح)",fr:"Choisis la bonne forme du nom (le nom est dans l'indice)",en:"Choose the correct form of the noun (the noun is in the hint)"},word:1,q:[
S("Der Tipp des ___ ist super.","Monats",G.m("der Monat → des Monats"),"der Monat",["Monats","Monat","Monaten","Monate"]),
S("Die Tipps des ___ finde ich interessant.","Autors",G.m("der Autor → des Autors"),"der Autor",["Autors","Autor","Autoren","Autores"]),
S("Am Ende des ___ sind alle müde.","Treffens",G.n("das Treffen → des Treffens"),"das Treffen",["Treffens","Treffen","Treffes","Treffenes"]),
S("Die Farbe des ___ ist weiß.","Hauses",G.es("das Haus → des Hauses"),"das Haus",["Hauses","Hauss","Haus","Häuser"]),
S("Der Partner der ___ ist sehr nett.","Kollegin",G.f("die Kollegin → der Kollegin"),"die Kollegin",["Kollegin","Kollegins","Kollegines","Kollegine"]),
S("Das Auto des ___ ist neu.","Lehrers",G.m("der Lehrer → des Lehrers"),"der Lehrer",["Lehrers","Lehrer","Lehrern","Lehreres"]),
S("Der Titel des ___ ist lustig.","Artikels",G.m("der Artikel → des Artikels"),"der Artikel",["Artikels","Artikel","Artikeln","Artikeles"]),
S("Der Name der ___ ist schön.","Stadt",G.f("die Stadt → der Stadt"),"die Stadt",["Stadt","Stadts","Stadtes","Städten"]),
S("Das Zimmer des ___ ist klein.","Kindes",G.n("das Kind → des Kindes"),"das Kind",["Kindes","Kind","Kinden","Kinder"]),
S("Der Hund des ___ bellt immer.","Nachbarn",G.nd("der Nachbar → des Nachbarn"),"der Nachbar",["Nachbarn","Nachbar","Nachbares","Nachbaren"]),
S("Die Themen der ___ sind spannend.","Gruppen",G.p("die Gruppen → der Gruppen"),"die Gruppen (Pl.)",["Gruppen","Gruppens","Gruppenes","Gruppes"]),
S("Der Preis des ___ ist hoch.","Computers",G.m("der Computer → des Computers"),"der Computer",["Computers","Computer","Computern","Computeres"])]},
{name:{ar:"ein · mein في Genitiv",fr:"ein · mein au génitif",en:"ein · mein in the genitive"},task:{ar:"مذكّر ومحايد ← -es · مؤنث وجمع ← -er (الكلمة في التلميح)",fr:"Masculin et neutre → -es · féminin et pluriel → -er (le mot est dans l'indice)",en:"Masculine and neuter → -es · feminine and plural → -er (the word is in the hint)"},word:1,q:[
S("Das ist das Auto ___ Freundes.","meines",PW.m("mein Freund → meines Freundes"),"mein Freund",["meines","meiner","meinem","meinen"]),
S("Die Farbe ___ Tasche gefällt mir.","deiner",PW.f("deine Tasche → deiner Tasche"),"deine Tasche",["deiner","deines","deinem","deine"]),
S("Das ist die Wohnung ___ Eltern.","meiner",PW.p("meine Eltern → meiner Eltern"),"meine Eltern",["meiner","meines","meinen","meine"]),
S("Der Name ___ Hundes ist Bello.","unseres",PW.m("unser Hund → unseres Hundes"),"unser Hund",["unseres","unserer","unserem","unser"]),
S("Das ist das Fahrrad ___ Kindes.","eines",PW.m("ein Kind → eines Kindes"),"ein Kind",["eines","einer","einem","ein"]),
S("Er ist der Sohn ___ Lehrerin.","einer",PW.f("eine Lehrerin → einer Lehrerin"),"eine Lehrerin",["einer","eines","einem","eine"]),
S("Die Hälfte ___ Kuchens ist schon weg.","des",G.m("der Kuchen → des Kuchens"),"der Kuchen",["des","der","dem","den"]),
S("Das ist das Büro ___ Chefs.","ihres",PW.m("ihr Chef → ihres Chefs"),"ihr Chef",["ihres","ihrer","ihrem","ihren"]),
S("Die Freunde ___ Bruders kommen auch.","seines",PW.m("sein Bruder → seines Bruders"),"sein Bruder",["seines","seiner","seinem","seinen"]),
S("Der Partner ___ Kollegin hat mir geholfen.","meiner",PW.f("meine Kollegin → meiner Kollegin"),"meine Kollegin",["meiner","meines","meinem","meine"])]},
{name:{ar:"von + Dativ ← Genitiv",fr:"von + datif → génitif",en:"von + dative → genitive"},task:{ar:"حوّل von + Dativ إلى Genitiv — اختر الصحيح",fr:"Transforme von + datif en génitif — choisis la bonne forme",en:"Turn von + dative into the genitive — choose the correct form"},word:1,q:[
S("das Haus von der Nachbarin → ___","das Haus der Nachbarin",G.f("die Nachbarin → der Nachbarin"),"",["das Haus der Nachbarin","das Haus des Nachbarin","das Haus der Nachbarins","das Haus die Nachbarin"]),
S("der Tipp von dem Monat → ___","der Tipp des Monats",G.m("der Monat → des Monats"),"",["der Tipp des Monats","der Tipp der Monats","der Tipp des Monat","der Tipp dem Monats"]),
S("das Ende von dem Film → ___","das Ende des Films",G.m("der Film → des Films"),"",["das Ende des Films","das Ende des Film","das Ende der Films","das Ende dem Film"]),
S("die Tasche von meiner Mutter → ___","die Tasche meiner Mutter",PW.f("meine Mutter → meiner Mutter"),"",["die Tasche meiner Mutter","die Tasche meines Mutter","die Tasche meine Mutter","die Tasche meiner Mutters"]),
S("das Zimmer von den Kindern → ___","das Zimmer der Kinder",G.p("die Kinder → der Kinder"),"",["das Zimmer der Kinder","das Zimmer der Kindern","das Zimmer des Kinder","das Zimmer den Kindern"]),
S("die Hauptstadt von Deutschland → ___","die Hauptstadt Deutschlands",G.land("Deutschland → Deutschlands"),"",["die Hauptstadt Deutschlands","die Hauptstadt des Deutschland","die Hauptstadt Deutschland","die Hauptstadt der Deutschlands"]),
S("das Auto von meinem Vater → ___","das Auto meines Vaters",PW.m("mein Vater → meines Vaters"),"",["das Auto meines Vaters","das Auto meines Vater","das Auto meinem Vaters","das Auto meiner Vaters"]),
S("die Farbe von dem Haus → ___","die Farbe des Hauses",G.es("das Haus → des Hauses"),"",["die Farbe des Hauses","die Farbe des Hauss","die Farbe des Haus","die Farbe der Hauses"]),
S("das Fahrrad von Peter → ___","Peters Fahrrad",G.name("Peter → Peters Fahrrad"),"",["Peters Fahrrad","Peter Fahrrad","Peteres Fahrrad","Petern Fahrrad"]),
S("der Hund von dem Nachbarn → ___","der Hund des Nachbarn",G.nd("der Nachbar → des Nachbarn"),"",["der Hund des Nachbarn","der Hund des Nachbar","der Hund dem Nachbarn","der Hund des Nachbares"])]},
{name:{ar:"من كتابك: عناوين كتب",fr:"D'après ton livre : titres de livres",en:"From your book: book titles"},task:{ar:"أكمل العنوان بـ Genitiv (الكلمة في التلميح)",fr:"Complète le titre au génitif (le mot est dans l'indice)",en:"Complete the title in the genitive (the word is in the hint)"},word:1,q:[
S("Im Namen ___","des Vaters",G.m("der Vater → des Vaters"),"der Vater",["des Vaters","der Vaters","des Vater","dem Vater"]),
S("Die Geschichte ___","des Wassers",G.n("das Wasser → des Wassers"),"das Wasser",["des Wassers","des Wasser","der Wassers","dem Wasser"]),
S("Die Zukunft ___","der Arbeit",G.f("die Arbeit → der Arbeit"),"die Arbeit",["der Arbeit","des Arbeits","der Arbeits","die Arbeit"]),
S("Der Sommer ___","der Frauen",G.p("die Frauen → der Frauen"),"die Frauen (Pl.)",["der Frauen","den Frauen","der Frauens","des Frauen"]),
S("Auf der anderen Seite ___","des Sees",G.m("der See → des Sees"),"der See",["des Sees","des See","der Sees","dem See"]),
S("Die Mutter ___","des Erfolgs",G.m("der Erfolg → des Erfolgs"),"der Erfolg",["des Erfolgs","des Erfolg","der Erfolgs","dem Erfolg"]),
S("Die Freunde ___","des Autos",G.n("das Auto → des Autos"),"das Auto",["des Autos","des Auto","dem Auto","des Autoes"]),
S("Der Preis ___","des Lebens",G.n("das Leben → des Lebens"),"das Leben",["des Lebens","des Leben","der Lebens","dem Leben"]),
S("Südlich vom Ende ___","der Welt",G.f("die Welt → der Welt"),"die Welt",["der Welt","des Welts","der Welts","die Welt"]),
S("Das Haus ___","der Malerin",G.f("die Malerin → der Malerin"),"die Malerin",["der Malerin","des Malerin","der Malerins","die Malerin"]),
S("Im Tal ___","der Lügen",G.p("die Lügen → der Lügen"),"die Lügen (Pl.)",["der Lügen","den Lügen","des Lügen","der Lügens"]),
S("Das Haus ___","der Forscher",G.p("die Forscher → der Forscher"),"die Forscher (Pl.)",["der Forscher","den Forschern","des Forscher","der Forschern"]),
S("Die Geschichte ___ von Maja Lunde war ein großer Erfolg.","der Bienen",G.p("die Bienen → der Bienen"),"die Bienen (Pl.)",["der Bienen","den Bienen","des Bienen","der Bienens"]),
S("Es wurde Buch ___ 2017.","des Jahres",G.n("das Jahr → des Jahres"),"das Jahr",["des Jahres","des Jahr","der Jahres","dem Jahr"]),
S("Die vielen Fotos ___ machen die Natur erlebbar.","des Berichts",G.m("der Bericht → des Berichts"),"der Bericht",["des Berichts","des Bericht","der Berichts","dem Bericht"]),
S("Die Schönheit ___ ist im Buch gut beschrieben.","der Natur",G.f("die Natur → der Natur"),"die Natur",["der Natur","des Naturs","der Naturs","die Natur"])]},
{name:{ar:"كتابة",fr:"Écriture",en:"Writing"},task:{ar:"اكتب الكلمة الناقصة في Genitiv (التلميح تحت الجملة)",fr:"Écris le mot qui manque au génitif (indice sous la phrase)",en:"Type the missing word in the genitive (hint under the sentence)"},w:1,q:[
S("der Tipp ___ Monats","des",G.m("der Monat → des Monats"),"der Monat"),
S("am Ende ___ Treffens","des",G.n("das Treffen → des Treffens"),"das Treffen"),
S("die Themen ___ Gruppen","der",G.p("die Gruppen → der Gruppen"),"die Gruppen"),
S("der Partner ___ Kollegin","der",G.f("die Kollegin → der Kollegin"),"die Kollegin"),
S("53 % ___ Menschen","der",G.p("die Menschen → der Menschen"),"die Menschen"),
S("ein Drittel ___ Männer","der",G.p("die Männer → der Männer"),"die Männer"),
S("Die Farbe des ___ gefällt mir.","Autos",G.n("das Auto → des Autos"),"das Auto"),
S("Das Ende des ___ war spannend.","Films|Filmes",G.m("der Film → des Films (oder: des Filmes)"),"der Film"),
S("Das ist das Auto ___ Vaters.","meines",PW.m("mein Vater → meines Vaters"),"mein Vater"),
S("___ Handy ist neu.","Annas",G.name("Anna → Annas Handy"),"Anna"),
S("Die Tür des ___ ist offen.","Hauses",G.es("das Haus → des Hauses"),"das Haus"),
S("Der Hund des ___ bellt.","Nachbarn",G.nd("der Nachbar → des Nachbarn"),"der Nachbar")]},
{name:{ar:"صحيح أم خطأ؟",fr:"Vrai ou faux ?",en:"Right or wrong?"},task:{ar:"هل الجملة صحيحة؟",fr:"Cette phrase est-elle correcte ?",en:"Is this sentence correct?"},o:["R","W"],word:1,tf:1,q:[
S("Das ist der Tipp des Monats.","R",T3("des Monats ✓","des Monats ✓","des Monats ✓")),
S("Das ist der Tipp des Monat.","W",T3("المذكّر يأخذ -s: des Monats.","Le masculin prend -s : des Monats.","The masculine takes -s: des Monats.")),
S("Das Haus der Nachbarin ist schön.","R",T3("مؤنث ← der Nachbarin ✓","Féminin → der Nachbarin ✓","Feminine → der Nachbarin ✓")),
S("Das Haus des Nachbarin ist schön.","W",T3("Nachbarin مؤنث ← der Nachbarin.","Nachbarin est féminin → der Nachbarin.","Nachbarin is feminine → der Nachbarin.")),
S("Die Themen der Gruppen sind interessant.","R",T3("جمع ← der Gruppen ✓","Pluriel → der Gruppen ✓","Plural → der Gruppen ✓")),
S("Am Ende des Treffens tauschen wir die Nummern aus.","R",T3("محايد ← des Treffens ✓","Neutre → des Treffens ✓","Neuter → des Treffens ✓")),
S("Die Farbe des Haus ist weiß.","W",T3("Haus ينتهي بـ -s ← des Hauses.","Haus finit par -s → des Hauses.","Haus ends in -s → des Hauses.")),
S("Das ist Peters Auto.","R",T3("الاسم + -s بدون أداة ✓","Prénom + -s, sans article ✓","Name + -s, no article ✓")),
S("Die Tasche meiner Mutter ist rot.","R",T3("مؤنث ← meiner Mutter ✓","Féminin → meiner Mutter ✓","Feminine → meiner Mutter ✓")),
S("Die Tasche meines Mutter ist rot.","W",T3("Mutter مؤنث ← meiner Mutter.","Mutter est féminin → meiner Mutter.","Mutter is feminine → meiner Mutter.")),
S("Der Hund des Nachbarn bellt.","R",T3("n-Deklination ← des Nachbarn ✓","n-Deklination → des Nachbarn ✓","n-Deklination → des Nachbarn ✓")),
S("Das Zimmer der Kindern ist groß.","W",T3("Genitiv الجمع بدون نهاية: der Kinder.","Au génitif pluriel, pas de terminaison : der Kinder.","Genitive plural, no ending: der Kinder.")),
S("Der Partner der Kollegin hat mir Tipps gegeben.","R",T3("مؤنث ← der Kollegin ✓","Féminin → der Kollegin ✓","Feminine → der Kollegin ✓")),
S("Ein Drittel der Männer spielt Fußball.","R",T3("جمع ← der Männer ✓","Pluriel → der Männer ✓","Plural → der Männer ✓"))]}
]
});

/* Translations of each exercise sentence (complete, correct form): ar | fr | en */
const TRN={
"Im Namen des Vaters":"باسم الأب | Au nom du père | In the Name of the Father",
"Die Geschichte des Wassers":"قصة الماء | L'histoire de l'eau | The Story of Water",
"Die Zukunft der Arbeit":"مستقبل العمل | L'avenir du travail | The Future of Work",
"Der Sommer der Frauen":"صيف النساء | L'été des femmes | The Summer of the Women",
"Auf der anderen Seite des Sees":"على الضفّة الأخرى من البحيرة | De l'autre côté du lac | On the Other Side of the Lake",
"Die Mutter des Erfolgs":"أمّ النجاح | La mère du succès | The Mother of Success",
"Die Freunde des Autos":"أصدقاء السيارة | Les amis de la voiture | The Friends of the Car",
"Der Preis des Lebens":"ثمن الحياة | Le prix de la vie | The Price of Life",
"Südlich vom Ende der Welt":"جنوب نهاية العالم | Au sud du bout du monde | South of the End of the World",
"Das Haus der Malerin":"بيت الرسّامة | La maison de la peintre | The Painter's House",
"Im Tal der Lügen":"في وادي الأكاذيب | Dans la vallée des mensonges | In the Valley of Lies",
"Das Haus der Forscher":"بيت الباحثين | La maison des chercheurs | The Researchers' House",
"Die Geschichte der Bienen von Maja Lunde war ein großer Erfolg.":"رواية «تاريخ النحل» لمايا لوندي حقّقت نجاحًا كبيرًا. | « Une histoire des abeilles » de Maja Lunde a été un grand succès. | Maja Lunde's “The History of Bees” was a big success.",
"Es wurde Buch des Jahres 2017.":"اختير الكتاب «كتابَ العام» 2017. | Il est devenu le livre de l'année 2017. | It became Book of the Year 2017.",
"Die vielen Fotos des Berichts machen die Natur erlebbar.":"الصور الكثيرة في التقرير تجعل الطبيعة قريبة من القارئ. | Les nombreuses photos du reportage font vivre la nature. | The many photos in the report bring nature to life.",
"Die Schönheit der Natur ist im Buch gut beschrieben.":"جمال الطبيعة موصوف جيّدًا في الكتاب. | La beauté de la nature est bien décrite dans le livre. | The beauty of nature is well described in the book.",
"Der Tipp des Monats ist super.":"نصيحة الشهر رائعة. | Le conseil du mois est super. | The tip of the month is great.",
"Der Partner der Kollegin hat mir Tipps gegeben.":"شريك الزميلة أعطاني نصائح. | Le compagnon de la collègue m'a donné des conseils. | The colleague's partner gave me some tips.",
"Am Ende des Treffens tauschen wir die Nummern aus.":"في نهاية اللقاء نتبادل الأرقام. | À la fin de la rencontre, nous échangeons nos numéros. | At the end of the meeting we swap numbers.",
"Die Themen der Gruppen sind sehr vielfältig.":"مواضيع المجموعات متنوّعة جدًّا. | Les thèmes des groupes sont très variés. | The groups' topics are very varied.",
"53 % der Menschen sind in einem Verein aktiv.":"53 % من الناس ناشطون في جمعية. | 53 % des gens sont actifs dans une association. | 53% of people are active in a club.",
"Ein Drittel der Männer spielt Fußball.":"ثلث الرجال يلعبون كرة القدم. | Un tiers des hommes joue au foot. | A third of the men play football.",
"Die Tipps des Autors helfen mir.":"نصائح الكاتب تساعدني. | Les conseils de l'auteur m'aident. | The author's tips help me.",
"Das ist das Haus der Nachbarin.":"هذا بيت الجارة. | C'est la maison de la voisine. | That's the neighbour's house.",
"Der Hund des Lehrers ist süß.":"كلب المعلّم لطيف. | Le chien du professeur est mignon. | The teacher's dog is cute.",
"Die Farbe des Fahrrads gefällt mir.":"يعجبني لون الدرّاجة. | La couleur du vélo me plaît. | I like the colour of the bike.",
"Die Farbe des Autos gefällt mir.":"يعجبني لون السيارة. | La couleur de la voiture me plaît. | I like the colour of the car.",
"Wie ist der Name der Straße?":"ما اسم الشارع؟ | Quel est le nom de la rue ? | What's the name of the street?",
"Das Zimmer der Kinder ist sehr groß.":"غرفة الأطفال كبيرة جدًّا. | La chambre des enfants est très grande. | The children's room is very big.",
"Die Tür des Hauses ist offen.":"باب البيت مفتوح. | La porte de la maison est ouverte. | The door of the house is open.",
"Der Anfang des Films war langweilig.":"كانت بداية الفيلم مملّة. | Le début du film était ennuyeux. | The beginning of the film was boring.",
"Die Tipps des Autors finde ich interessant.":"أجد نصائح الكاتب مثيرة للاهتمام. | Je trouve les conseils de l'auteur intéressants. | I find the author's tips interesting.",
"Am Ende des Treffens sind alle müde.":"في نهاية اللقاء يكون الجميع متعبين. | À la fin de la rencontre, tout le monde est fatigué. | At the end of the meeting everyone is tired.",
"Die Farbe des Hauses ist weiß.":"لون البيت أبيض. | La couleur de la maison est blanche. | The colour of the house is white.",
"Der Partner der Kollegin ist sehr nett.":"شريك الزميلة لطيف جدًّا. | Le compagnon de la collègue est très gentil. | The colleague's partner is very nice.",
"Das Auto des Lehrers ist neu.":"سيارة المعلّم جديدة. | La voiture du professeur est neuve. | The teacher's car is new.",
"Der Titel des Artikels ist lustig.":"عنوان المقال مضحك. | Le titre de l'article est drôle. | The title of the article is funny.",
"Der Name der Stadt ist schön.":"اسم المدينة جميل. | Le nom de la ville est joli. | The name of the town is nice.",
"Das Zimmer des Kindes ist klein.":"غرفة الطفل صغيرة. | La chambre de l'enfant est petite. | The child's room is small.",
"Der Hund des Nachbarn bellt immer.":"كلب الجار ينبح دائمًا. | Le chien du voisin aboie tout le temps. | The neighbour's dog is always barking.",
"Die Themen der Gruppen sind spannend.":"مواضيع المجموعات مشوّقة. | Les thèmes des groupes sont passionnants. | The groups' topics are exciting.",
"Der Preis des Computers ist hoch.":"سعر الحاسوب مرتفع. | Le prix de l'ordinateur est élevé. | The price of the computer is high.",
"Das ist das Auto meines Freundes.":"هذه سيارة صديقي. | C'est la voiture de mon ami. | That's my friend's car.",
"Die Farbe deiner Tasche gefällt mir.":"يعجبني لون حقيبتك. | La couleur de ton sac me plaît. | I like the colour of your bag.",
"Das ist die Wohnung meiner Eltern.":"هذه شقّة والديّ. | C'est l'appartement de mes parents. | That's my parents' flat.",
"Der Name unseres Hundes ist Bello.":"اسم كلبنا بيلو. | Le nom de notre chien est Bello. | Our dog's name is Bello.",
"Das ist das Fahrrad eines Kindes.":"هذه درّاجة طفل. | C'est le vélo d'un enfant. | That's a child's bike.",
"Er ist der Sohn einer Lehrerin.":"هو ابن معلّمة. | Il est le fils d'une professeure. | He's the son of a teacher.",
"Die Hälfte des Kuchens ist schon weg.":"نصف الكعكة أُكل بالفعل. | La moitié du gâteau a déjà disparu. | Half of the cake is already gone.",
"Das ist das Büro ihres Chefs.":"هذا مكتب مديرها. | C'est le bureau de son chef. | That's her boss's office.",
"Die Freunde seines Bruders kommen auch.":"أصدقاء أخيه سيأتون أيضًا. | Les amis de son frère viennent aussi. | His brother's friends are coming too.",
"Der Partner meiner Kollegin hat mir geholfen.":"شريك زميلتي ساعدني. | Le compagnon de ma collègue m'a aidé. | My colleague's partner helped me.",
"das Haus von der Nachbarin → das Haus der Nachbarin":"بيت الجارة | la maison de la voisine | the neighbour's house",
"der Tipp von dem Monat → der Tipp des Monats":"نصيحة الشهر | le conseil du mois | the tip of the month",
"das Ende von dem Film → das Ende des Films":"نهاية الفيلم | la fin du film | the end of the film",
"die Tasche von meiner Mutter → die Tasche meiner Mutter":"حقيبة أمّي | le sac de ma mère | my mother's bag",
"das Zimmer von den Kindern → das Zimmer der Kinder":"غرفة الأطفال | la chambre des enfants | the children's room",
"die Hauptstadt von Deutschland → die Hauptstadt Deutschlands":"عاصمة ألمانيا | la capitale de l'Allemagne | the capital of Germany",
"das Auto von meinem Vater → das Auto meines Vaters":"سيارة أبي | la voiture de mon père | my father's car",
"die Farbe von dem Haus → die Farbe des Hauses":"لون البيت | la couleur de la maison | the colour of the house",
"das Fahrrad von Peter → Peters Fahrrad":"درّاجة بيتر | le vélo de Peter | Peter's bike",
"der Hund von dem Nachbarn → der Hund des Nachbarn":"كلب الجار | le chien du voisin | the neighbour's dog",
"der Tipp des Monats":"نصيحة الشهر | le conseil du mois | the tip of the month",
"am Ende des Treffens":"في نهاية اللقاء | à la fin de la rencontre | at the end of the meeting",
"die Themen der Gruppen":"مواضيع المجموعات | les thèmes des groupes | the groups' topics",
"der Partner der Kollegin":"شريك الزميلة | le compagnon de la collègue | the colleague's partner",
"53 % der Menschen":"53 % من الناس | 53 % des gens | 53% of people",
"ein Drittel der Männer":"ثلث الرجال | un tiers des hommes | a third of the men",
"Die Farbe des Autos gefällt mir.":"يعجبني لون السيارة. | La couleur de la voiture me plaît. | I like the colour of the car.",
"Das Ende des Films war spannend.":"كانت نهاية الفيلم مشوّقة. | La fin du film était passionnante. | The end of the film was exciting.",
"Das ist das Auto meines Vaters.":"هذه سيارة أبي. | C'est la voiture de mon père. | That's my father's car.",
"Annas Handy ist neu.":"هاتف آنا جديد. | Le portable d'Anna est neuf. | Anna's phone is new.",
"Der Hund des Nachbarn bellt.":"كلب الجار ينبح. | Le chien du voisin aboie. | The neighbour's dog is barking.",
"Das ist der Tipp des Monats.":"هذه نصيحة الشهر. | C'est le conseil du mois. | This is the tip of the month.",
"Das Haus der Nachbarin ist schön.":"بيت الجارة جميل. | La maison de la voisine est belle. | The neighbour's house is nice.",
"Die Themen der Gruppen sind interessant.":"مواضيع المجموعات مثيرة للاهتمام. | Les thèmes des groupes sont intéressants. | The groups' topics are interesting.",
"Das ist Peters Auto.":"هذه سيارة بيتر. | C'est la voiture de Peter. | That's Peter's car.",
"Die Tasche meiner Mutter ist rot.":"حقيبة أمّي حمراء. | Le sac de ma mère est rouge. | My mother's bag is red.",
"Das Zimmer der Kinder ist groß.":"غرفة الأطفال كبيرة. | La chambre des enfants est grande. | The children's room is big."};
const FIX={"Das ist der Tipp des Monat.":"Das ist der Tipp des Monats.","Das Haus des Nachbarin ist schön.":"Das Haus der Nachbarin ist schön.","Die Farbe des Haus ist weiß.":"Die Farbe des Hauses ist weiß.","Die Tasche meines Mutter ist rot.":"Die Tasche meiner Mutter ist rot.","Das Zimmer der Kindern ist groß.":"Das Zimmer der Kinder ist groß."};
const LG=window.LESSONS.find(x=>x.id==="genitiv");
LG.levels.forEach(l=>l.q.forEach(q=>{let s=q[0].replace("___",String(q[1]).split("|")[0]);s=FIX[s]||s;const t=TRN[s];if(t){const p=t.split(" | ");q[7]={ar:p[0],fr:p[1],en:p[2]}}else console.warn("genitiv: no translation",s)}));
}
