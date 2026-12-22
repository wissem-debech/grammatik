/* Lesson: Verben mit Dativ und Akkusativ (schenken, geben, zeigen …)
   Each question: [sentence, answer, explanation ar, fr, en, hint, options, translation] */
{
const T3=(ar,fr,en)=>[ar,fr,en];
const S=(s,a,ex,hint="",opts)=>[s,a,...ex,hint,opts];

/* the verbs: infinitive, er/sie/es, Partizip II, meaning ar/fr/en, family */
const V=[
["geben","gibt","gegeben","يُعطي","donner","give",1],
["schenken","schenkt","geschenkt","يُهدي","offrir","give (as a present)",1],
["leihen","leiht","geliehen","يُعير، يُقرض","prêter","lend",1],
["zurückgeben","gibt … zurück","zurückgegeben","يُرجِع، يُعيد","rendre","give back",1],
["verkaufen","verkauft","verkauft","يبيع","vendre","sell",1],
["anbieten","bietet … an","angeboten","يعرض، يقدّم","proposer, offrir","offer",1],
["bringen","bringt","gebracht","يُحضِر","apporter","bring",2],
["mitbringen","bringt … mit","mitgebracht","يُحضِر معه","apporter (avec soi)","bring along",2],
["schicken","schickt","geschickt","يُرسل","envoyer","send",2],
["schreiben","schreibt","geschrieben","يكتب","écrire","write",2],
["kaufen","kauft","gekauft","يشتري","acheter","buy",2],
["zeigen","zeigt","gezeigt","يُري، يدلّ","montrer","show",3],
["sagen","sagt","gesagt","يقول","dire","say, tell",3],
["erzählen","erzählt","erzählt","يحكي","raconter","tell (a story)",3],
["erklären","erklärt","erklärt","يشرح","expliquer","explain",3],
["empfehlen","empfiehlt","empfohlen","ينصح بـ، يوصي بـ","recommander","recommend",3],
["wünschen","wünscht","gewünscht","يتمنّى لـ","souhaiter","wish",3]];
const VM=Object.fromEntries(V.map(v=>[v[0],v]));
/* meaning of a verb, used in level 1 */
const MEAN=(inf)=>{const v=VM[inf];return T3(`${inf} = ${v[3]}.`,`${inf} = ${v[4]}.`,`${inf} = ${v[5]}.`)};

/* Partizip II explanations */
const PT={
reg:(i,p)=>T3(`${i} ← ${p}: فعل منتظم (ge + … + t).`,`${i} → ${p} : verbe régulier (ge + … + t).`,`${i} → ${p}: regular verb (ge + … + t).`),
irr:(i,p)=>T3(`${i} ← ${p}: فعل شاذّ، يجب حفظه.`,`${i} → ${p} : verbe irrégulier, à apprendre par cœur.`,`${i} → ${p}: irregular verb, learn it by heart.`),
nog:(i,p,pre,irr)=>T3(`${i} ← ${p}: البادئة ${pre} لا تنفصل ← بدون ge.`,`${i} → ${p} : préfixe inséparable ${pre}- → pas de ge-.`,`${i} → ${p}: inseparable prefix ${pre}- → no ge-.`),
emp:()=>T3("empfehlen ← empfohlen: البادئة emp لا تنفصل ← بدون ge، وهو أيضًا فعل شاذّ (e ← o)، يجب حفظه.","empfehlen → empfohlen : préfixe inséparable emp- → pas de ge-, et verbe irrégulier (e → o), à apprendre par cœur.","empfehlen → empfohlen: inseparable prefix emp- → no ge-, and an irregular verb (e → o), learn it by heart."),
sepI:(i,p,pre,b,bp)=>T3(`${i} ← ${p}: فعل منفصل، و ge في الوسط بعد ${pre}، و${b} فعل شاذّ (${b} ← ${bp})، يجب حفظه.`,`${i} → ${p} : verbe séparable, ge- au milieu, après ${pre} ; et ${b} est irrégulier (${b} → ${bp}), à apprendre par cœur.`,`${i} → ${p}: separable verb, ge- in the middle, after ${pre}; and ${b} is irregular (${b} → ${bp}), learn it by heart.`),
sep:(i,p,pre)=>T3(`${i} ← ${p}: فعل منفصل، و ge في الوسط بعد ${pre}.`,`${i} → ${p} : verbe séparable, ge- au milieu, après ${pre}.`,`${i} → ${p}: separable verb, ge- in the middle, after ${pre}.`)};

/* Präsens explanations */
const PR={
gibt:T3("geben: e ← i مع du و er/sie/es: du gibst، er gibt.","geben : e → i avec du et er/sie/es : du gibst, er gibt.","geben: e → i with du and er/sie/es: du gibst, er gibt."),
gibst:T3("geben: e ← i مع du: du gibst.","geben : e → i avec du : du gibst.","geben: e → i with du: du gibst."),
gebe:T3("ich ← gebe (بدون تغيير حرف العلّة).","ich → gebe (pas de changement de voyelle).","ich → gebe (no vowel change)."),
emp:T3("empfehlen: e ← ie مع er/sie/es: er empfiehlt.","empfehlen : e → ie avec er/sie/es : er empfiehlt.","empfehlen: e → ie with er/sie/es: er empfiehlt."),
st:T3("du ← النهاية -st.","du → terminaison -st.","du → ending -st."),
t:T3("er / sie / es ← النهاية -t.","er / sie / es → terminaison -t.","er / sie / es → ending -t."),
e:T3("ich ← النهاية -e.","ich → terminaison -e.","ich → ending -e."),
en:T3("wir ← النهاية -en (مثل المصدر).","wir → terminaison -en (comme l'infinitif).","wir → ending -en (like the infinitive)."),
ihr:T3("ihr ← النهاية -t.","ihr → terminaison -t.","ihr → ending -t."),
an:T3("anbieten فعل منفصل: er bietet … an (البادئة an في الآخر).","anbieten est séparable : er bietet … an (an à la fin).","anbieten is separable: er bietet … an (an at the end)."),
zur:T3("zurückgeben فعل منفصل، و geben يتغيّر: du gibst … zurück.","zurückgeben est séparable, et geben change : du gibst … zurück.","zurückgeben is separable, and geben changes: du gibst … zurück.")};

/* Dativ explanations (x like "meine Freundin → meiner Freundin"; Arabic gets ←) */
const AR=x=>x.replace(/→/g,"←");
const DT={
f:(x)=>T3(`Wem? ← Dativ. المؤنث: die ← der، eine ← einer، meine ← meiner: ${AR(x)}.`,`Wem ? → datif. Féminin : die → der, eine → einer, meine → meiner : ${x}.`,`Wem? → dative. Feminine: die → der, eine → einer, meine → meiner: ${x}.`),
m:(x)=>T3(`Wem? ← Dativ. المذكّر: der ← dem، ein ← einem، mein ← meinem: ${AR(x)}.`,`Wem ? → datif. Masculin : der → dem, ein → einem, mein → meinem : ${x}.`,`Wem? → dative. Masculine: der → dem, ein → einem, mein → meinem: ${x}.`),
n:(x)=>T3(`Wem? ← Dativ. المحايد: das ← dem، ein ← einem، mein ← meinem: ${AR(x)}.`,`Wem ? → datif. Neutre : das → dem, ein → einem, mein → meinem : ${x}.`,`Wem? → dative. Neuter: das → dem, ein → einem, mein → meinem: ${x}.`),
p:(x)=>T3(`Wem? ← Dativ. الجمع: die ← den، والاسم يأخذ -n (إلّا إذا كان ينتهي بـ -n أو -s): ${AR(x)}.`,`Wem ? → datif. Pluriel : die → den, et le nom prend -n (sauf s'il finit déjà par -n ou -s) : ${x}.`,`Wem? → dative. Plural: die → den, and the noun takes -n (unless it already ends in -n or -s): ${x}.`)};
/* Akkusativ explanations */
const AK={
m:(x)=>T3(`Was? ← Akkusativ. المذكّر فقط يتغيّر: der ← den، ein ← einen: ${AR(x)}.`,`Was ? → accusatif. Seul le masculin change : der → den, ein → einen : ${x}.`,`Was? → accusative. Only the masculine changes: der → den, ein → einen: ${x}.`),
o:(x)=>T3(`Was? ← Akkusativ. المؤنث والمحايد والجمع لا تتغيّر: ${AR(x)}.`,`Was ? → accusatif. Le féminin, le neutre et le pluriel ne changent pas : ${x}.`,`Was? → accusative. Feminine, neuter and plural don't change: ${x}.`)};
/* pronoun explanations */
const PN={
ihr:(x)=>T3(`${x} (مؤنث مفرد) ← ihr.`,`${x} (féminin singulier) → ihr.`,`${x} (feminine singular) → ihr.`),
ihm:(x)=>T3(`${x} (مذكّر مفرد) ← ihm.`,`${x} (masculin singulier) → ihm.`,`${x} (masculine singular) → ihm.`),
ihmN:(x)=>T3(`${x} (محايد مفرد) ← ihm.`,`${x} (neutre singulier) → ihm.`,`${x} (neuter singular) → ihm.`),
ihnen:(x)=>T3(`${x} (جمع) ← ihnen.`,`${x} (pluriel) → ihnen.`,`${x} (plural) → ihnen.`),
uns:(x)=>T3(`${x} = wir ← uns.`,`${x} = wir → uns.`,`${x} = wir → uns.`)};

(window.LESSONS=window.LESSONS||[]).push({
id:"dativakk",
de:"Verben mit Dativ und Akkusativ",
title:{ar:"أفعال تحتاج Dativ و Akkusativ معًا",fr:"Les verbes avec datif et accusatif",en:"Verbs with dative and accusative"},
sub:{ar:"schenken، geben، zeigen… — لِمَن (Dativ) وماذا (Akkusativ): حفظ الأفعال، تصريفها، Partizip II، وترتيب الجملة. من الأسهل إلى الأصعب، مع تصحيح وشرح فوري.",
fr:"schenken, geben, zeigen… — à qui (datif) et quoi (accusatif) : apprendre les verbes, leur conjugaison, le Partizip II et l'ordre des mots. Du plus facile au plus difficile, avec correction et explication immédiates.",
en:"schenken, geben, zeigen… — to whom (dative) and what (accusative): learn the verbs, their conjugation, the Partizip II and the word order. From easiest to hardest, with instant corrections and explanations."},
reviewTitle:{ar:"القواعد خطوة خطوة",fr:"Les règles étape par étape",en:"The rules step by step"},
review(lang,H){
 const D=lang==="ar"?' dir="rtl" style="direction:rtl;font-family:Cairo,sans-serif"':"";
 const mk=s=>H.esc(s).replace(/\[\[(.+?)\]\]/g,'<span class="art">$1</span>').replace(/\{\{(.+?)\}\}/g,'<span class="e">$1</span>');
 const X={
 ar:{f:"القاعدة",who:"من يقوم بالفعل؟ (الفاعل)",whom:"لمن؟ ← Dativ (شخص)",what:"ماذا؟ ← Akkusativ (شيء)",verbs:"17 فعلًا في 3 عائلات",fam:["١. عائلة «أعطى»: الشيء ينتقل إلى شخص","٢. عائلة «أحضر»: الشيء يصل إلى شخص","٣. عائلة «قال»: كلام أو معلومة لشخص"],
  dat:"Dativ — لمن؟",pro:"الضمائر",order:"ترتيب الجملة",
  o:["اسم + اسم ← عادةً Dativ ثم Akkusativ:<br>[[Ich schenke <b>meiner Freundin</b> ein Buch.]]","ضمير + اسم ← الضمير أوّلًا:<br>[[Ich schenke <b>ihr</b> ein Buch.]]<br>[[Ich schenke <b>es</b> meiner Freundin.]]","ضمير + ضمير ← Akkusativ ثم Dativ:<br>[[Ich schenke <b>es ihr</b>.]]"],pres:"المضارع — 3 أفعال انتبه لها",pn:["[[geben]]: يتغيّر [[e → i]] مع du و er:<br>[[du gibst, er gibt]]","[[empfehlen]]: يتغيّر [[e → ie]] مع du و er:<br>[[du empfiehlst, er empfiehlt]]","[[anbieten]]: فعل منفصل، و an يذهب إلى الآخر:<br>[[er bietet … an]]"]},
 fr:{f:"La règle",who:"Qui fait l'action ? (le sujet)",whom:"À qui ? → datif (personne)",what:"Quoi ? → accusatif (chose)",verbs:"17 verbes en 3 familles",fam:["1. Famille « donner » : la chose passe à quelqu'un","2. Famille « apporter » : la chose arrive chez quelqu'un","3. Famille « dire » : des paroles, une information pour quelqu'un"],
  dat:"Datif — à qui ?",pro:"Les pronoms",order:"L'ordre des mots",
  o:["Nom + nom → en général, datif puis accusatif :<br>Ich schenke <b>meiner Freundin</b> ein Buch.","Pronom + nom → le pronom d'abord :<br>Ich schenke <b>ihr</b> ein Buch.<br>Ich schenke <b>es</b> meiner Freundin.","Pronom + pronom → accusatif, puis datif :<br>Ich schenke <b>es ihr</b>."],pres:"Le présent — 3 verbes à surveiller",pn:["geben : e → i avec du et er","empfehlen : e → ie avec du et er","anbieten : verbe séparable, an à la fin"]},
 en:{f:"The rule",who:"Who does it? (the subject)",whom:"To whom? → dative (person)",what:"What? → accusative (thing)",verbs:"17 verbs in 3 families",fam:["1. The “give” family: the thing passes to someone","2. The “bring” family: the thing reaches someone","3. The “say” family: words or information for someone"],
  dat:"Dative — to whom?",pro:"Pronouns",order:"Word order",
  o:["Noun + noun → normally dative, then accusative:<br>Ich schenke <b>meiner Freundin</b> ein Buch.","Pronoun + noun → the pronoun first:<br>Ich schenke <b>ihr</b> ein Buch.<br>Ich schenke <b>es</b> meiner Freundin.","Pronoun + pronoun → accusative, then dative:<br>Ich schenke <b>es ihr</b>."],pres:"Present tense — 3 verbs to watch",pn:["geben: e → i with du and er","empfehlen: e → ie with du and er","anbieten: separable, an goes to the end"]}}[lang];
 const li=lang==="ar"?2:lang==="fr"?1:0;
 const mean=v=>v[[5,4,3][li]];
 const EX=[["Ich schenke [[meiner Freundin]] {{ein Buch}}."],["Markus schenkt [[seiner Freundin]] {{Karten}}."],["Mascha schenkt [[ihrem besten Freund]] {{ein Fotobuch}}."],["Ich zeige [[dir]] {{den Weg}}."]];
 const fam=k=>`<li class="fh"${D}><b>${H.esc(X.fam[k-1])}</b></li>`+V.filter(v=>v[6]===k).map(v=>`<li>${H.esc(v[0])} · ${H.esc(v[1])} · hat <b>${H.esc(v[2])}</b><br><span class="vm"${lang==="ar"?' dir="rtl"':""}>${H.esc(mean(v))}</span></li>`).join("");
 const DTB=[["der / das","dem","einem","meinem"],["die","der","einer","meiner"],["die (Pl.)","den …-n","—","meinen …-n"]];
 const PRO=[["ich","mich","mir"],["du","dich","dir"],["er","ihn","ihm"],["sie","sie","ihr"],["es","es","ihm"],["wir","uns","uns"],["ihr","euch","euch"],["sie / Sie","sie / Sie","ihnen / Ihnen"]];
 const CJ=[["ich","gebe","empfehle","biete … an"],["du","gibst","empfiehlst","bietest … an"],["er / sie / es","gibt","empfiehlt","bietet … an"],["wir","geben","empfehlen","bieten … an"],["ihr","gebt","empfehlt","bietet … an"],["sie / Sie","geben","empfehlen","bieten … an"]];
 const tips={
 ar:["<b>الفكرة:</b> <b>شخص</b> يأخذ الشيء ← [[Dativ (Wem?)]]<br><b>شيء</b> ← [[Akkusativ (Was?)]]<br>[[Ich schenke meiner Freundin ein Buch.]]",
 "<b>[[Partizip II]]:</b> كل هذه الأفعال تأخذ [[haben]] في الماضي:<br>[[Ich habe meiner Freundin ein Buch geschenkt.]]",
 "<b>[[Dativ]] الجمع</b> يأخذ [[-n]] في آخر الاسم، إلّا إذا كان ينتهي بـ [[-n]] أو [[-s]]:<br>[[die Kinder → den Kindern]]<br>[[Wir kaufen den Kindern Eis.]]",
 "<b>من كتابك:</b> هذه الأفعال تأتي مع [[Dativ + Akkusativ]]:<br>[[schenken, kaufen, bringen, geben, zeigen, wünschen, leihen]]<br>ويمكن أحيانًا حذف الشخص (Dativ) إذا لم يكن مهمًّا: [[Ich kaufe ein Buch.]]",
 "<b>تصحيح جملة دفترك:</b><br>✗ [[Ich schenke meinen Freund einen Blumen.]]<br>✓ [[Ich schenke meinem Freund Blumen.]]<br>[[Freund]] هنا [[Dativ]] ← [[meinem]]، و[[Blumen]] جمع ← بدون [[einen]]. أو: [[eine Blume]].",
 "<b>اسم ← ضمير:</b><br>[[meiner Freundin → ihr]]<br>[[meinem Freund → ihm]]<br>[[dem Kind → ihm]]<br>[[den Kindern → ihnen]]"],
 fr:["<b>L'idée :</b> avec ces verbes, il y a une <b>personne</b> qui reçoit → [[datif]] (Wem?), et une <b>chose</b> → [[accusatif]] (Was?) : [[Ich schenke meiner Freundin ein Buch.]]",
 "<b>Partizip II :</b> tous ces verbes forment le passé composé (Perfekt) avec [[haben]] : [[Ich habe meiner Freundin ein Buch geschenkt.]]",
 "<b>Le datif pluriel</b> ajoute [[-n]] au nom, sauf s'il finit déjà par [[-n]] ou [[-s]] : [[die Kinder]] → [[den Kindern]] : [[Wir kaufen den Kindern Eis.]]",
 "<b>D'après ton livre :</b> schenken, kaufen, bringen, geben, zeigen, wünschen, leihen → avec [[datif + accusatif]]. On peut parfois omettre la personne (datif) : [[Ich kaufe ein Buch.]]",
 "<b>Correction de la phrase de ton cahier :</b> [[Ich schenke meinen Freund einen Blumen.]] ✗ → [[Ich schenke meinem Freund Blumen.]] ✓ — [[Freund]] est au datif → [[meinem]], et [[Blumen]] est un pluriel → pas de [[einen]] (ou : [[eine Blume]]).",
 "<b>Nom → pronom :</b> meiner Freundin → [[ihr]] · meinem Freund → [[ihm]] · dem Kind → [[ihm]] · den Kindern → [[ihnen]]."],
 en:["<b>The idea:</b> with these verbs there is a <b>person</b> who receives → [[dative]] (Wem?), and a <b>thing</b> → [[accusative]] (Was?): [[Ich schenke meiner Freundin ein Buch.]]",
 "<b>Partizip II:</b> all these verbs form the past (Perfekt) with [[haben]]: [[Ich habe meiner Freundin ein Buch geschenkt.]]",
 "<b>The dative plural</b> adds [[-n]] to the noun, unless it already ends in [[-n]] or [[-s]]: [[die Kinder]] → [[den Kindern]]: [[Wir kaufen den Kindern Eis.]]",
 "<b>From your book:</b> schenken, kaufen, bringen, geben, zeigen, wünschen, leihen → with [[dative + accusative]]. The person (dative) can sometimes be left out: [[Ich kaufe ein Buch.]]",
 "<b>Correcting your notebook sentence:</b> [[Ich schenke meinen Freund einen Blumen.]] ✗ → [[Ich schenke meinem Freund Blumen.]] ✓ — [[Freund]] is dative here → [[meinem]], and [[Blumen]] is plural → no [[einen]] (or: [[eine Blume]]).",
 "<b>Noun → pronoun:</b> meiner Freundin → [[ihr]] · meinem Freund → [[ihm]] · dem Kind → [[ihm]] · den Kindern → [[ihnen]]."]}[lang];
 const ol=lang==="ar"?X.o.map(s=>H.de(s)):X.o;
 return `<div class="tables">
<div class="tb"><h3${D}>${H.esc(X.f)}<small><bdi dir="ltr">Wer? + Verb + Wem? + Was?</bdi></small></h3>
<table class="kt"><tbody><tr><td class="deu"><b>Nominativ</b></td><td class="tr">${H.esc(X.who)}</td></tr><tr><td class="deu"><span class="art">Dativ</span></td><td class="tr">${H.esc(X.whom)}</td></tr><tr><td class="deu"><span class="e">Akkusativ</span></td><td class="tr">${H.esc(X.what)}</td></tr></tbody></table>
<ul class="exl">${EX.map(r=>`<li>${mk(r[0])}</li>`).join("")}</ul></div>
<div class="tb"><h3${D}>${H.esc(X.verbs)}</h3><ul class="exl vlist">${fam(1)}${fam(2)}${fam(3)}</ul></div>
<div class="tb"><h3${D}>${H.esc(X.dat)}</h3><table class="tight"><thead><tr><th></th><th>der</th><th>ein</th><th>mein</th></tr></thead><tbody>${DTB.map(r=>`<tr><td class="g">${H.esc(r[0])}</td><td><span class="e">${H.esc(r[1])}</span></td><td><span class="e">${H.esc(r[2])}</span></td><td><span class="e">${H.esc(r[3])}</span></td></tr>`).join("")}</tbody></table></div>
<div class="tb"><h3${D}>${H.esc(X.pro)}</h3><table class="tight"><thead><tr><th>Nom.</th><th>Akk.</th><th>Dat.</th></tr></thead><tbody>${PRO.map(r=>`<tr><td class="g">${H.esc(r[0])}</td><td>${H.esc(r[1])}</td><td><span class="e">${H.esc(r[2])}</span></td></tr>`).join("")}</tbody></table></div>
<div class="tb"><h3${D}>${H.esc(X.order)}</h3><ol class="steps"${lang==="ar"?' dir="rtl"':""}>${ol.map(s=>`<li>${s}</li>`).join("")}</ol></div>
<div class="tb"><h3${D}>${H.esc(X.pres)}</h3><ul class="exl"${lang==="ar"?' dir="rtl" style="direction:rtl;text-align:right;font-family:Cairo,sans-serif;font-size:15px"':""}>${X.pn.map(t=>`<li>${lang==="ar"?H.de(t):H.esc(t)}</li>`).join("")}</ul><table class="tight"><thead><tr><th></th><th>geben</th><th>empfehlen</th><th>anbieten</th></tr></thead><tbody>${CJ.map(r=>`<tr><td class="g">${H.esc(r[0])}</td><td>${H.esc(r[1])}</td><td>${H.esc(r[2])}</td><td>${H.esc(r[3])}</td></tr>`).join("")}</tbody></table></div>
</div>
<ul class="tips">${tips.map(s=>`<li>${H.de(s)}</li>`).join("")}</ul>`;
},
levels:[
{name:{ar:"أيّ فعل؟",fr:"Quel verbe ?",en:"Which verb?"},task:{ar:"اختر الفعل المناسب للمعنى",fr:"Choisis le verbe qui convient au sens",en:"Choose the verb that fits the meaning"},word:1,trAfter:1,q:[
S("Kannst du mir 10 Euro ___? Ich gebe sie dir morgen zurück.","leihen",MEAN("leihen"),"",["leihen","schenken","verkaufen","zeigen"]),
S("Zum Geburtstag möchte ich meiner Mutter Blumen ___.","schenken",MEAN("schenken"),"",["schenken","leihen","erklären","wünschen"]),
S("Kannst du mir bitte den Weg zum Bahnhof ___?","zeigen",MEAN("zeigen"),"",["zeigen","erzählen","schenken","leihen"]),
S("Der Lehrer will uns die Regel noch einmal ___.","erklären",MEAN("erklären"),"",["erklären","schenken","leihen","verkaufen"]),
S("Opa, kannst du uns eine Geschichte ___?","erzählen",MEAN("erzählen"),"",["erzählen","schenken","verkaufen","leihen"]),
S("Ich ___ dir viel Glück bei der Prüfung!","wünsche",MEAN("wünschen"),"",["wünsche","leihe","verkaufe","zeige"]),
S("Ich brauche mein Buch. Kannst du es mir morgen ___?","zurückgeben",MEAN("zurückgeben"),"",["zurückgeben","schenken","erzählen","wünschen"]),
S("Können Sie mir ein gutes Restaurant ___?","empfehlen",MEAN("empfehlen"),"",["empfehlen","leihen","schenken","verkaufen"]),
S("Ich ___ dir morgen eine E-Mail mit den Fotos.","schicke",MEAN("schicken"),"",["schicke","erzähle","leihe","wünsche"]),
S("Mein Nachbar will mir sein altes Auto für 2000 Euro ___.","verkaufen",MEAN("verkaufen"),"",["verkaufen","schenken","empfehlen","erzählen"]),
S("Was soll ich dir zur Party ___? Einen Salat?","mitbringen",MEAN("mitbringen"),"",["mitbringen","erzählen","erklären","wünschen"]),
S("Die Gastgeberin ___ uns Kaffee und Kuchen an.","bietet",MEAN("anbieten"),"",["bietet","schenkt","leiht","erzählt"]),
S("Kannst du mir bitte das Salz ___?","geben",MEAN("geben"),"",["geben","erzählen","erklären","wünschen"])]},
{name:{ar:"التصريف في المضارع",fr:"Le présent",en:"Present tense"},task:{ar:"اختر الشكل الصحيح للفعل (المصدر في التلميح)",fr:"Choisis la bonne forme du verbe (l'infinitif est dans l'indice)",en:"Choose the correct verb form (the infinitive is in the hint)"},word:1,q:[
S("Ich ___ dir mein Handy.","gebe",PR.gebe,"geben",["gebe","gibst","gibt","gebt"]),
S("Du ___ mir immer gute Tipps.","gibst",PR.gibst,"geben",["gibst","gebst","gibt","gebe"]),
S("Er ___ seiner Frau Blumen.","schenkt",PR.t,"schenken",["schenkt","schenkst","schenke","schenken"]),
S("Was ___ du deiner Freundin zum Geburtstag?","schenkst",PR.st,"schenken",["schenkst","schenkt","schenke","schenken"]),
S("Der Arzt ___ mir eine Pause.","empfiehlt",PR.emp,"empfehlen",["empfiehlt","empfehlt","empfehle","empfiehl"]),
S("Du ___ mir dein Fahrrad, oder?","leihst",PR.st,"leihen",["leihst","leiht","leihe","leihen"]),
S("Die Mutter ___ ihrem Sohn ein Eis.","kauft",PR.t,"kaufen",["kauft","kaufst","kaufe","kaufen"]),
S("Wir ___ euch die Stadt.","zeigen",PR.en,"zeigen",["zeigen","zeigt","zeige","zeigst"]),
S("Ihr ___ uns eine Postkarte.","schickt",PR.ihr,"schicken",["schickt","schicken","schickst","schicke"]),
S("Die Kellnerin ___ uns Tee an.","bietet",PR.an,"anbieten",["bietet","biete","bieten","bietest"]),
S("Du ___ mir das Geld morgen zurück.","gibst",PR.zur,"zurückgeben",["gibst","gebst","gibt","geben"]),
S("Ich ___ dir alles Gute!","wünsche",PR.e,"wünschen",["wünsche","wünschst","wünscht","wünschen"]),
S("Der Lehrer ___ uns die Grammatik.","erklärt",PR.t,"erklären",["erklärt","erklärst","erkläre","erklären"]),
S("Er ___ mir jeden Morgen die Zeitung.","bringt",PR.t,"bringen",["bringt","bringst","bringe","bringen"])]},
{name:"Partizip II",task:{ar:"اختر Partizip II الصحيح (المصدر في التلميح)",fr:"Choisis le bon Partizip II (l'infinitif est dans l'indice)",en:"Choose the correct Partizip II (the infinitive is in the hint)"},word:1,q:[
S("Ich habe meiner Freundin ein Buch ___.","geschenkt",PT.reg("schenken","geschenkt"),"schenken",["geschenkt","geschenken","schenkt","gegeschenkt"]),
S("Er hat mir sein Fahrrad ___.","geliehen",PT.irr("leihen","geliehen"),"leihen",["geliehen","geleiht","gelieht","leiht"]),
S("Wir haben den Kindern Eis ___.","gekauft",PT.reg("kaufen","gekauft"),"kaufen",["gekauft","gekaufen","kauft","gekäuft"]),
S("Sie hat ihrer Mutter Blumen ___.","gebracht",PT.irr("bringen","gebracht"),"bringen",["gebracht","gebringt","gebrungen","bringt"]),
S("Hast du ihm das Foto ___?","gezeigt",PT.reg("zeigen","gezeigt"),"zeigen",["gezeigt","gezeigen","zeigt","gezeiget"]),
S("Der Lehrer hat uns die Regel ___.","erklärt",PT.nog("erklären","erklärt","er"),"erklären",["erklärt","geerklärt","erklären","erklärte"]),
S("Ich habe dir eine E-Mail ___.","geschickt",PT.reg("schicken","geschickt"),"schicken",["geschickt","geschicken","schickt","geschickte"]),
S("Opa hat den Kindern eine Geschichte ___.","erzählt",PT.nog("erzählen","erzählt","er"),"erzählen",["erzählt","geerzählt","erzählen","erzählte"]),
S("Er hat mir das Buch ___.","zurückgegeben",PT.sepI("zurückgeben","zurückgegeben","zurück","geben","gegeben"),"zurückgeben",["zurückgegeben","gezurückgeben","zurückgegebt","zurückgibt"]),
S("Der Kellner hat uns den Fisch ___.","empfohlen",PT.emp(),"empfehlen",["empfohlen","empfehlt","geempfohlen","empfiehlt"]),
S("Sie hat uns Kaffee ___.","angeboten",PT.sepI("anbieten","angeboten","an","bieten","geboten"),"anbieten",["angeboten","angebietet","geanbieten","anbietet"]),
S("Wir haben dir alles Gute ___.","gewünscht",PT.reg("wünschen","gewünscht"),"wünschen",["gewünscht","gewunschen","wünscht","gewünschen"]),
S("Er hat mir sein Auto ___.","verkauft",PT.nog("verkaufen","verkauft","ver"),"verkaufen",["verkauft","geverkauft","verkaufen","verkäuft"]),
S("Hast du ihr die Wahrheit ___?","gesagt",PT.reg("sagen","gesagt"),"sagen",["gesagt","gesagen","sagt","gesagte"]),
S("Sie hat ihrem Bruder einen Brief ___.","geschrieben",PT.irr("schreiben","geschrieben"),"schreiben",["geschrieben","geschreibt","geschriebt","schreibt"]),
S("Er hat uns einen Kuchen ___.","mitgebracht",PT.sepI("mitbringen","mitgebracht","mit","bringen","gebracht"),"mitbringen",["mitgebracht","gemitbracht","mitgebringt","mitbringt"]),
S("Ich habe ihm meine Telefonnummer ___.","gegeben",PT.irr("geben","gegeben"),"geben",["gegeben","gegebt","gegibt","gibt"])]},
{name:{ar:"لمن؟ ← Dativ",fr:"Wem ? → datif",en:"Wem? → dative"},task:{ar:"الشخص الذي يأخذ ← Dativ. اختر الشكل الصحيح (الكلمة في التلميح)",fr:"La personne qui reçoit → datif. Choisis la bonne forme (le mot est dans l'indice)",en:"The person who receives → dative. Choose the correct form (the word is in the hint)"},word:1,q:[
S("Ich schenke ___ Freundin ein Buch.","meiner",DT.f("meine Freundin → meiner Freundin"),"meine Freundin",["meiner","meine","meinem","meinen"]),
S("Markus schenkt ___ Freundin Karten.","seiner",DT.f("seine Freundin → seiner Freundin"),"seine Freundin",["seiner","seine","seinem","seinen"]),
S("Mascha schenkt ___ besten Freund ein Fotobuch.","ihrem",DT.m("ihr bester Freund → ihrem besten Freund"),"ihr bester Freund",["ihrem","ihren","ihrer","ihr"]),
S("Ich schenke ___ Freund Blumen.","meinem",DT.m("mein Freund → meinem Freund"),"mein Freund",["meinem","meinen","meiner","mein"]),
S("Wir kaufen ___ Kindern Eis.","den",DT.p("die Kinder → den Kindern"),"die Kinder",["den","die","dem","der"]),
S("Er zeigt ___ Frau den Weg.","der",DT.f("die Frau → der Frau"),"die Frau",["der","die","dem","den"]),
S("Sie bringt ___ Kind die Milch.","dem",DT.n("das Kind → dem Kind"),"das Kind",["dem","das","den","der"]),
S("Ich leihe ___ Bruder mein Auto.","meinem",DT.m("mein Bruder → meinem Bruder"),"mein Bruder",["meinem","meinen","meiner","mein"]),
S("Der Kellner bringt ___ Gast die Rechnung.","dem",DT.m("der Gast → dem Gast"),"der Gast",["dem","den","der","das"]),
S("Wir wünschen ___ Lehrerin schöne Ferien.","unserer",DT.f("unsere Lehrerin → unserer Lehrerin"),"unsere Lehrerin",["unserer","unsere","unserem","unseren"]),
S("Erklärst du ___ Schwester die Aufgabe?","deiner",DT.f("deine Schwester → deiner Schwester"),"deine Schwester",["deiner","deine","deinem","deinen"]),
S("Ich schicke ___ Eltern ein Foto.","meinen",DT.p("meine Eltern → meinen Eltern"),"meine Eltern",["meinen","meine","meinem","meiner"]),
S("Sie erzählt ___ Kind eine Geschichte.","ihrem",DT.n("ihr Kind → ihrem Kind"),"ihr Kind",["ihrem","ihren","ihrer","ihr"])]},
{name:{ar:"ماذا؟ ← Akkusativ",fr:"Was ? → accusatif",en:"Was? → accusative"},task:{ar:"الشيء ← Akkusativ. اختر الشكل الصحيح (الكلمة في التلميح)",fr:"La chose → accusatif. Choisis la bonne forme (le mot est dans l'indice)",en:"The thing → accusative. Choose the correct form (the word is in the hint)"},word:1,q:[
S("Ich schenke meiner Freundin ___ Buch.","ein",AK.o("ein Buch → ein Buch"),"ein Buch",["ein","einen","einem","eine"]),
S("Ich backe meinem Freund ___ Kuchen.","einen",AK.m("ein Kuchen → einen Kuchen"),"ein Kuchen",["einen","ein","einem","einer"]),
S("Er kauft seiner Frau ___ Ring.","einen",AK.m("ein Ring → einen Ring"),"ein Ring",["einen","ein","einem","eine"]),
S("Sie zeigt mir ___ Foto.","ihr",AK.o("ihr Foto → ihr Foto"),"ihr Foto",["ihr","ihren","ihrem","ihre"]),
S("Kannst du mir ___ Stift leihen?","deinen",AK.m("dein Stift → deinen Stift"),"dein Stift",["deinen","dein","deinem","deine"]),
S("Der Arzt empfiehlt ihm ___ Pause.","eine",AK.o("eine Pause → eine Pause"),"eine Pause",["eine","einen","einer","ein"]),
S("Ich schicke dir ___ Link.","den",AK.m("der Link → den Link"),"der Link",["den","der","dem","das"]),
S("Er gibt mir ___ Schlüssel zurück.","meinen",AK.m("mein Schlüssel → meinen Schlüssel"),"mein Schlüssel",["meinen","mein","meinem","meiner"]),
S("Wir wünschen euch ___ schönen Tag.","einen",AK.m("ein schöner Tag → einen schönen Tag"),"ein schöner Tag",["einen","ein","einem","eine"]),
S("Sie bietet uns ___ Kaffee an.","einen",AK.m("ein Kaffee → einen Kaffee"),"ein Kaffee",["einen","ein","einem","eine"]),
S("Ich erkläre dir ___ Aufgabe.","die",AK.o("die Aufgabe → die Aufgabe"),"die Aufgabe",["die","der","den","dem"])]},
{name:{ar:"اسم ← ضمير",fr:"Nom → pronom",en:"Noun → pronoun"},task:{ar:"ضع ضمير Dativ مكان الشخص",fr:"Remplace la personne par un pronom au datif",en:"Replace the person with a dative pronoun"},word:1,trAfter:1,q:[
S("Ich schenke meiner Freundin ein Buch. → Ich schenke ___ ein Buch.","ihr",PN.ihr("meiner Freundin"),"",["ihr","ihm","sie","ihnen"]),
S("Ich schenke meinem Freund Blumen. → Ich schenke ___ Blumen.","ihm",PN.ihm("meinem Freund"),"",["ihm","ihn","ihr","ihnen"]),
S("Wir kaufen den Kindern Eis. → Wir kaufen ___ Eis.","ihnen",PN.ihnen("den Kindern"),"",["ihnen","ihm","sie","ihr"]),
S("Sie bringt dem Kind die Milch. → Sie bringt ___ die Milch.","ihm",PN.ihmN("dem Kind"),"",["ihm","es","ihr","ihnen"]),
S("Er zeigt Anna und mir die Stadt. → Er zeigt ___ die Stadt.","uns",PN.uns("Anna und mir"),"",["uns","wir","euch","ihnen"]),
S("Ich gebe Frau Klein den Schlüssel. → Ich gebe ___ den Schlüssel.","ihr",PN.ihr("Frau Klein"),"",["ihr","Ihnen","sie","ihm"]),
S("Ich bringe Herrn Weber den Kaffee. → Ich bringe ___ den Kaffee.","ihm",PN.ihm("Herrn Weber"),"",["ihm","ihn","Ihnen","ihr"]),
S("Wir schicken unseren Großeltern eine Karte. → Wir schicken ___ eine Karte.","ihnen",PN.ihnen("unseren Großeltern"),"",["ihnen","sie","ihm","uns"]),
S("Er erklärt seiner Schwester die Aufgabe. → Er erklärt ___ die Aufgabe.","ihr",PN.ihr("seiner Schwester"),"",["ihr","sie","ihm","ihnen"]),
S("Sie bringt ihrem Vater einen Tee. → Sie bringt ___ einen Tee.","ihm",PN.ihm("ihrem Vater"),"",["ihm","ihn","ihr","er"])]},
{name:{ar:"ابنِ الجملة",fr:"Construis la phrase",en:"Build the sentence"},task:{ar:"اختر الجملة الصحيحة: Dativ للشخص، Akkusativ للشيء",fr:"Choisis la bonne phrase : datif pour la personne, accusatif pour la chose",en:"Choose the correct sentence: dative for the person, accusative for the thing"},word:1,q:[
S("ich · schenken · meine Freundin · ein Buch → ___","Ich schenke meiner Freundin ein Buch.",T3("meine Freundin ← meiner Freundin (Dativ)، وein Buch يبقى (Akkusativ محايد).","meine Freundin → meiner Freundin (datif), ein Buch ne change pas (accusatif neutre).","meine Freundin → meiner Freundin (dative); ein Buch stays (neuter accusative)."),"",["Ich schenke meiner Freundin ein Buch.","Ich schenke meine Freundin ein Buch.","Ich schenke meiner Freundin einen Buch.","Ich schenke meinem Freundin ein Buch."]),
S("ich · schenken · mein Freund · Blumen → ___","Ich schenke meinem Freund Blumen.",T3("mein Freund ← meinem Freund (Dativ)، وBlumen جمع ← بدون أداة.","mein Freund → meinem Freund (datif), et Blumen est un pluriel → sans article.","mein Freund → meinem Freund (dative), and Blumen is plural → no article."),"",["Ich schenke meinem Freund Blumen.","Ich schenke meinen Freund einen Blumen.","Ich schenke meinem Freund einen Blumen.","Ich schenke meinen Freund Blumen."]),
S("er · geben · das Kind · ein Apfel → ___","Er gibt dem Kind einen Apfel.",T3("das Kind ← dem Kind (Dativ)، ein Apfel ← einen Apfel (Akkusativ مذكّر)، geben ← er gibt.","das Kind → dem Kind (datif), ein Apfel → einen Apfel (accusatif masculin), geben → er gibt.","das Kind → dem Kind (dative), ein Apfel → einen Apfel (masculine accusative), geben → er gibt."),"",["Er gibt dem Kind einen Apfel.","Er gibt das Kind einen Apfel.","Er gibt dem Kind ein Apfel.","Er gebt dem Kind einen Apfel."]),
S("sie (Sg.) · zeigen · die Touristen · der Weg → ___","Sie zeigt den Touristen den Weg.",T3("die Touristen (جمع) ← den Touristen (Dativ)، der Weg ← den Weg (Akkusativ).","die Touristen (pluriel) → den Touristen (datif), der Weg → den Weg (accusatif).","die Touristen (plural) → den Touristen (dative), der Weg → den Weg (accusative)."),"",["Sie zeigt den Touristen den Weg.","Sie zeigt die Touristen den Weg.","Sie zeigt den Touristen der Weg.","Sie zeigt der Touristen den Weg."]),
S("ich · leihen · du · mein Auto → ___","Ich leihe dir mein Auto.",T3("du ← dir (Dativ)، mein Auto يبقى (Akkusativ محايد).","du → dir (datif), mein Auto ne change pas (accusatif neutre).","du → dir (dative); mein Auto stays (neuter accusative)."),"",["Ich leihe dir mein Auto.","Ich leihe dich mein Auto.","Ich leihe dir meinen Auto.","Ich leihe du mein Auto."]),
S("ich · geben · er · es (das Buch) → ___","Ich gebe es ihm.",T3("ضميران ← Akkusativ أوّلًا (es) ثم Dativ (ihm).","Deux pronoms → d'abord l'accusatif (es), puis le datif (ihm).","Two pronouns → accusative first (es), then dative (ihm)."),"",["Ich gebe es ihm.","Ich gebe ihm es.","Ich gebe es ihn.","Ich gebe er es."]),
S("ich · schenken · meine Mutter · es (das Bild) → ___","Ich schenke es meiner Mutter.",T3("الضمير يأتي أوّلًا: es ثم meiner Mutter.","Le pronom vient d'abord : es, puis meiner Mutter.","The pronoun comes first: es, then meiner Mutter."),"",["Ich schenke es meiner Mutter.","Ich schenke meiner Mutter es.","Ich schenke es meine Mutter.","Ich schenke sie es."]),
S("wir · schicken · unsere Oma · eine Karte → ___","Wir schicken unserer Oma eine Karte.",T3("unsere Oma ← unserer Oma (Dativ)، eine Karte تبقى (Akkusativ مؤنث).","unsere Oma → unserer Oma (datif), eine Karte ne change pas (accusatif féminin).","unsere Oma → unserer Oma (dative); eine Karte stays (feminine accusative)."),"",["Wir schicken unserer Oma eine Karte.","Wir schicken unsere Oma eine Karte.","Wir schicken unserer Oma einer Karte.","Wir schickt unserer Oma eine Karte."]),
S("ich · schenken (Perfekt) · sie (Sg.) · ein Buch → ___","Ich habe ihr ein Buch geschenkt.",T3("Perfekt: habe … geschenkt، وsie (لمن؟) ← ihr.","Perfekt : habe … geschenkt, et sie (à qui ?) → ihr.","Perfekt: habe … geschenkt, and sie (to whom?) → ihr."),"",["Ich habe ihr ein Buch geschenkt.","Ich habe ihr ein Buch schenken.","Ich habe geschenkt ihr ein Buch.","Ich bin ihr ein Buch geschenkt."]),
S("sie (Sg.) · erklären · ich · die Regel → ___","Sie erklärt mir die Regel.",T3("ich ← mir (Dativ)، die Regel تبقى (Akkusativ).","ich → mir (datif), die Regel ne change pas (accusatif).","ich → mir (dative); die Regel stays (accusative)."),"",["Sie erklärt mir die Regel.","Sie erklärt mich die Regel.","Sie erklärt mir der Regel.","Sie erklärt ich die Regel."])]},
{name:{ar:"كتابة",fr:"Écriture",en:"Writing"},task:{ar:"اكتب الكلمة الناقصة (التلميح تحت الجملة)",fr:"Écris le mot qui manque (indice sous la phrase)",en:"Type the missing word (hint under the sentence)"},w:1,q:[
S("Ich habe meiner Freundin ein Buch ___.","geschenkt",PT.reg("schenken","geschenkt"),"schenken → Partizip II"),
S("Er hat mir 20 Euro ___.","geliehen",PT.irr("leihen","geliehen"),"leihen → Partizip II"),
S("Der Lehrer hat uns alles ___.","erklärt",PT.nog("erklären","erklärt","er"),"erklären → Partizip II"),
S("Hast du ihm das Geld ___?","zurückgegeben",PT.sepI("zurückgeben","zurückgegeben","zurück","geben","gegeben"),"zurückgeben → Partizip II"),
S("Wir haben euch eine Karte ___.","geschickt",PT.reg("schicken","geschickt"),"schicken → Partizip II"),
S("Sie hat ihrer Mutter Blumen ___.","gebracht",PT.irr("bringen","gebracht"),"bringen → Partizip II"),
S("Der Kellner hat uns den Fisch ___.","empfohlen",PT.emp(),"empfehlen → Partizip II"),
S("Ich schenke ___ Vater eine Uhr.","meinem",DT.m("mein Vater → meinem Vater"),"mein Vater → Dativ"),
S("Er gibt ___ Kindern Schokolade.","den",DT.p("die Kinder → den Kindern"),"die Kinder → Dativ"),
S("Gib ___ bitte das Buch!","mir",T3("ich ← mir (Dativ).","ich → mir (datif).","ich → mir (dative)."),"ich → Dativ"),
S("Wir wünschen ___ frohe Weihnachten.","euch",T3("ihr (أنتم) ← euch (Dativ).","ihr (vous) → euch (datif).","ihr (you, plural) → euch (dative)."),"ihr → Dativ"),
S("Was hast du deinem Bruder zum Geburtstag ___?","geschenkt",PT.reg("schenken","geschenkt"),"schenken → Partizip II")]},
{name:{ar:"صحيح أم خطأ؟",fr:"Vrai ou faux ?",en:"Right or wrong?"},task:{ar:"هل الجملة صحيحة؟",fr:"Cette phrase est-elle correcte ?",en:"Is this sentence correct?"},o:["R","W"],word:1,tf:1,q:[
S("Ich schenke meiner Freundin ein Buch.","R",T3("meiner Freundin (Dativ) + ein Buch (Akkusativ) ✓","meiner Freundin (datif) + ein Buch (accusatif) ✓","meiner Freundin (dative) + ein Buch (accusative) ✓")),
S("Ich schenke meinen Freund einen Blumen.","W",T3("الصحيح: Ich schenke meinem Freund Blumen — Freund هنا Dativ، وBlumen جمع بدون einen.","Correct : Ich schenke meinem Freund Blumen — Freund est au datif, et Blumen est un pluriel sans einen.","Correct: Ich schenke meinem Freund Blumen — Freund is dative, and Blumen is plural, without einen.")),
S("Ich schenke meinem Freund eine Blume.","R",T3("meinem Freund (Dativ) + eine Blume (Akkusativ مفرد) ✓","meinem Freund (datif) + eine Blume (accusatif singulier) ✓","meinem Freund (dative) + eine Blume (singular accusative) ✓")),
S("Er gibt das Kind einen Apfel.","W",T3("الصحيح: Er gibt dem Kind einen Apfel — das Kind ← dem Kind (Dativ).","Correct : Er gibt dem Kind einen Apfel — das Kind → dem Kind (datif).","Correct: Er gibt dem Kind einen Apfel — das Kind → dem Kind (dative).")),
S("Ich gebe es ihm.","R",T3("ضميران: Akkusativ (es) ثم Dativ (ihm) ✓","Deux pronoms : accusatif (es), puis datif (ihm) ✓","Two pronouns: accusative (es), then dative (ihm) ✓")),
S("Ich gebe ihm es.","W",T3("مع ضميرين يأتي Akkusativ أوّلًا: Ich gebe es ihm.","Avec deux pronoms, l'accusatif vient d'abord : Ich gebe es ihm.","With two pronouns, the accusative comes first: Ich gebe es ihm.")),
S("Sie hat mir ein Buch geschenkt.","R",T3("haben + Partizip II في الآخر ✓","haben + Partizip II à la fin ✓","haben + Partizip II at the end ✓")),
S("Sie hat mir ein Buch geschenken.","W",T3("Partizip II للفعل schenken هو geschenkt.","Le Partizip II de schenken est geschenkt.","The Partizip II of schenken is geschenkt.")),
S("Der Arzt empfehlt mir eine Pause.","W",T3("empfehlen: e ← ie مع er: Der Arzt empfiehlt mir eine Pause.","empfehlen : e → ie avec er : Der Arzt empfiehlt mir eine Pause.","empfehlen: e → ie with er: Der Arzt empfiehlt mir eine Pause.")),
S("Wir kaufen den Kindern Eis.","R",T3("Dativ الجمع: den Kindern ✓","Datif pluriel : den Kindern ✓","Dative plural: den Kindern ✓")),
S("Wir kaufen die Kindern Eis.","W",T3("Dativ الجمع: die ← den: Wir kaufen den Kindern Eis.","Datif pluriel : die → den : Wir kaufen den Kindern Eis.","Dative plural: die → den: Wir kaufen den Kindern Eis.")),
S("Er hat mir sein Fahrrad geleiht.","W",T3("leihen فعل شاذّ: Er hat mir sein Fahrrad geliehen.","leihen est irrégulier : Er hat mir sein Fahrrad geliehen.","leihen is irregular: Er hat mir sein Fahrrad geliehen.")),
S("Kannst du mir den Weg zeigen?","R",T3("mir (Dativ) + den Weg (Akkusativ) ✓","mir (datif) + den Weg (accusatif) ✓","mir (dative) + den Weg (accusative) ✓")),
S("Ich wünsche dich alles Gute!","W",T3("لمن؟ ← Dativ: Ich wünsche dir alles Gute!","À qui ? → datif : Ich wünsche dir alles Gute !","To whom? → dative: Ich wünsche dir alles Gute!"))]}
]
});

/* Translations of each exercise sentence (complete, correct form): ar | fr | en */
const G={
"Kannst du mir 10 Euro leihen? Ich gebe sie dir morgen zurück.":"هل يمكنك أن تُقرضني 10 يورو؟ سأُرجعها لك غدًا. | Tu peux me prêter 10 euros ? Je te les rends demain. | Can you lend me 10 euros? I'll give them back to you tomorrow.",
"Zum Geburtstag möchte ich meiner Mutter Blumen schenken.":"أريد أن أُهدي أمّي أزهارًا في عيد ميلادها. | Pour son anniversaire, je voudrais offrir des fleurs à ma mère. | For her birthday I'd like to give my mother flowers.",
"Kannst du mir bitte den Weg zum Bahnhof zeigen?":"هل يمكنك من فضلك أن تدلّني على الطريق إلى محطة القطار؟ | Tu peux me montrer le chemin de la gare, s'il te plaît ? | Can you show me the way to the station, please?",
"Der Lehrer will uns die Regel noch einmal erklären.":"المعلّم يريد أن يشرح لنا القاعدة مرّة أخرى. | Le professeur veut nous expliquer la règle encore une fois. | The teacher wants to explain the rule to us once more.",
"Opa, kannst du uns eine Geschichte erzählen?":"جدّي، هل يمكنك أن تحكي لنا قصة؟ | Papi, tu peux nous raconter une histoire ? | Grandad, can you tell us a story?",
"Ich wünsche dir viel Glück bei der Prüfung!":"أتمنّى لك حظًّا سعيدًا في الامتحان! | Je te souhaite bonne chance pour l'examen ! | I wish you good luck in the exam!",
"Ich brauche mein Buch. Kannst du es mir morgen zurückgeben?":"أحتاج كتابي. هل يمكنك أن تُرجعه لي غدًا؟ | J'ai besoin de mon livre. Tu peux me le rendre demain ? | I need my book. Can you give it back to me tomorrow?",
"Können Sie mir ein gutes Restaurant empfehlen?":"هل يمكنك أن تنصحني بمطعم جيّد؟ | Pouvez-vous me recommander un bon restaurant ? | Can you recommend a good restaurant to me?",
"Ich schicke dir morgen eine E-Mail mit den Fotos.":"سأرسل لك غدًا بريدًا إلكترونيًّا فيه الصور. | Je t'envoie demain un e-mail avec les photos. | I'll send you an email with the photos tomorrow.",
"Mein Nachbar will mir sein altes Auto für 2000 Euro verkaufen.":"جاري يريد أن يبيعني سيارته القديمة بـ 2000 يورو. | Mon voisin veut me vendre sa vieille voiture pour 2000 euros. | My neighbour wants to sell me his old car for 2,000 euros.",
"Was soll ich dir zur Party mitbringen? Einen Salat?":"ماذا أُحضِر لك معي إلى الحفلة؟ سلطة؟ | Qu'est-ce que je t'apporte pour la fête ? Une salade ? | What should I bring you for the party? A salad?",
"Die Gastgeberin bietet uns Kaffee und Kuchen an.":"المضيفة تقدّم لنا قهوة وكعكًا. | L'hôtesse nous propose du café et du gâteau. | The hostess offers us coffee and cake.",
"Kannst du mir bitte das Salz geben?":"هل يمكنك من فضلك أن تعطيني الملح؟ | Tu peux me donner le sel, s'il te plaît ? | Can you give me the salt, please?",
"Ich gebe dir mein Handy.":"أعطيك هاتفي. | Je te donne mon portable. | I'm giving you my phone.",
"Du gibst mir immer gute Tipps.":"أنت تعطيني دائمًا نصائح جيّدة. | Tu me donnes toujours de bons conseils. | You always give me good tips.",
"Er schenkt seiner Frau Blumen.":"يُهدي زوجته أزهارًا. | Il offre des fleurs à sa femme. | He gives his wife flowers.",
"Was schenkst du deiner Freundin zum Geburtstag?":"ماذا ستُهدي صديقتك في عيد ميلادها؟ | Qu'est-ce que tu offres à ton amie pour son anniversaire ? | What are you giving your friend for her birthday?",
"Der Arzt empfiehlt mir eine Pause.":"الطبيب ينصحني بأخذ استراحة. | Le médecin me recommande une pause. | The doctor advises me to take a break.",
"Du leihst mir dein Fahrrad, oder?":"ستُعيرني درّاجتك، صحيح؟ | Tu me prêtes ton vélo, d'accord ? | You'll lend me your bike, won't you?",
"Die Mutter kauft ihrem Sohn ein Eis.":"الأم تشتري لابنها مثلّجات. | La mère achète une glace à son fils. | The mother buys her son an ice cream.",
"Wir zeigen euch die Stadt.":"سنُريكم المدينة. | Nous vous faisons visiter la ville. | We'll show you the town.",
"Ihr schickt uns eine Postkarte.":"أنتم ترسلون لنا بطاقة بريدية. | Vous nous envoyez une carte postale. | You send us a postcard.",
"Die Kellnerin bietet uns Tee an.":"النادلة تعرض علينا شايًا. | La serveuse nous propose du thé. | The waitress offers us tea.",
"Du gibst mir das Geld morgen zurück.":"ستُرجع لي المال غدًا. | Tu me rends l'argent demain. | You'll give me the money back tomorrow.",
"Ich wünsche dir alles Gute!":"أتمنّى لك كل الخير! | Je te souhaite plein de bonnes choses ! | I wish you all the best!",
"Der Lehrer erklärt uns die Grammatik.":"المعلّم يشرح لنا القواعد. | Le professeur nous explique la grammaire. | The teacher explains the grammar to us.",
"Er bringt mir jeden Morgen die Zeitung.":"يُحضِر لي الجريدة كل صباح. | Il m'apporte le journal tous les matins. | He brings me the newspaper every morning.",
"Ich habe meiner Freundin ein Buch geschenkt.":"أهديتُ صديقتي كتابًا. | J'ai offert un livre à mon amie. | I gave my friend a book.",
"Er hat mir sein Fahrrad geliehen.":"أعارني درّاجته. | Il m'a prêté son vélo. | He lent me his bike.",
"Wir haben den Kindern Eis gekauft.":"اشترينا للأطفال مثلّجات. | Nous avons acheté des glaces aux enfants. | We bought the children ice cream.",
"Sie hat ihrer Mutter Blumen gebracht.":"أحضرت لأمّها أزهارًا. | Elle a apporté des fleurs à sa mère. | She brought her mother flowers.",
"Hast du ihm das Foto gezeigt?":"هل أريتَه الصورة؟ | Tu lui as montré la photo ? | Did you show him the photo?",
"Der Lehrer hat uns die Regel erklärt.":"شرح لنا المعلّم القاعدة. | Le professeur nous a expliqué la règle. | The teacher explained the rule to us.",
"Ich habe dir eine E-Mail geschickt.":"أرسلتُ لك بريدًا إلكترونيًّا. | Je t'ai envoyé un e-mail. | I sent you an email.",
"Opa hat den Kindern eine Geschichte erzählt.":"حكى الجدّ للأطفال قصة. | Papi a raconté une histoire aux enfants. | Grandad told the children a story.",
"Er hat mir das Buch zurückgegeben.":"أرجع لي الكتاب. | Il m'a rendu le livre. | He gave the book back to me.",
"Der Kellner hat uns den Fisch empfohlen.":"نصحنا النادل بالسمك. | Le serveur nous a recommandé le poisson. | The waiter recommended the fish to us.",
"Sie hat uns Kaffee angeboten.":"قدّمت لنا قهوة. | Elle nous a proposé du café. | She offered us coffee.",
"Wir haben dir alles Gute gewünscht.":"تمنّينا لك كل الخير. | Nous t'avons souhaité plein de bonnes choses. | We wished you all the best.",
"Er hat mir sein Auto verkauft.":"باعني سيارته. | Il m'a vendu sa voiture. | He sold me his car.",
"Hast du ihr die Wahrheit gesagt?":"هل قلتَ لها الحقيقة؟ | Tu lui as dit la vérité ? | Did you tell her the truth?",
"Sie hat ihrem Bruder einen Brief geschrieben.":"كتبت لأخيها رسالة. | Elle a écrit une lettre à son frère. | She wrote her brother a letter.",
"Er hat uns einen Kuchen mitgebracht.":"أحضر لنا معه كعكة. | Il nous a apporté un gâteau. | He brought us a cake.",
"Ich habe ihm meine Telefonnummer gegeben.":"أعطيته رقم هاتفي. | Je lui ai donné mon numéro de téléphone. | I gave him my phone number.",
"Markus schenkt seiner Freundin Karten.":"ماركوس يُهدي صديقته تذاكر. | Markus offre des billets à son amie. | Markus gives his friend tickets.",
"Mascha schenkt ihrem besten Freund ein Fotobuch.":"ماشا تُهدي أعزّ أصدقائها ألبوم صور. | Mascha offre un livre photo à son meilleur ami. | Mascha gives her best friend a photo book.",
"Ich schenke meiner Freundin ein Buch.":"أُهدي صديقتي كتابًا. | J'offre un livre à mon amie. | I give my friend a book.",
"Ich schenke meinem Freund Blumen.":"أُهدي صديقي أزهارًا. | J'offre des fleurs à mon ami. | I give my friend flowers.",
"Wir kaufen den Kindern Eis.":"نشتري للأطفال مثلّجات. | Nous achetons des glaces aux enfants. | We buy the children ice cream.",
"Er zeigt der Frau den Weg.":"يدلّ المرأة على الطريق. | Il montre le chemin à la femme. | He shows the woman the way.",
"Sie bringt dem Kind die Milch.":"تُحضِر للطفل الحليب. | Elle apporte le lait à l'enfant. | She brings the child the milk.",
"Ich leihe meinem Bruder mein Auto.":"أُعير أخي سيارتي. | Je prête ma voiture à mon frère. | I lend my brother my car.",
"Der Kellner bringt dem Gast die Rechnung.":"النادل يُحضِر للزبون الفاتورة. | Le serveur apporte l'addition au client. | The waiter brings the guest the bill.",
"Wir wünschen unserer Lehrerin schöne Ferien.":"نتمنّى لمعلّمتنا عطلة سعيدة. | Nous souhaitons de bonnes vacances à notre professeure. | We wish our teacher nice holidays.",
"Erklärst du deiner Schwester die Aufgabe?":"هل تشرح لأختك التمرين؟ | Tu expliques l'exercice à ta sœur ? | Are you explaining the exercise to your sister?",
"Ich schicke meinen Eltern ein Foto.":"أرسل لوالديّ صورة. | J'envoie une photo à mes parents. | I'm sending my parents a photo.",
"Sie erzählt ihrem Kind eine Geschichte.":"تحكي لطفلها قصة. | Elle raconte une histoire à son enfant. | She tells her child a story.",
"Ich backe meinem Freund einen Kuchen.":"أخبز لصديقي كعكة. | Je fais un gâteau pour mon ami. | I'm baking my friend a cake.",
"Er kauft seiner Frau einen Ring.":"يشتري لزوجته خاتمًا. | Il achète une bague à sa femme. | He buys his wife a ring.",
"Sie zeigt mir ihr Foto.":"تُريني صورتها. | Elle me montre sa photo. | She shows me her photo.",
"Kannst du mir deinen Stift leihen?":"هل يمكنك أن تُعيرني قلمك؟ | Tu peux me prêter ton stylo ? | Can you lend me your pen?",
"Der Arzt empfiehlt ihm eine Pause.":"الطبيب ينصحه بأخذ استراحة. | Le médecin lui recommande une pause. | The doctor advises him to take a break.",
"Ich schicke dir den Link.":"أرسل لك الرابط. | Je t'envoie le lien. | I'll send you the link.",
"Er gibt mir meinen Schlüssel zurück.":"يُرجع لي مفتاحي. | Il me rend ma clé. | He gives me my key back.",
"Wir wünschen euch einen schönen Tag.":"نتمنّى لكم يومًا سعيدًا. | Nous vous souhaitons une bonne journée. | We wish you a nice day.",
"Sie bietet uns einen Kaffee an.":"تعرض علينا فنجان قهوة. | Elle nous propose un café. | She offers us a coffee.",
"Ich erkläre dir die Aufgabe.":"أشرح لك التمرين. | Je t'explique l'exercice. | I'll explain the exercise to you.",
"Ich schenke meiner Freundin ein Buch. → Ich schenke ihr ein Buch.":"أُهدي صديقتي كتابًا. ← أُهديها كتابًا. | J'offre un livre à mon amie. → Je lui offre un livre. | I give my friend a book. → I give her a book.",
"Ich schenke meinem Freund Blumen. → Ich schenke ihm Blumen.":"أُهدي صديقي أزهارًا. ← أُهديه أزهارًا. | J'offre des fleurs à mon ami. → Je lui offre des fleurs. | I give my friend flowers. → I give him flowers.",
"Wir kaufen den Kindern Eis. → Wir kaufen ihnen Eis.":"نشتري للأطفال مثلّجات. ← نشتري لهم مثلّجات. | Nous achetons des glaces aux enfants. → Nous leur achetons des glaces. | We buy the children ice cream. → We buy them ice cream.",
"Sie bringt dem Kind die Milch. → Sie bringt ihm die Milch.":"تُحضِر للطفل الحليب. ← تُحضِر له الحليب. | Elle apporte le lait à l'enfant. → Elle lui apporte le lait. | She brings the child the milk. → She brings him the milk.",
"Er zeigt Anna und mir die Stadt. → Er zeigt uns die Stadt.":"يُري آنا وإيّاي المدينة. ← يُرينا المدينة. | Il fait visiter la ville à Anna et à moi. → Il nous fait visiter la ville. | He shows Anna and me the town. → He shows us the town.",
"Ich gebe Frau Klein den Schlüssel. → Ich gebe ihr den Schlüssel.":"أعطي السيدة كلاين المفتاح. ← أعطيها المفتاح. | Je donne la clé à Mme Klein. → Je lui donne la clé. | I give Ms Klein the key. → I give her the key.",
"Ich bringe Herrn Weber den Kaffee. → Ich bringe ihm den Kaffee.":"أُحضِر للسيد فيبر القهوة. ← أُحضِر له القهوة. | J'apporte le café à M. Weber. → Je lui apporte le café. | I bring Mr Weber the coffee. → I bring him the coffee.",
"Wir schicken unseren Großeltern eine Karte. → Wir schicken ihnen eine Karte.":"نرسل لجدّينا بطاقة. ← نرسل لهما بطاقة. | Nous envoyons une carte à nos grands-parents. → Nous leur envoyons une carte. | We send our grandparents a card. → We send them a card.",
"Er erklärt seiner Schwester die Aufgabe. → Er erklärt ihr die Aufgabe.":"يشرح لأخته التمرين. ← يشرح لها التمرين. | Il explique l'exercice à sa sœur. → Il lui explique l'exercice. | He explains the exercise to his sister. → He explains the exercise to her.",
"Sie bringt ihrem Vater einen Tee. → Sie bringt ihm einen Tee.":"تُحضِر لأبيها شايًا. ← تُحضِر له شايًا. | Elle apporte un thé à son père. → Elle lui apporte un thé. | She brings her father a tea. → She brings him a tea.",
"ich · schenken · meine Freundin · ein Buch → Ich schenke meiner Freundin ein Buch.":"أُهدي صديقتي كتابًا. | J'offre un livre à mon amie. | I give my friend a book.",
"ich · schenken · mein Freund · Blumen → Ich schenke meinem Freund Blumen.":"أُهدي صديقي أزهارًا. | J'offre des fleurs à mon ami. | I give my friend flowers.",
"er · geben · das Kind · ein Apfel → Er gibt dem Kind einen Apfel.":"يعطي الطفل تفاحة. | Il donne une pomme à l'enfant. | He gives the child an apple.",
"sie (Sg.) · zeigen · die Touristen · der Weg → Sie zeigt den Touristen den Weg.":"تدلّ السيّاح على الطريق. | Elle montre le chemin aux touristes. | She shows the tourists the way.",
"ich · leihen · du · mein Auto → Ich leihe dir mein Auto.":"أُعيرك سيارتي. | Je te prête ma voiture. | I'll lend you my car.",
"ich · geben · er · es (das Buch) → Ich gebe es ihm.":"أعطيه إيّاه. | Je le lui donne. | I give it to him.",
"ich · schenken · meine Mutter · es (das Bild) → Ich schenke es meiner Mutter.":"أُهديها لأمّي. | Je l'offre à ma mère. | I give it to my mother.",
"wir · schicken · unsere Oma · eine Karte → Wir schicken unserer Oma eine Karte.":"نرسل لجدّتنا بطاقة. | Nous envoyons une carte à notre grand-mère. | We send our grandma a card.",
"ich · schenken (Perfekt) · sie (Sg.) · ein Buch → Ich habe ihr ein Buch geschenkt.":"أهديتُها كتابًا. | Je lui ai offert un livre. | I gave her a book.",
"sie (Sg.) · erklären · ich · die Regel → Sie erklärt mir die Regel.":"تشرح لي القاعدة. | Elle m'explique la règle. | She explains the rule to me.",
"Er hat mir 20 Euro geliehen.":"أقرضني 20 يورو. | Il m'a prêté 20 euros. | He lent me 20 euros.",
"Der Lehrer hat uns alles erklärt.":"شرح لنا المعلّم كل شيء. | Le professeur nous a tout expliqué. | The teacher explained everything to us.",
"Hast du ihm das Geld zurückgegeben?":"هل أرجعتَ له المال؟ | Tu lui as rendu l'argent ? | Did you give him the money back?",
"Wir haben euch eine Karte geschickt.":"أرسلنا لكم بطاقة. | Nous vous avons envoyé une carte. | We sent you a card.",
"Ich schenke meinem Vater eine Uhr.":"أُهدي أبي ساعة. | J'offre une montre à mon père. | I'm giving my father a watch.",
"Er gibt den Kindern Schokolade.":"يعطي الأطفال شوكولاتة. | Il donne du chocolat aux enfants. | He gives the children chocolate.",
"Gib mir bitte das Buch!":"أعطني الكتاب من فضلك! | Donne-moi le livre, s'il te plaît ! | Give me the book, please!",
"Wir wünschen euch frohe Weihnachten.":"نتمنّى لكم عيد ميلاد مجيدًا. | Nous vous souhaitons un joyeux Noël. | We wish you a merry Christmas.",
"Was hast du deinem Bruder zum Geburtstag geschenkt?":"ماذا أهديتَ أخاك في عيد ميلاده؟ | Qu'est-ce que tu as offert à ton frère pour son anniversaire ? | What did you give your brother for his birthday?",
"Ich schenke meinem Freund eine Blume.":"أُهدي صديقي زهرة. | J'offre une fleur à mon ami. | I give my friend a flower.",
"Er gibt dem Kind einen Apfel.":"يعطي الطفل تفاحة. | Il donne une pomme à l'enfant. | He gives the child an apple.",
"Ich gebe es ihm.":"أعطيه إيّاه. | Je le lui donne. | I give it to him.",
"Sie hat mir ein Buch geschenkt.":"أهدتني كتابًا. | Elle m'a offert un livre. | She gave me a book.",
"Kannst du mir den Weg zeigen?":"هل يمكنك أن تدلّني على الطريق؟ | Tu peux me montrer le chemin ? | Can you show me the way?"};
/* wrong sentences in the right/wrong level → meaning of their correct version */
const FIX={"Ich schenke meinen Freund einen Blumen.":"Ich schenke meinem Freund Blumen.","Er gibt das Kind einen Apfel.":"Er gibt dem Kind einen Apfel.","Ich gebe ihm es.":"Ich gebe es ihm.","Sie hat mir ein Buch geschenken.":"Sie hat mir ein Buch geschenkt.","Der Arzt empfehlt mir eine Pause.":"Der Arzt empfiehlt mir eine Pause.","Wir kaufen die Kindern Eis.":"Wir kaufen den Kindern Eis.","Er hat mir sein Fahrrad geleiht.":"Er hat mir sein Fahrrad geliehen.","Ich wünsche dich alles Gute!":"Ich wünsche dir alles Gute!"};
const L=window.LESSONS.find(x=>x.id==="dativakk");
L.levels.forEach(l=>l.q.forEach(q=>{let s=q[0].replace("___",String(q[1]).split("|")[0]);s=FIX[s]||s;const t=G[s];if(t){const p=t.split(" | ");q[7]={ar:p[0],fr:p[1],en:p[2]}}else console.warn("dativakk: no translation",s)}));
}
