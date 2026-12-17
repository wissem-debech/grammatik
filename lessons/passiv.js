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
{name:{ar:"كتابة",fr:"Écriture",en:"Writing"},task:{ar:"اكتب شكل werden أو Partizip II (التلميح تحت الجملة)",fr:"Écris la forme de werden ou le Partizip II (indice sous la phrase)",en:"Type the form of werden or the Partizip II (hint under the sentence)"},w:1,q:[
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
}
