/* Lesson: Passiv (Vorgangspassiv, Präsens) — werden + Partizip II
   Each question: [sentence, answer, explanation ar, fr, en, hint, options] */
{
const T3=(ar,fr,en)=>[ar,fr,en];
const S=(s,a,ex,hint="",opts)=>[s,a,...ex,hint,opts];
const WK={werde:T3("ich ← werde.","ich → werde.","ich → werde."),wirst:T3("du ← wirst.","du → wirst.","du → wirst."),wird:T3("er / sie / es (مفرد) ← wird.","er / sie / es (singulier) → wird.","er / sie / es (singular) → wird."),
 werden:T3("wir / sie (جمع) / Sie (صيغة الاحترام) ← werden.","wir / sie (pluriel) / Sie (politesse) → werden.","wir / sie (plural) / Sie (formal) → werden."),werdet:T3("ihr ← werdet.","ihr → werdet.","ihr → werdet.")};
const NUM={wird:T3("الفاعل مفرد ← wird.","Le sujet est au singulier → wird.","The subject is singular → wird."),werden:T3("الفاعل جمع ← werden.","Le sujet est au pluriel → werden.","The subject is plural → werden.")};
const IMP=T3("لا يوجد فاعل (جملة بدون فاعل) ← دائمًا wird.","Pas de sujet (passif impersonnel) → toujours wird.","No subject (impersonal passive) → always wird.");
const DE=T3("Deutsch هو الفاعل (مفرد) ← wird. (Man spricht Deutsch ← Deutsch wird gesprochen)","Deutsch est le sujet (singulier) → wird. (Man spricht Deutsch → Deutsch wird gesprochen)","Deutsch is the subject (singular) → wird. (Man spricht Deutsch → Deutsch wird gesprochen)");
const P2=(r,a,f,e)=>T3(`${r} — ${a}`,`${r} — ${f}`,`${r} — ${e}`);
const UN={f:["المؤنث لا يتغيّر.","Le féminin ne change pas.","The feminine doesn't change."],n:["المحايد لا يتغيّر.","Le neutre ne change pas.","The neuter doesn't change."],p:["الجمع لا يتغيّر.","Le pluriel ne change pas.","The plural doesn't change."]};
const NOM=(x,u)=>{const n=u?UN[u]:["","",""];return T3(`المفعول به (Akkusativ) يصبح فاعلًا (Nominativ): ${x.replace("→","←")}. ${n[0]}`.trim(),`Le COD (accusatif) devient sujet (nominatif) : ${x}. ${n[1]}`.trim(),`The object (accusative) becomes the subject (nominative): ${x}. ${n[2]}`.trim())};
const AKT=T3("werden هنا ليس Passiv.","Ici, werden n'est pas un passif.","Here werden isn't passive.");

(window.LESSONS=window.LESSONS||[]).push({
id:"passiv",
de:"Passiv",
title:{ar:"المبني للمجهول",fr:"Le passif",en:"The passive"},
sub:{ar:"werden + Partizip II — كيف نحوّل الجملة من Aktiv إلى Passiv، ومتى نستعمله. من الأسهل إلى الأصعب، مع تصحيح وشرح فوري.",
fr:"werden + Partizip II — comment passer de l'actif au passif, et quand l'utiliser. Du plus facile au plus difficile, avec correction et explication immédiates.",
en:"werden + Partizip II — how to turn an active sentence into a passive one, and when to use it. From easiest to hardest, with instant corrections and explanations."},
reviewTitle:{ar:"القواعد خطوة خطوة",fr:"Les règles étape par étape",en:"The rules step by step"},
review(lang,H){
 const X={
 ar:{f:"القاعدة",steps:"التحويل إلى Passiv في 4 خطوات",s:["ابحث عن المفعول به ([[Akkusativ]]):<br>[[Ich esse <b>den Apfel</b>.]]","اجعله فاعلًا ([[Nominativ]]):<br>[[den Apfel → <b>der Apfel</b>]]<br>[[einen Apfel → <b>ein Apfel</b>]]","صرّف [[werden]] حسب الفاعل الجديد. غالبًا يكون مفردًا ← [[<b>wird</b>]]، أو جمعًا ← [[<b>werden</b>]].","ضع [[Partizip II]] في آخر الجملة:<br>[[Der Apfel <b>wird</b> … <b>gegessen</b>.]]"],p2:"Partizip II",w3:"3 استعمالات للفعل werden",
  w:[["werden + اسم / صفة","يصبح (Aktiv)","Er wird Lehrer. · Es wird kalt."],["werden + Infinitiv","المستقبل Futur (Aktiv)","Ich werde morgen kommen."],["werden + Partizip II","Passiv","Das Sofa wird gebaut."]]},
 fr:{f:"La règle",steps:"De l'actif au passif en 4 étapes",s:["Trouve le COD (accusatif) : Ich esse <b>den Apfel</b>.","Il devient sujet (nominatif) : den Apfel → <b>der Apfel</b> · einen Apfel → <b>ein Apfel</b>.","Conjugue werden avec le nouveau sujet. Le plus souvent : singulier → <b>wird</b>, pluriel → <b>werden</b>.","Mets le Partizip II à la fin : Der Apfel <b>wird</b> … <b>gegessen</b>."],p2:"Partizip II",w3:"werden a 3 usages",
  w:[["werden + nom / adjectif","devenir (actif)","Er wird Lehrer. · Es wird kalt."],["werden + infinitif","futur (actif)","Ich werde morgen kommen."],["werden + Partizip II","passif","Das Sofa wird gebaut."]]},
 en:{f:"The rule",steps:"From active to passive in 4 steps",s:["Find the object (accusative): Ich esse <b>den Apfel</b>.","It becomes the subject (nominative): den Apfel → <b>der Apfel</b> · einen Apfel → <b>ein Apfel</b>.","Conjugate werden for the new subject. Usually: singular → <b>wird</b>, plural → <b>werden</b>.","Put the Partizip II at the end: Der Apfel <b>wird</b> … <b>gegessen</b>."],p2:"Partizip II",w3:"werden has 3 uses",
  w:[["werden + noun / adjective","to become (active)","Er wird Lehrer. · Es wird kalt."],["werden + infinitive","future (active)","Ich werde morgen kommen."],["werden + Partizip II","passive","Das Sofa wird gebaut."]]}}[lang];
 const D=lang==="ar"?' dir="rtl" style="direction:rtl;font-family:Cairo,sans-serif"':"";
 const W=[["ich","werde"],["du","wirst"],["er / sie / es","wird"],["wir","werden"],["ihr","werdet"],["sie / Sie","werden"]];
 const EX=[["Ben und Sarah bauen ein Sofa.","Ein Sofa [[wird]] {{gebaut}}."],["Sarah bohrt die Löcher.","Die Löcher [[werden]] {{gebohrt}}."],["Ich esse den Apfel.","Der Apfel [[wird]] {{gegessen}}."],["Ich lese das Buch.","Das Buch [[wird]] {{gelesen}}."]];
 const PP=[["ge- … -t","machen → gemacht · bauen → gebaut · bohren → gebohrt · legen → gelegt"],["ge- … -en","essen → gegessen · lesen → gelesen · schreiben → geschrieben · streichen → gestrichen"],["… -ge- …","einladen → eingeladen · zusammenschrauben → zusammengeschraubt · abholen → abgeholt"],["ohne ge-","reparieren → repariert · bezahlen → bezahlt · verkaufen → verkauft · erklären → erklärt"]];
 const mk=s=>H.esc(s).replace(/\[\[(.+?)\]\]/g,'<span class="art">$1</span>').replace(/\{\{(.+?)\}\}/g,'<span class="e">$1</span>');
 const tips={
 ar:["<b>القاعدة:</b> [[werden]] في المكان الثاني + [[Partizip II]] في آخر الجملة: [[Das Sofa wird weiß gestrichen.]]",
 "<b>متى نستعمل Passiv؟</b> عندما يهمّنا <b>الحدث نفسه</b>، وليس من يقوم به: في التعليمات، والوصفات، وطريقة صنع الأشياء: [[Zuerst werden Löcher gebohrt.]]",
 "<b>الفاعل في Aktiv يختفي غالبًا.</b> وإذا أردنا ذكره نستعمل [[von + Dativ]]: [[Das Auto wird von meinem Bruder repariert.]]",
 "<b>مع man:</b> [[Man baut ein Sofa.]] ← [[Ein Sofa wird gebaut.]] (man يختفي).",
 "<b>بدون فاعل:</b> إذا لم يكن في جملة Aktiv مفعول به (Akkusativ)، فلا يوجد فاعل في Passiv، ونستعمل دائمًا [[wird]]: [[Sonntags wird nicht gearbeitet.]]",
 "<b>[[Partizip II]] بدون [[ge]]:</b><br>١) الأفعال المنتهية بـ [[-ieren]] ← [[repariert, studiert]]<br>٢) الأفعال ذات البادئة غير المنفصلة:<br>[[be-, ver-, er-, ent-, zer-]] ← [[bezahlt, verkauft]]",
 "<b>في Nebensatz:</b> [[werden]] يذهب إلى الآخر، بعد Partizip II: [[…, dass das Auto repariert wird.]]",
 "<b>انتبه:</b> [[Er wird Lehrer]] و[[Es wird kalt]] ليسا Passiv؛ هنا [[werden]] = يصبح.",
 "<b>للمستوى القادم:</b> في الماضي نقول [[Das Sofa wurde gebaut.]] ومع [[Modalverben]]: [[Das Auto muss repariert werden.]]"],
 fr:["<b>La règle :</b> [[werden]] en 2e position + [[Partizip II]] à la fin : [[Das Sofa wird weiß gestrichen.]]",
 "<b>Quand utiliser le passif ?</b> Quand c'est <b>l'action</b> qui compte, pas qui la fait : modes d'emploi, recettes, fabrication : [[Zuerst werden Löcher gebohrt.]]",
 "<b>Le sujet de l'actif disparaît souvent.</b> Pour le dire quand même, on utilise [[von + datif]] : [[Das Auto wird von meinem Bruder repariert.]]",
 "<b>Avec man :</b> [[Man baut ein Sofa.]] → [[Ein Sofa wird gebaut.]] (man disparaît).",
 "<b>Sans sujet :</b> si la phrase active n'a pas de COD (accusatif), le passif n'a pas de sujet et on utilise toujours [[wird]] : [[Sonntags wird nicht gearbeitet.]]",
 "<b>Partizip II sans ge- :</b> les verbes en [[-ieren]] (comme [[reparieren, studieren]]) et les verbes à préfixe inséparable [[be-, ver-, er-, ent-, zer-]] : [[repariert, bezahlt, verkauft]].",
 "<b>Dans le Nebensatz :</b> [[werden]] va à la fin, après le Partizip II : [[…, dass das Auto repariert wird.]]",
 "<b>Attention :</b> [[Er wird Lehrer]] et [[Es wird kalt]] ne sont pas des passifs ; ici, [[werden]] = devenir.",
 "<b>Pour plus tard :</b> au passé, on dit [[Das Sofa wurde gebaut.]] ; avec un verbe de modalité : [[Das Auto muss repariert werden.]]"],
 en:["<b>The rule:</b> [[werden]] in second place + [[Partizip II]] at the end: [[Das Sofa wird weiß gestrichen.]]",
 "<b>When is the passive used?</b> When <b>the action</b> matters, not who does it: instructions, recipes, how things are made: [[Zuerst werden Löcher gebohrt.]]",
 "<b>The active subject usually disappears.</b> To mention it, use [[von + dative]]: [[Das Auto wird von meinem Bruder repariert.]]",
 "<b>With man:</b> [[Man baut ein Sofa.]] → [[Ein Sofa wird gebaut.]] (man disappears).",
 "<b>No subject:</b> if the active sentence has no accusative object, the passive has no subject, so always use [[wird]]: [[Sonntags wird nicht gearbeitet.]]",
 "<b>Partizip II without ge-:</b> verbs ending in [[-ieren]] (like [[reparieren, studieren]]), and verbs with an inseparable prefix [[be-, ver-, er-, ent-, zer-]]: [[repariert, bezahlt, verkauft]].",
 "<b>In a Nebensatz:</b> [[werden]] goes to the end, after the Partizip II: [[…, dass das Auto repariert wird.]]",
 "<b>Careful:</b> [[Er wird Lehrer]] and [[Es wird kalt]] are not passive; here [[werden]] means “to become”.",
 "<b>Coming later:</b> in the past, [[Das Sofa wurde gebaut.]]; with a modal verb, [[Das Auto muss repariert werden.]]"]}[lang];
 return `<div class="tables">
<div class="tb"><h3>werden</h3><table><tbody>${W.map(r=>`<tr><td class="g">${r[0]}</td><td><span class="e">${r[1]}</span></td></tr>`).join("")}</tbody></table></div>
<div class="tb"><h3${D}>${H.esc(X.f)}<small>werden + Partizip II</small></h3><ul class="exl">${EX.map(r=>`<li><small style="color:var(--soft)">Aktiv: ${H.esc(r[0])}</small><br>Passiv: ${mk(r[1])}</li>`).join("")}</ul></div>
<div class="tb"><h3${D||' style="font-size:17px"'}>${H.esc(X.steps)}</h3><ol class="steps">${X.s.map(s=>`<li>${H.de(s)}</li>`).join("")}</ol></div>
<div class="tb"><h3>${H.esc(X.p2)}</h3><ul class="exl">${PP.map(r=>`<li><b>${H.esc(r[0])}</b><br>${H.esc(r[1])}</li>`).join("")}</ul></div>
<div class="tb"><h3${D||' style="font-size:17px"'}>${H.esc(X.w3)}</h3><table class="kt"><tbody>${X.w.map(r=>`<tr><td class="deu"><b>${H.esc(r[0])}</b><br><span style="font-size:14px">${H.esc(r[2])}</span></td><td class="tr">${H.esc(r[1])}</td></tr>`).join("")}</tbody></table></div>
</div>
<ul class="tips">${tips.map(s=>`<li>${H.de(s)}</li>`).join("")}</ul>`;
},
levels:[
{name:{ar:"تصريف werden",fr:"Conjuguer werden",en:"Conjugating werden"},task:{ar:"اختر شكل werden المناسب للفاعل",fr:"Choisis la forme de werden qui va avec le sujet",en:"Choose the form of werden that matches the subject"},o:["werde","wirst","wird","werden","werdet"],word:1,q:[
S("Ich ___ morgen vom Bahnhof abgeholt.","werde",WK.werde),
S("Du ___ zur Party eingeladen.","wirst",WK.wirst),
S("Er ___ vom Arzt untersucht.","wird",WK.wird),
S("Wir ___ oft nach dem Weg gefragt.","werden",WK.werden),
S("Ihr ___ um 8 Uhr abgeholt.","werdet",WK.werdet),
S("Die Kinder ___ von der Schule abgeholt.","werden",WK.werden),
S("Das Auto ___ repariert.","wird",WK.wird),
S("Frau Klein, Sie ___ gleich aufgerufen.","werden",WK.werden),
S("Die Fenster ___ geputzt.","werden",WK.werden),
S("Du ___ am Telefon verlangt.","wirst",WK.wirst)]},
{name:{ar:"wird أم werden؟",fr:"wird ou werden ?",en:"wird or werden?"},task:{ar:"الفاعل مفرد ← wird · جمع ← werden",fr:"Sujet singulier → wird · pluriel → werden",en:"Singular subject → wird · plural → werden"},o:["wird","werden"],word:1,q:[
S("Das Sofa ___ gebaut.","wird",NUM.wird),
S("Die Löcher ___ gebohrt.","werden",NUM.werden),
S("Die Paletten ___ mit Schrauben zusammengeschraubt.","werden",NUM.werden),
S("Das Palettensofa ___ gestrichen.","wird",NUM.wird),
S("Die Kissen ___ auf das Sofa gelegt.","werden",NUM.werden),
S("Der Apfel ___ gegessen.","wird",NUM.wird),
S("Die Briefe ___ geschrieben.","werden",NUM.werden),
S("Hier ___ Deutsch gesprochen.","wird",DE),
S("Die Rechnung ___ bezahlt.","wird",NUM.wird),
S("In der Küche ___ gekocht.","wird",IMP),
S("Die Tische ___ gedeckt.","werden",NUM.werden),
S("Das Fenster ___ geöffnet.","wird",NUM.wird),
S("Die Fenster ___ geöffnet.","werden",T3("die Fenster جمع ← werden. والمفرد das Fenster.","die Fenster est au pluriel → werden. (das Fenster / die Fenster)","die Fenster is plural → werden. (das Fenster / die Fenster)"))]},
{name:"Partizip II",task:{ar:"اختر Partizip II الصحيح (المصدر في التلميح)",fr:"Choisis le bon Partizip II (l'infinitif est dans l'indice)",en:"Choose the correct Partizip II (the infinitive is in the hint)"},word:1,q:[
S("Ein Sofa wird ___.","gebaut",P2("bauen","منتظم: ge + bau + t.","régulier : ge- … -t.","regular: ge- … -t."),"bauen",["gebaut","gebauen","baut","gebaute"]),
S("Die Löcher werden ___.","gebohrt",P2("bohren","منتظم: ge + bohr + t.","régulier : ge- … -t.","regular: ge- … -t."),"bohren",["gebohrt","gebohren","bohrt","bohrten"]),
S("Das Sofa wird ___.","gestrichen",P2("streichen","شاذّ: ge + strich + en.","irrégulier : ge- … -en.","irregular: ge- … -en."),"streichen",["gestrichen","gestreicht","streicht","gestrichet"]),
S("Der Apfel wird ___.","gegessen",P2("essen","شاذّ: gegessen.","irrégulier : gegessen.","irregular: gegessen."),"essen",["gegessen","geesst","gegesst","geessen"]),
S("Das Buch wird ___.","gelesen",P2("lesen","شاذّ: gelesen.","irrégulier : gelesen.","irregular: gelesen."),"lesen",["gelesen","gelest","geliest","gelasen"]),
S("Das Auto wird ___.","repariert",P2("reparieren","أفعال ieren مثل reparieren و studieren تأتي بدون ge.","les verbes en -ieren (reparieren, studieren) n'ont pas de ge-.","verbs ending in -ieren (reparieren, studieren) have no ge-."),"reparieren",["repariert","gerepariert","reparierte","gereparieren"]),
S("Die Rechnung wird ___.","bezahlt",P2("bezahlen","البادئة be لا تنفصل ← بدون ge.","préfixe inséparable be- → pas de ge-.","inseparable prefix be- → no ge-."),"bezahlen",["bezahlt","gebezahlt","bezahlen","bezahlte"]),
S("Die Paletten werden ___.","zusammengeschraubt",P2("zusammenschrauben","فعل منفصل، و ge في الوسط ← zusammengeschraubt.","verbe séparable : ge- au milieu.","separable verb: ge- in the middle."),"zusammenschrauben",["zusammengeschraubt","gezusammenschraubt","zusammenschraubt","zusammengeschrauben"]),
S("Die Gäste werden ___.","eingeladen",P2("einladen","فعل منفصل: ein + ge + laden.","verbe séparable : ein-ge-laden.","separable verb: ein-ge-laden."),"einladen",["eingeladen","geeinladen","eingeladet","einladen"]),
S("Der Brief wird ___.","geschrieben",P2("schreiben","شاذّ: geschrieben.","irrégulier : geschrieben.","irregular: geschrieben."),"schreiben",["geschrieben","geschreibt","geschriebt","schreibt"]),
S("Die Wohnung wird ___.","verkauft",P2("verkaufen","البادئة ver لا تنفصل ← بدون ge.","préfixe inséparable ver- → pas de ge-.","inseparable prefix ver- → no ge-."),"verkaufen",["verkauft","geverkauft","verkaufen","verkaufte"]),
S("Die Kissen werden auf das Sofa ___.","gelegt",P2("legen","منتظم: ge + leg + t. أما gelegen فهو من liegen.","régulier : gelegt. (gelegen vient de liegen.)","regular: gelegt. (gelegen comes from liegen.)"),"legen",["gelegt","gelegen","legt","gelagt"])]},
{name:{ar:"من Akkusativ إلى Nominativ",fr:"Accusatif → nominatif",en:"Accusative → nominative"},task:{ar:"المفعول به في Aktiv يصبح فاعلًا في Passiv — اختر الأداة",fr:"Le COD de l'actif devient sujet au passif — choisis l'article",en:"The active object becomes the passive subject — choose the article"},word:1,q:[
S("Ich repariere den Stuhl. → ___ Stuhl wird repariert.","Der",NOM("den Stuhl → der Stuhl"),"",["Der","Den","Dem","Des"]),
S("Wir bauen einen Tisch. → ___ Tisch wird gebaut.","Ein",NOM("einen Tisch → ein Tisch"),"",["Ein","Einen","Einem","Eines"]),
S("Er öffnet die Tür. → ___ Tür wird geöffnet.","Die",NOM("die Tür → die Tür","f"),"",["Die","Der","Den","Dem"]),
S("Sie kocht das Essen. → ___ Essen wird gekocht.","Das",NOM("das Essen → das Essen","n"),"",["Das","Dem","Den","Des"]),
S("Man bezahlt den Kaffee an der Kasse. → ___ Kaffee wird an der Kasse bezahlt.","Der",NOM("den Kaffee → der Kaffee"),"",["Der","Den","Dem","Des"]),
S("Ich lese einen Roman. → ___ Roman wird gelesen.","Ein",NOM("einen Roman → ein Roman"),"",["Ein","Einen","Einem","Eines"]),
S("Wir streichen die Wände. → ___ Wände werden gestrichen.","Die",NOM("die Wände → die Wände","p"),"",["Die","Den","Der","Dem"]),
S("Er wäscht den Pullover. → ___ Pullover wird gewaschen.","Der",NOM("den Pullover → der Pullover"),"",["Der","Den","Dem","Des"]),
S("Man bohrt ein Loch. → ___ Loch wird gebohrt.","Ein",NOM("ein Loch → ein Loch","n"),"",["Ein","Einen","Einem","Eines"]),
S("Sie putzt die Fenster. → ___ Fenster werden geputzt.","Die",NOM("die Fenster → die Fenster","p"),"",["Die","Den","Der","Das"])]},
{name:{ar:"من Aktiv إلى Passiv",fr:"De l'actif au passif",en:"From active to passive"},task:{ar:"اختر جملة Passiv الصحيحة",fr:"Choisis la bonne phrase au passif",en:"Choose the correct passive sentence"},word:1,q:[
S("Ben und Sarah bauen ein Sofa. → ___","Ein Sofa wird gebaut.",T3("مفرد ← wird، وPartizip II في الآخر.","Singulier → wird, Partizip II à la fin.","Singular → wird, Partizip II at the end."),"",["Ein Sofa wird gebaut.","Ein Sofa werden gebaut.","Ein Sofa wird bauen.","Ein Sofa gebaut wird."]),
S("Sarah bohrt die Löcher. → ___","Die Löcher werden gebohrt.",T3("جمع ← werden.","Pluriel → werden.","Plural → werden."),"",["Die Löcher werden gebohrt.","Die Löcher wird gebohrt.","Die Löcher werden bohren.","Die Löcher gebohrt werden."]),
S("Ich esse den Apfel. → ___","Der Apfel wird gegessen.",T3("den Apfel (Akk) ← der Apfel (Nom).","den Apfel (acc.) → der Apfel (nom.).","den Apfel (acc.) → der Apfel (nom.)."),"",["Der Apfel wird gegessen.","Den Apfel wird gegessen.","Der Apfel wird gegesst.","Der Apfel isst gegessen."]),
S("Man streicht das Sofa. → ___","Das Sofa wird gestrichen.",T3("man يختفي، وstreichen ← gestrichen.","man disparaît, et streichen → gestrichen.","man disappears, and streichen → gestrichen."),"",["Das Sofa wird gestrichen.","Das Sofa wird streichen.","Das Sofa werden gestrichen.","Das Sofa wird gestreicht."]),
S("Der Mechaniker repariert das Auto. → ___","Das Auto wird repariert.",T3("reparieren ← repariert (بدون ge).","reparieren → repariert (sans ge-).","reparieren → repariert (no ge-)."),"",["Das Auto wird repariert.","Das Auto wird gerepariert.","Das Auto repariert wird.","Den Auto wird repariert."]),
S("Wir laden die Gäste ein. → ___","Die Gäste werden eingeladen.",T3("جمع ← werden، وeinladen ← eingeladen.","Pluriel → werden, et einladen → eingeladen.","Plural → werden, and einladen → eingeladen."),"",["Die Gäste werden eingeladen.","Die Gäste werden geeinladen.","Die Gäste wird eingeladen.","Die Gäste werden einladen."]),
S("Man legt die Kissen auf das Sofa. → ___","Die Kissen werden auf das Sofa gelegt.",T3("werden في المكان الثاني، وgelegt في الآخر.","werden en 2e position, gelegt à la fin.","werden in second place, gelegt at the end."),"",["Die Kissen werden auf das Sofa gelegt.","Die Kissen auf das Sofa werden gelegt.","Die Kissen wird auf das Sofa gelegt.","Die Kissen werden auf das Sofa legen."]),
S("Die Firma verkauft die Wohnung. → ___","Die Wohnung wird verkauft.",T3("die Wohnung مفرد ← wird، وverkaufen ← verkauft.","die Wohnung est au singulier → wird, et verkaufen → verkauft.","die Wohnung is singular → wird, and verkaufen → verkauft."),"",["Die Wohnung wird verkauft.","Die Wohnung wird geverkauft.","Die Wohnung werden verkauft.","Die Wohnung verkauft wird."]),
S("Mein Bruder wäscht das Auto. → ___","Das Auto wird von meinem Bruder gewaschen.",T3("نذكر الفاعل بـ von + Dativ: von meinem Bruder.","On garde l'agent avec von + datif : von meinem Bruder.","Keep the doer with von + dative: von meinem Bruder."),"",["Das Auto wird von meinem Bruder gewaschen.","Das Auto wird von mein Bruder gewaschen.","Das Auto wird von meinen Bruder gewaschen.","Das Auto wird von meinem Bruder waschen."]),
S("Man spricht hier Deutsch. → ___","Hier wird Deutsch gesprochen.",T3("Deutsch (مفعول به في Aktiv) يصبح الفاعل ← wird، وsprechen ← gesprochen.","Deutsch (COD à l'actif) devient sujet → wird, et sprechen → gesprochen.","Deutsch (object in the active) becomes the subject → wird, and sprechen → gesprochen."),"",["Hier wird Deutsch gesprochen.","Hier werden Deutsch gesprochen.","Hier wird Deutsch gesprecht.","Hier Deutsch wird gesprochen."])]},
{name:{ar:"Passiv في Nebensatz",fr:"Le passif dans le Nebensatz",en:"Passive in a Nebensatz"},task:{ar:"في Nebensatz يذهب werden إلى الآخر، بعد Partizip II",fr:"Dans le Nebensatz, werden va à la fin, après le Partizip II",en:"In a Nebensatz, werden goes to the end, after the Partizip II"},word:1,q:[
S("Ich weiß, dass das Auto heute ___.","repariert wird",T3("dass ← الفعل المصرَّف (wird) في الآخر.","dass → le verbe conjugué (wird) à la fin.","dass → the conjugated verb (wird) at the end."),"",["repariert wird","wird repariert","repariert werden","werden repariert"]),
S("Wir warten, bis das Sofa ___.","gestrichen wird",T3("bis ← wird في الآخر.","bis → wird à la fin.","bis → wird at the end."),"",["gestrichen wird","wird gestrichen","gestrichen werden","werden gestrichen"]),
S("Weißt du, wann die Briefe ___?","abgeholt werden",T3("die Briefe جمع ← werden، وفي الآخر.","die Briefe est au pluriel → werden, à la fin.","die Briefe is plural → werden, at the end."),"",["abgeholt werden","werden abgeholt","abgeholt wird","wird abgeholt"]),
S("Er freut sich, weil er zur Party ___.","eingeladen wird",T3("weil ← wird في الآخر.","weil → wird à la fin.","weil → wird at the end."),"",["eingeladen wird","wird eingeladen","eingeladen werden","eingeladet wird"]),
S("Ich glaube, dass hier Deutsch ___.","gesprochen wird",T3("Deutsch مفرد ← wird، وdass ← wird في الآخر.","Deutsch est au singulier → wird ; dass → wird à la fin.","Deutsch is singular → wird; dass → wird at the end."),"",["gesprochen wird","wird gesprochen","gesprochen werden","gesprecht wird"]),
S("Bevor die Paletten ___, werden Löcher gebohrt.","zusammengeschraubt werden",T3("bevor ← werden في الآخر.","bevor → werden à la fin.","bevor → werden at the end."),"",["zusammengeschraubt werden","werden zusammengeschraubt","zusammengeschraubt wird","zusammen werden geschraubt"]),
S("Das ist das Haus, das gerade ___.","verkauft wird",T3("جملة موصولة ← wird في الآخر.","Proposition relative → wird à la fin.","Relative clause → wird at the end."),"",["verkauft wird","wird verkauft","verkauft werden","geverkauft wird"]),
S("Wenn die Farbe trocken ist, ___ die Kissen auf das Sofa gelegt.","werden",T3("«فعل، فعل»: ist, werden — و die Kissen جمع.","« verbe, verbe » : ist, werden — et die Kissen est au pluriel.","“verb, verb”: ist, werden — and die Kissen is plural."),"",["werden","wird","werdet","worden"])]},
{name:{ar:"Aktiv أم Passiv؟",fr:"Actif ou passif ?",en:"Active or passive?"},task:{ar:"هل الجملة Passiv؟ انتبه: werden ليس دائمًا Passiv!",fr:"La phrase est-elle au passif ? Attention : werden n'est pas toujours un passif !",en:"Is the sentence passive? Careful: werden isn't always passive!"},o:["Aktiv","Passiv"],word:1,q:[
S("Das Sofa wird gebaut.","Passiv",T3("werden + Partizip II ← Passiv.","werden + Partizip II → passif.","werden + Partizip II → passive.")),
S("Ben baut ein Sofa.","Aktiv",T3("لا يوجد werden ← Aktiv.","Pas de werden → actif.","No werden → active.")),
S("Mein Bruder wird Lehrer.","Aktiv",[AKT[0]+" werden + اسم = يصبح.",AKT[1]+" werden + nom = devenir.",AKT[2]+" werden + noun = to become."]),
S("Es wird kalt.","Aktiv",[AKT[0]+" werden + صفة = يصبح.",AKT[1]+" werden + adjectif = devenir.",AKT[2]+" werden + adjective = to become."]),
S("Ich werde morgen kommen.","Aktiv",[AKT[0]+" werden + Infinitiv = المستقبل.",AKT[1]+" werden + infinitif = futur.",AKT[2]+" werden + infinitive = future."]),
S("Die Löcher werden gebohrt.","Passiv",T3("werden + Partizip II ← Passiv.","werden + Partizip II → passif.","werden + Partizip II → passive.")),
S("Der Apfel wird gegessen.","Passiv",T3("werden + Partizip II ← Passiv.","werden + Partizip II → passif.","werden + Partizip II → passive.")),
S("Wir werden nächstes Jahr heiraten.","Aktiv",[AKT[0]+" werden + Infinitiv = المستقبل.",AKT[1]+" werden + infinitif = futur.",AKT[2]+" werden + infinitive = future."]),
S("Hier wird Deutsch gesprochen.","Passiv",T3("werden + Partizip II ← Passiv.","werden + Partizip II → passif.","werden + Partizip II → passive.")),
S("In der Küche wird gekocht.","Passiv",T3("werden + Partizip II ← Passiv (بدون فاعل).","werden + Partizip II → passif (sans sujet).","werden + Partizip II → passive (no subject).")),
S("Sie wird bald 30.","Aktiv",[AKT[0]+" werden + عمر = يبلغ (سنًّا).",AKT[1]+" werden + âge = avoir … ans (elle va avoir 30 ans).",AKT[2]+" werden + age = to turn."]),
S("Die Gäste werden eingeladen.","Passiv",T3("werden + Partizip II ← Passiv.","werden + Partizip II → passif.","werden + Partizip II → passive.")),
S("Die Kinder werden schnell müde.","Aktiv",[AKT[0]+" werden + صفة = يصبح.",AKT[1]+" werden + adjectif = devenir.",AKT[2]+" werden + adjective = to become."])]},
{name:{ar:"كتابة",fr:"Écriture",en:"Writing"},task:{ar:"اكتب شكل werden في المضارع (Präsens) أو Partizip II (التلميح تحت الجملة)",fr:"Écris la forme de werden au présent ou le Partizip II (indice sous la phrase)",en:"Type the present-tense form of werden or the Partizip II (hint under the sentence)"},w:1,q:[
S("Das Auto ___ repariert.","wird",NUM.wird,"werden"),
S("Die Fenster ___ geputzt.","werden",NUM.werden,"werden"),
S("Ein Sofa wird ___.","gebaut",P2("bauen","gebaut.","gebaut.","gebaut."),"bauen"),
S("Der Brief wird ___.","geschrieben",P2("schreiben","geschrieben.","geschrieben.","geschrieben."),"schreiben"),
S("Die Rechnung wird ___.","bezahlt",P2("bezahlen","بدون ge ← bezahlt.","sans ge- : bezahlt.","no ge-: bezahlt."),"bezahlen"),
S("Ich ___ abgeholt.","werde",WK.werde,"werden"),
S("Die Gäste werden ___.","eingeladen",P2("einladen","eingeladen.","eingeladen.","eingeladen."),"einladen"),
S("Hier wird Deutsch ___.","gesprochen",P2("sprechen","gesprochen.","gesprochen.","gesprochen."),"sprechen"),
S("Ihr ___ um 8 Uhr abgeholt.","werdet",WK.werdet,"werden"),
S("Das Sofa wird weiß ___.","gestrichen",P2("streichen","gestrichen.","gestrichen.","gestrichen."),"streichen"),
S("Die Paletten werden mit Schrauben ___.","zusammengeschraubt",P2("zusammenschrauben","zusammengeschraubt.","zusammengeschraubt.","zusammengeschraubt."),"zusammenschrauben"),
S("Das Essen wird ___.","gekocht",P2("kochen","gekocht.","gekocht.","gekocht."),"kochen")]},
{name:{ar:"صحيح أم خطأ؟",fr:"Vrai ou faux ?",en:"Right or wrong?"},task:{ar:"هل الجملة صحيحة؟",fr:"Cette phrase est-elle correcte ?",en:"Is this sentence correct?"},o:["R","W"],word:1,tf:1,q:[
S("Das Sofa wird gebaut.","R",T3("مفرد ← wird ✓","Singulier → wird ✓","Singular → wird ✓")),
S("Das Sofa werden gebaut.","W",T3("das Sofa مفرد — Das Sofa wird gebaut.","das Sofa est au singulier : Das Sofa wird gebaut.","das Sofa is singular: Das Sofa wird gebaut.")),
S("Die Löcher werden gebohrt.","R",T3("جمع ← werden ✓","Pluriel → werden ✓","Plural → werden ✓")),
S("Den Apfel wird gegessen.","W",T3("الفاعل في Passiv يكون Nominativ — Der Apfel wird gegessen.","Au passif, le sujet est au nominatif : Der Apfel wird gegessen.","In the passive the subject is nominative: Der Apfel wird gegessen.")),
S("Das Auto wird gerepariert.","W",T3("الأفعال المنتهية بـ ieren بدون ge — Das Auto wird repariert.","-ieren sans ge- : Das Auto wird repariert.","-ieren has no ge-: Das Auto wird repariert.")),
S("Die Gäste werden eingeladen.","R",T3("eingeladen ✓","eingeladen ✓","eingeladen ✓")),
S("Das Buch wird gelest.","W",T3("lesen شاذّ — Das Buch wird gelesen.","lesen est irrégulier : Das Buch wird gelesen.","lesen is irregular: Das Buch wird gelesen.")),
S("Hier wird Deutsch gesprochen.","R",T3("Deutsch مفرد ← wird ✓","Deutsch est au singulier → wird ✓","Deutsch is singular → wird ✓")),
S("Sonntags werden nicht gearbeitet.","W",T3("لا يوجد فاعل ← دائمًا wird — Sonntags wird nicht gearbeitet.","Sans sujet → toujours wird : Sonntags wird nicht gearbeitet.","No subject → always wird: Sonntags wird nicht gearbeitet.")),
S("Das Auto wird von meinem Bruder repariert.","R",T3("von + Dativ ← von meinem Bruder ✓","von + datif → von meinem Bruder ✓","von + dative → von meinem Bruder ✓")),
S("Das Auto wird von mein Bruder repariert.","W",T3("von + Dativ: von meinem Bruder.","von + datif : von meinem Bruder.","von + dative: von meinem Bruder.")),
S("Ich weiß, dass das Auto repariert wird.","R",T3("dass ← wird في الآخر ✓","dass → wird à la fin ✓","dass → wird at the end ✓")),
S("Ich weiß, dass das Auto wird repariert.","W",T3("في Nebensatz يكون wird في الآخر — Ich weiß, dass das Auto repariert wird.","Dans le Nebensatz : …, dass das Auto repariert wird.","In a Nebensatz: …, dass das Auto repariert wird.")),
S("Mein Bruder wird Lehrer.","R",T3("صحيحة، لكنها ليست Passiv، لأن werden هنا = يصبح.","Correct — mais ce n'est pas un passif : werden = devenir.","Correct — but it isn't passive: werden = to become.")),
S("Die Kissen wird auf das Sofa gelegt.","W",T3("die Kissen جمع — Die Kissen werden auf das Sofa gelegt.","die Kissen est au pluriel : Die Kissen werden auf das Sofa gelegt.","die Kissen is plural: Die Kissen werden auf das Sofa gelegt."))]}
]
});
/* Translations of each exercise sentence (complete, correct form), shown under the sentence */
const G={
"Ich werde morgen vom Bahnhof abgeholt.":["سيتمّ اصطحابي غدًا من محطة القطار.","Demain, on vient me chercher à la gare.","I'm being picked up from the station tomorrow."],
"Du wirst zur Party eingeladen.":["أنتَ مدعوّ إلى الحفلة.","Tu es invité à la fête.","You're invited to the party."],
"Er wird vom Arzt untersucht.":["يتمّ فحصه من قِبَل الطبيب.","Il est examiné par le médecin.","He's being examined by the doctor."],
"Wir werden oft nach dem Weg gefragt.":["كثيرًا ما نُسأل عن الطريق.","On nous demande souvent le chemin.","We're often asked for directions."],
"Ihr werdet um 8 Uhr abgeholt.":["سيتمّ اصطحابكم في الساعة الثامنة.","On vient vous chercher à 8 heures.","You'll be picked up at 8 o'clock."],
"Die Kinder werden von der Schule abgeholt.":["يتمّ اصطحاب الأطفال من المدرسة.","On va chercher les enfants à l'école.","The children are picked up from school."],
"Das Auto wird repariert.":["تُصلَح السيارة.","On répare la voiture.","The car is being repaired."],
"Frau Klein, Sie werden gleich aufgerufen.":["سيدة كلاين، سيُنادى عليكِ بعد قليل.","Madame Klein, on va vous appeler dans un instant.","Ms Klein, you'll be called in a moment."],
"Die Fenster werden geputzt.":["تُنظَّف النوافذ.","On nettoie les fenêtres.","The windows are being cleaned."],
"Du wirst am Telefon verlangt.":["أنتَ مطلوب على الهاتف.","On te demande au téléphone.","You're wanted on the phone."],
"Das Sofa wird gebaut.":["تُصنَع الأريكة.","On construit le canapé.","The sofa is being built."],
"Die Löcher werden gebohrt.":["تُحفَر الثقوب.","On perce les trous.","The holes are being drilled."],
"Die Paletten werden mit Schrauben zusammengeschraubt.":["تُثبَّت المنصّات الخشبية بعضها ببعض بالبراغي.","Les palettes sont assemblées avec des vis.","The pallets are joined together with screws."],
"Das Palettensofa wird gestrichen.":["تُطلى الأريكة المصنوعة من المنصّات الخشبية.","On peint le canapé en palettes.","The pallet sofa is being painted."],
"Die Kissen werden auf das Sofa gelegt.":["توضَع الوسائد على الأريكة.","On pose les coussins sur le canapé.","The cushions are put on the sofa."],
"Der Apfel wird gegessen.":["تُؤكَل التفاحة.","La pomme est mangée.","The apple is being eaten."],
"Die Briefe werden geschrieben.":["تُكتَب الرسائل.","Les lettres sont écrites.","The letters are being written."],
"Hier wird Deutsch gesprochen.":["هنا يُتحدَّث بالألمانية.","Ici, on parle allemand.","German is spoken here."],
"Die Rechnung wird bezahlt.":["تُدفَع الفاتورة.","La facture est payée.","The bill is being paid."],
"In der Küche wird gekocht.":["يتمّ الطبخ في المطبخ.","On cuisine dans la cuisine.","Cooking is done in the kitchen."],
"Die Tische werden gedeckt.":["تُجهَّز الطاولات للأكل.","On dresse les tables.","The tables are being set."],
"Das Fenster wird geöffnet.":["تُفتَح النافذة.","On ouvre la fenêtre.","The window is being opened."],
"Die Fenster werden geöffnet.":["تُفتَح النوافذ.","On ouvre les fenêtres.","The windows are being opened."],
"Ein Sofa wird gebaut.":["تُصنَع أريكة.","On construit un canapé.","A sofa is being built."],
"Das Sofa wird gestrichen.":["تُطلى الأريكة.","On peint le canapé.","The sofa is being painted."],
"Das Buch wird gelesen.":["يُقرأ الكتاب.","Le livre est lu.","The book is being read."],
"Die Paletten werden zusammengeschraubt.":["تُثبَّت المنصّات الخشبية بعضها ببعض بالبراغي.","Les palettes sont vissées ensemble.","The pallets are screwed together."],
"Die Gäste werden eingeladen.":["يُدعى الضيوف.","Les convives sont invités.","The guests are being invited."],
"Der Brief wird geschrieben.":["تُكتَب الرسالة.","La lettre est écrite.","The letter is being written."],
"Die Wohnung wird verkauft.":["تُباع الشقّة.","On vend l'appartement.","The flat is being sold."],
"Ich repariere den Stuhl. → Der Stuhl wird repariert.":["أُصلِح الكرسي. ← يُصلَح الكرسي.","Je répare la chaise. → La chaise est réparée.","I'm repairing the chair. → The chair is being repaired."],
"Wir bauen einen Tisch. → Ein Tisch wird gebaut.":["نصنع طاولة. ← تُصنَع طاولة.","Nous construisons une table. → Une table est construite.","We're building a table. → A table is being built."],
"Er öffnet die Tür. → Die Tür wird geöffnet.":["هو يفتح الباب. ← يُفتَح الباب.","Il ouvre la porte. → La porte est ouverte.","He opens the door. → The door is opened."],
"Sie kocht das Essen. → Das Essen wird gekocht.":["هي تطبخ الطعام. ← يُطبَخ الطعام.","Elle prépare le repas. → Le repas est préparé.","She's cooking the food. → The food is being cooked."],
"Man bezahlt den Kaffee an der Kasse. → Der Kaffee wird an der Kasse bezahlt.":["ندفع ثمن القهوة عند الصندوق. ← يُدفَع ثمن القهوة عند الصندوق.","On paie le café à la caisse. → Le café est payé à la caisse.","You pay for the coffee at the till. → The coffee is paid for at the till."],
"Ich lese einen Roman. → Ein Roman wird gelesen.":["أقرأ رواية. ← تُقرأ رواية.","Je lis un roman. → Un roman est lu.","I'm reading a novel. → A novel is being read."],
"Wir streichen die Wände. → Die Wände werden gestrichen.":["نطلي الجدران. ← تُطلى الجدران.","Nous peignons les murs. → Les murs sont peints.","We're painting the walls. → The walls are being painted."],
"Er wäscht den Pullover. → Der Pullover wird gewaschen.":["هو يغسل الكنزة. ← تُغسَل الكنزة.","Il lave le pull. → Le pull est lavé.","He's washing the sweater. → The sweater is being washed."],
"Man bohrt ein Loch. → Ein Loch wird gebohrt.":["نحفر ثقبًا. ← يُحفَر ثقب.","On perce un trou. → Un trou est percé.","You drill a hole. → A hole is drilled."],
"Sie putzt die Fenster. → Die Fenster werden geputzt.":["هي تنظّف النوافذ. ← تُنظَّف النوافذ.","Elle nettoie les fenêtres. → Les fenêtres sont nettoyées.","She's cleaning the windows. → The windows are being cleaned."],
"Ben und Sarah bauen ein Sofa. → Ein Sofa wird gebaut.":["بن وسارة يصنعان أريكة. ← تُصنَع أريكة.","Ben et Sarah construisent un canapé. → Un canapé est construit.","Ben and Sarah are building a sofa. → A sofa is being built."],
"Sarah bohrt die Löcher. → Die Löcher werden gebohrt.":["سارة تحفر الثقوب. ← تُحفَر الثقوب.","Sarah perce les trous. → Les trous sont percés.","Sarah drills the holes. → The holes are drilled."],
"Ich esse den Apfel. → Der Apfel wird gegessen.":["آكل التفاحة. ← تُؤكَل التفاحة.","Je mange la pomme. → La pomme est mangée.","I'm eating the apple. → The apple is being eaten."],
"Man streicht das Sofa. → Das Sofa wird gestrichen.":["نطلي الأريكة. ← تُطلى الأريكة.","On peint le canapé. → Le canapé est peint.","You paint the sofa. → The sofa is painted."],
"Der Mechaniker repariert das Auto. → Das Auto wird repariert.":["الميكانيكي يُصلِح السيارة. ← تُصلَح السيارة.","Le mécanicien répare la voiture. → La voiture est réparée.","The mechanic is repairing the car. → The car is being repaired."],
"Wir laden die Gäste ein. → Die Gäste werden eingeladen.":["ندعو الضيوف. ← يُدعى الضيوف.","Nous invitons les convives. → Les convives sont invités.","We invite the guests. → The guests are invited."],
"Man legt die Kissen auf das Sofa. → Die Kissen werden auf das Sofa gelegt.":["نضع الوسائد على الأريكة. ← توضَع الوسائد على الأريكة.","On pose les coussins sur le canapé. → Les coussins sont posés sur le canapé.","You put the cushions on the sofa. → The cushions are put on the sofa."],
"Die Firma verkauft die Wohnung. → Die Wohnung wird verkauft.":["الشركة تبيع الشقّة. ← تُباع الشقّة.","L'entreprise vend l'appartement. → L'appartement est vendu.","The company is selling the flat. → The flat is being sold."],
"Mein Bruder wäscht das Auto. → Das Auto wird von meinem Bruder gewaschen.":["أخي يغسل السيارة. ← تُغسَل السيارة من قِبَل أخي.","Mon frère lave la voiture. → La voiture est lavée par mon frère.","My brother is washing the car. → The car is being washed by my brother."],
"Man spricht hier Deutsch. → Hier wird Deutsch gesprochen.":["نتكلّم الألمانية هنا. ← هنا يُتحدَّث بالألمانية.","On parle allemand ici. → L'allemand est parlé ici.","People speak German here. → German is spoken here."],
"Ich weiß, dass das Auto heute repariert wird.":["أعرف أن السيارة ستُصلَح اليوم.","Je sais que la voiture sera réparée aujourd'hui.","I know that the car is being repaired today."],
"Wir warten, bis das Sofa gestrichen wird.":["ننتظر حتى تُطلى الأريكة.","Nous attendons que le canapé soit peint.","We're waiting until the sofa is painted."],
"Weißt du, wann die Briefe abgeholt werden?":["هل تعرف متى تُجمَع الرسائل؟","Tu sais quand les lettres sont récupérées ?","Do you know when the letters are collected?"],
"Er freut sich, weil er zur Party eingeladen wird.":["هو سعيد لأنه مدعوّ إلى الحفلة.","Il est content parce qu'il est invité à la fête.","He's happy because he's invited to the party."],
"Ich glaube, dass hier Deutsch gesprochen wird.":["أظن أنه يُتحدَّث بالألمانية هنا.","Je crois qu'ici, on parle allemand.","I think German is spoken here."],
"Bevor die Paletten zusammengeschraubt werden, werden Löcher gebohrt.":["قبل أن تُثبَّت المنصّات الخشبية بالبراغي، تُحفَر ثقوب.","Avant que les palettes soient vissées ensemble, on perce des trous.","Before the pallets are screwed together, holes are drilled."],
"Das ist das Haus, das gerade verkauft wird.":["هذا هو البيت الذي يُباع الآن.","C'est la maison qu'on est en train de vendre.","That's the house that is being sold right now."],
"Wenn die Farbe trocken ist, werden die Kissen auf das Sofa gelegt.":["عندما يجفّ الطلاء، توضَع الوسائد على الأريكة.","Quand la peinture est sèche, on pose les coussins sur le canapé.","When the paint is dry, the cushions are put on the sofa."],
"Ben baut ein Sofa.":["بن يصنع أريكة.","Ben construit un canapé.","Ben is building a sofa."],
"Mein Bruder wird Lehrer.":["أخي سيصبح معلّمًا.","Mon frère devient professeur.","My brother is becoming a teacher."],
"Es wird kalt.":["الجوّ يصبح باردًا.","Il commence à faire froid.","It's getting cold."],
"Ich werde morgen kommen.":["سآتي غدًا.","Je viendrai demain.","I will come tomorrow."],
"Wir werden nächstes Jahr heiraten.":["سنتزوّج في العام القادم.","Nous nous marierons l'année prochaine.","We will get married next year."],
"Sie wird bald 30.":["ستبلغ الثلاثين قريبًا.","Elle va bientôt avoir 30 ans.","She'll soon be 30."],
"Die Kinder werden schnell müde.":["الأطفال يتعبون بسرعة.","Les enfants se fatiguent vite.","The children get tired quickly."],
"Ich werde abgeholt.":["سيتمّ اصطحابي.","On vient me chercher.","I'm being picked up."],
"Das Sofa wird weiß gestrichen.":["تُطلى الأريكة باللون الأبيض.","Le canapé est peint en blanc.","The sofa is painted white."],
"Das Essen wird gekocht.":["يُطبَخ الطعام.","Le repas est préparé.","The food is being cooked."],
"Sonntags wird nicht gearbeitet.":["لا يتمّ العمل أيام الأحد.","Le dimanche, on ne travaille pas.","There's no work on Sundays."],
"Das Auto wird von meinem Bruder repariert.":["تُصلَح السيارة من قِبَل أخي.","La voiture est réparée par mon frère.","The car is being repaired by my brother."],
"Ich weiß, dass das Auto repariert wird.":["أعرف أن السيارة تُصلَح.","Je sais qu'on répare la voiture.","I know that the car is being repaired."]};
/* wrong sentences in the right/wrong level → meaning of their correct version */
const FIX={"Das Sofa werden gebaut.":"Das Sofa wird gebaut.","Den Apfel wird gegessen.":"Der Apfel wird gegessen.","Das Auto wird gerepariert.":"Das Auto wird repariert.","Das Buch wird gelest.":"Das Buch wird gelesen.","Sonntags werden nicht gearbeitet.":"Sonntags wird nicht gearbeitet.","Das Auto wird von mein Bruder repariert.":"Das Auto wird von meinem Bruder repariert.","Ich weiß, dass das Auto wird repariert.":"Ich weiß, dass das Auto repariert wird.","Die Kissen wird auf das Sofa gelegt.":"Die Kissen werden auf das Sofa gelegt."};
const PL=window.LESSONS.find(x=>x.id==="passiv");
PL.levels[6].trAfter=1;PL.levels[8].trAfter=1;
PL.levels.forEach(l=>l.q.forEach(q=>{let s=q[0].replace("___",String(q[1]).split("|")[0]);s=FIX[s]||s;const t=G[s];if(t)q[7]={ar:t[0],fr:t[1],en:t[2]};else console.warn("passiv: no translation",s)}));
}
