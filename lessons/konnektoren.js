/* Lesson: Konnektoren — all the useful connectors, sorted by one question: where does the verb go?
   Part 1: Nebensatz — the conjugated verb goes to the END.
   Part 2: the verb stays in POSITION 2:
           2a Position 0 (ADUSO): the connector doesn't count → subject, then verb.
           2b Position 1: the connector takes first place → the verb comes right after.
   Part 3: same meaning, different order. Part 4: two-part connectors.
   Each question: [sentence, answer, explanation ar, fr, en, hint, options]
   An answer may list alternatives with "|": the first is shown, all are accepted. */
{
/* group: NS = Nebensatz (verb at the end), P0 = position 0, P1 = position 1, UZ = um … zu */
const K={
 weil:["NS","السبب (لأنّ)","la cause (parce que)","reason (because)"],
 da:["NS","السبب (بما أنّ)","la cause (comme, puisque)","reason (as, since)"],
 dass:["NS","المضمون (أنّ)","le contenu (que)","content (that)"],
 ob:["NS","سؤال نعم/لا غير مباشر (هل)","question oui/non indirecte (si)","indirect yes/no question (whether)"],
 wenn:["NS","الشرط، أو الزمن في الحاضر والمستقبل والتكرار (إذا / عندما / كلما)","condition, ou temps au présent, au futur, ou répété (si / quand / chaque fois que)","condition, or time in the present, future or repeated (if / when / whenever)"],
 falls:["NS","الشرط (في حال)","la condition (au cas où)","condition (in case)"],
 als:["NS","الزمن: مرة واحدة في الماضي (عندما)","le temps : une fois dans le passé (quand)","time: once, in the past (when)"],
 wann:["NS","سؤال عن الوقت (متى)","question sur le moment (quand)","question about time (when)"],
 bevor:["NS","الزمن (قبل أن)","le temps (avant que)","time (before)"],
 nachdem:["NS","الزمن (بعد أن) — مع Perfekt أو Plusquamperfekt","le temps (après que) — avec le Perfekt ou le Plusquamperfekt","time (after) — with the Perfekt or Plusquamperfekt"],
 "während":["NS","الزمن (بينما / في أثناء)","le temps (pendant que)","time (while)"],
 bis:["NS","الزمن (حتى)","le temps (jusqu'à ce que)","time (until)"],
 seitdem:["NS","الزمن (منذ أن)","le temps (depuis que)","time (since)"],
 solange:["NS","الزمن (طالما / ما دام)","le temps (tant que)","time (as long as)"],
 obgleich:["NS","التعارض (رغم أنّ) — مثل obwohl لكن أكثر رسمية","l'opposition (bien que) — comme obwohl, mais plus soutenu","contrast (although) — like obwohl, but more formal"],
 sobald:["NS","الزمن (بمجرد أن)","le temps (dès que)","time (as soon as)"],
 obwohl:["NS","التعارض (رغم أنّ)","l'opposition (bien que)","contrast (although)"],
 damit:["NS","الهدف (لكي) — غالبًا بفاعلين مختلفين","le but (pour que) — souvent avec deux sujets différents","purpose (so that) — often with two different subjects"],
 sodass:["NS","النتيجة (بحيث / لدرجة أنّ)","la conséquence (si bien que)","result (so that)"],
 warum:["NS","سؤال غير مباشر بكلمة استفهام (لماذا)","question indirecte avec un mot interrogatif (pourquoi)","indirect question with a question word (why)"],
 um:["UZ","الهدف (لكي) — نفس الفاعل","le but (pour) — même sujet","purpose (to, in order to) — same subject"],
 deshalb:["P1","النتيجة (لذلك)","la conséquence (c'est pourquoi)","result (that's why)"],
 deswegen:["P1","النتيجة (لذلك)","la conséquence (c'est pourquoi)","result (that's why)"],
 darum:["P1","النتيجة (لذلك)","la conséquence (c'est pourquoi)","result (that's why)"],
 daher:["P1","النتيجة (لذلك)","la conséquence (c'est pourquoi)","result (therefore)"],
 "aus diesem Grund":["P1","النتيجة (لهذا السبب)","la conséquence (pour cette raison)","result (for this reason)"],
 also:["P1","النتيجة (إذن)","la conséquence (donc)","result (so)"],
 trotzdem:["P1","التعارض (ومع ذلك)","l'opposition (quand même)","contrast (still, anyway)"],
 dennoch:["P1","التعارض (ومع ذلك)","l'opposition (pourtant)","contrast (nevertheless)"],
 vorher:["P1","الزمن (قبل ذلك)","le temps (avant ça)","time (before that)"],
 dann:["P1","الزمن (ثم)","le temps (ensuite)","time (then)"],
 danach:["P1","الزمن (بعد ذلك)","le temps (après ça)","time (after that)"],
 "außerdem":["P1","الإضافة (بالإضافة إلى ذلك)","l'ajout (en plus)","addition (besides)"],
 sonst:["P1","الشرط السلبي (وإلّا)","la condition négative (sinon)","negative condition (otherwise)"],
 und:["P0","الإضافة (و)","l'ajout (et)","addition (and)"],
 aber:["P0","التعارض (لكن)","l'opposition (mais)","contrast (but)"],
 oder:["P0","الاختيار (أو)","le choix (ou)","choice (or)"],
 denn:["P0","السبب (لأنّ)","la cause (car)","reason (because, for)"],
 sondern:["P0","التصحيح بعد النفي (بل)","la correction après une négation (mais plutôt)","correction after a negative (but rather)"]};
const RULE={NS:["الفعل المصرَّف في آخر الجملة.","verbe conjugué à la fin.","conjugated verb at the end."],
 P1:["تأخذ المكان الأول، فالفعل مباشرة بعدها.","il prend la 1re place, donc le verbe vient juste après.","it takes first place, so the verb comes right after."],
 P0:["لا تُحسب في الترتيب: الفاعل ثم الفعل.","il ne compte pas : sujet, puis verbe.","it doesn't count: subject, then verb."],
 UZ:["zu + المصدر في الآخر.","zu + infinitif à la fin.","zu + infinitive at the end."]};
const E=(k,x=["","",""])=>{const d=K[k],r=RULE[d[0]];return [0,1,2].map(n=>`${k} — ${d[n+1]} · ${r[n]}${x[n]?" "+x[n]:""}`)};
const X=(s,a,k,opts,x,hint="")=>[s,a,...E(k||String(a).split("|")[0].split(" ")[0].toLowerCase(),x),hint,opts];
const VV=["«فعل، فعل»: بعد الفاصلة يأتي فعل الجملة الرئيسية مباشرة.","« verbe, verbe » : après la virgule vient directement le verbe de la principale.","“verb, verb”: after the comma, the main clause's verb comes straight away."];
const GL={NS:"Verb am Ende",P1:"Verb direkt danach",P0:"Position 0"};
const GQ=k=>[`${k} → ___`,GL[K[k][0]],...E(k)];
const WR=(s,ok,k)=>[s,"W",...E(k,["الصحيح: "+ok,"Correct : "+ok,"Correct: "+ok])];
const RI=(s,k)=>[s,"R",...E(k)];

(window.LESSONS=window.LESSONS||[]).push({
id:"konnektoren",rev:3,
de:"Konnektoren",
title:{ar:"أدوات الربط",fr:"Les connecteurs",en:"Connectors"},
sub:{ar:"كل أدوات الربط المهمة للامتحان والكلام، مقسّمة حسب سؤال واحد: أين يذهب الفعل؟ في الآخر (Nebensatz)، أم في المكان الثاني؟",
fr:"Tous les connecteurs utiles pour l'examen et la vie de tous les jours, classés selon une seule question : où va le verbe ? À la fin (Nebensatz), ou en 2e position ?",
en:"All the connectors you need for exams and everyday speech, sorted by one question: where does the verb go? To the end (Nebensatz), or in second position?"},
reviewTitle:{ar:"القواعد خطوة خطوة",fr:"Les règles étape par étape",en:"The rules step by step"},
review(lang,H){
 const T={
 ar:{p1:"القسم 1 — Nebensatz: الفعل المصرَّف في آخر الجملة",p2:"القسم 2 — الفعل في المكان الثاني",p2a:"2أ — الموقع 0 (ADUSO): الأداة لا تُحسب ← الفاعل ثم الفعل",p2b:"2ب — الموقع 1: الأداة تأخذ المكان الأول ← الفعل مباشرة بعدها",p3:"القسم 3 — نفس المعنى، ترتيب مختلف",p4:"القسم 4 — أدوات من جزأين",p5:"قواعد مهمة وأخطاء شائعة",
  m:["السبب","النتيجة","التعارض","الشرط","الزمن","الهدف","الإضافة والاختيار والتصحيح","المضمون والسؤال","التوضيح والتحديد"],px:"القسم 5 — أدوات التوضيح والتحديد"},
 fr:{p1:"Partie 1 — Nebensatz : le verbe conjugué à la fin",p2:"Partie 2 — le verbe en 2e position",p2a:"2a — Position 0 (ADUSO) : le connecteur ne compte pas → sujet, puis verbe",p2b:"2b — Position 1 : le connecteur prend la 1re place → le verbe juste après",p3:"Partie 3 — même sens, ordre différent",p4:"Partie 4 — connecteurs en deux parties",p5:"Règles importantes et erreurs fréquentes",
  m:["la cause","la conséquence","l'opposition","la condition","le temps","le but","l'ajout, le choix et la correction","le contenu et la question","l'explication et la précision"],px:"Partie 5 — expliquer et préciser"},
 en:{p1:"Part 1 — Nebensatz: the conjugated verb goes to the end",p2:"Part 2 — the verb in second position",p2a:"2a — Position 0 (ADUSO): the connector doesn't count → subject, then verb",p2b:"2b — Position 1: the connector takes first place → the verb right after",p3:"Part 3 — same meaning, different order",p4:"Part 4 — two-part connectors",p5:"Key rules and common mistakes",
  m:["reason","result","contrast","condition","time","purpose","addition, choice and correction","content and questions","explaining and specifying"],px:"Part 5 — explaining and specifying"}}[lang];
 const cols=["Verb am Ende","Position 0","Position 1","nach dem Verb"];
 const NS=[["weil","Ich lerne Deutsch, [[weil]] ich in Deutschland arbeiten {{möchte}}."],["da","[[Da]] ich keine Zeit {{habe}}, {{kann}} ich nicht kommen."],["dass","Ich hoffe, [[dass]] du bald gesund {{wirst}}."],["ob","Weißt du, [[ob]] der Kurs morgen {{stattfindet}}?"],["wenn","[[Wenn]] ich Zeit {{habe}}, {{rufe}} ich dich an."],["falls","[[Falls]] es {{regnet}}, {{bleiben}} wir zu Hause."],["als","[[Als]] du geduscht {{hast}}, {{bin}} ich in die Schule gegangen."],["bevor","[[Bevor]] ich {{frühstücke}}, {{dusche}} ich."],["nachdem","[[Nachdem]] ich gegessen {{hatte}}, {{ging}} ich spazieren."],["während","[[Während]] ich {{koche}}, {{hört}} er Musik."],["bis","Warte hier, [[bis]] ich {{zurückkomme}}."],["seitdem","[[Seitdem]] ich in Deutschland {{wohne}}, {{spreche}} ich besser Deutsch."],["sobald","[[Sobald]] ich fertig {{bin}}, {{rufe}} ich dich an."],["solange","Du kannst bei uns bleiben, [[solange]] du {{willst}}."],["obwohl","[[Obwohl]] es {{regnet}}, {{gehe}} ich spazieren."],["obgleich / obschon","= obwohl, formell: [[Obgleich]] er müde {{war}}, {{arbeitete}} er weiter."],["damit","Ich spreche langsam, [[damit]] du mich {{verstehst}}."],["sodass","Es regnete stark, [[sodass]] wir zu Hause {{blieben}}."],["warum / wann / wo …","Ich weiß nicht, [[warum]] er nicht {{kommt}}."]];
 const P0=[["und","Ich koche [[und]] mein Mann {{deckt}} den Tisch."],["aber","Ich bin müde, [[aber]] ich {{lerne}} noch."],["oder","Wir gehen ins Kino [[oder]] wir {{bleiben}} zu Hause."],["denn","Ich bleibe zu Hause, [[denn]] ich {{bin}} krank."],["sondern","Ich trinke keinen Kaffee, [[sondern]] ich {{trinke}} Tee."]];
 const P1=[["deshalb","Ich bin krank, [[deshalb]] {{bleibe}} ich zu Hause."],["deswegen","Der Bus kommt nicht, [[deswegen]] {{nehme}} ich ein Taxi."],["darum","Ich habe Hunger, [[darum]] {{koche}} ich jetzt."],["daher","Er hat viel gelernt, [[daher]] {{hat}} er die Prüfung bestanden."],["aus diesem Grund","Die Mieten sind hoch. [[Aus diesem Grund]] {{wohne}} ich noch bei meinen Eltern."],["also","Es ist spät, [[also]] {{gehe}} ich nach Hause."],["trotzdem","Es regnet, [[trotzdem]] {{gehe}} ich spazieren."],["dennoch","Die Prüfung war schwer, [[dennoch]] {{habe}} ich sie bestanden."],["dann","Zuerst frühstücke ich, [[dann]] {{gehe}} ich zur Arbeit."],["danach","Ich esse, [[danach]] {{mache}} ich meine Hausaufgaben."],["vorher","Wir gehen ins Kino, [[vorher]] {{essen}} wir noch etwas."],["außerdem","Die Wohnung ist groß, [[außerdem]] {{ist}} sie günstig."],["sonst","Beeil dich, [[sonst]] {{verpasst}} du den Bus."]];
 const M=[["weil · da","denn","—"],["sodass","—","deshalb · deswegen · darum · daher · aus diesem Grund · also"],["obwohl · (obgleich)","aber","trotzdem · dennoch"],["wenn · falls","—","sonst"],["als · wenn · bevor · nachdem · während · bis · seitdem · sobald · solange","—","dann · danach · vorher"],["damit · (um … zu)","—","—"],["—","und · oder · sondern","außerdem"],["dass · ob · warum / wann / wo …","—","—"],["—","das heißt · und zwar · beziehungsweise","—","nämlich"]];
 const ZW=[["entweder … oder","Wir fahren [[entweder]] mit dem Zug [[oder]] mit dem Bus."],["sowohl … als auch","Er spricht [[sowohl]] Deutsch [[als auch]] Englisch."],["weder … noch","Ich habe [[weder]] Zeit [[noch]] Geld."],["nicht nur … sondern auch","Sie ist [[nicht nur]] klug, [[sondern auch]] fleißig."],["zwar … aber","Das Hotel ist [[zwar]] teuer, [[aber]] sehr schön."],["je … desto","[[Je]] mehr du {{übst}}, [[desto]] besser {{sprichst}} du."],["je … umso","[[Je]] älter er {{wird}}, [[umso]] ruhiger {{ist}} er."]];
 const EXP=[["nämlich","Ich bleibe zu Hause. Ich {{bin}} [[nämlich]] krank."],["das heißt (d. h.)","Das Geschäft ist sonntags zu, [[das heißt]], du {{musst}} am Samstag einkaufen."],["und zwar","Der Kurs beginnt am Montag, [[und zwar]] um 9 Uhr."],["beziehungsweise (bzw.)","Ich komme heute Abend [[bzw.]] morgen früh."]];
 const mk=s=>H.esc(s).replace(/\[\[(.+?)\]\]/g,'<span class="art">$1</span>').replace(/\{\{(.+?)\}\}/g,'<span class="e">$1</span>');
 const card=(h,col,rows)=>`<div class="tb"><h3 style="font-size:17px;color:${col}">${H.esc(h)}</h3><ul class="exl">${rows.map(r=>`<li><b>${H.esc(r[0])}</b><br>${mk(r[1])}</li>`).join("")}</ul></div>`;
 const tips={
 ar:["<b>السؤال الأول دائمًا: أين يذهب الفعل؟</b> كل أداة ربط تقريبًا في واحدة من ثلاث مجموعات: Nebensatz (الفعل في الآخر)، أو الموقع 0، أو الموقع 1. في الموقعين 0 و1 يبقى الفعل في <b>المكان الثاني</b> من الجملة.",
 "<b>الموقع 0 — احفظ كلمة ADUSO:</b> [[aber, denn, und, sondern, oder]]. بعدها نكتب الجملة عادية: [[…, denn ich bin krank]].",
 "<b>الموقع 1:</b> [[deshalb, trotzdem, dann…]] هي الكلمة الأولى، فيأتي الفعل بعدها مباشرة: [[deshalb bleibe ich]]، وليس [[deshalb ich bleibe]]. ويمكن أن تأتي في وسط الجملة أيضًا: [[Ich bleibe deshalb zu Hause.]]",
 "<b>Nebensatz:</b> فاصلة قبل الأداة، والفعل المصرَّف في الآخر: [[…, weil ich krank bin]]. ومع Perfekt أو فعل ناقص يكون الفعل المصرَّف في الآخر تمامًا: [[weil ich krank gewesen bin · weil ich arbeiten muss]].",
 "<b>Nebensatz في البداية ← «فعل، فعل»:</b> [[Weil ich krank bin, bleibe ich zu Hause.]] · [[Als du geduscht hast, bin ich in die Schule gegangen.]]",
 "<b>الأفعال المنفصلة تلتصق في Nebensatz:</b> [[weil ich früh aufstehe]]، وليس [[weil ich stehe früh auf]].",
 "<b>als أم wenn أم wann؟</b> [[als]] = مرة واحدة في الماضي. [[wenn]] = الحاضر والمستقبل، أو التكرار ([[immer wenn]]). [[wann]] = سؤال عن الوقت.",
 "<b>ob أم wenn؟</b> بعد «لا أعرف / أسأل» نستعمل [[ob]] (هل)، وليس [[wenn]]: [[Ich weiß nicht, ob er kommt.]]",
 "<b>dass أم das؟</b> [[dass]] (بحرفي s) أداة ربط: [[Ich hoffe, dass …]]. و[[das]] أداة تعريف أو ضمير: [[das Buch, das ich lese]].",
 "<b>um … zu أم damit؟</b> نفس الفاعل ← [[um … zu]]: [[Ich lerne, um die Prüfung zu bestehen.]] فاعلان مختلفان ← [[damit]]: [[Ich spreche langsam, damit du mich verstehst.]]",
 "<b>nämlich:</b> تعطي سببًا مثل denn، لكنها <b>لا تأتي أبدًا في أول الجملة</b>؛ تأتي بعد الفعل: [[Ich bleibe zu Hause. Ich bin nämlich krank.]] ولها معنى ثانٍ: «أي / وهو» مثل [[und zwar]]: [[ein neues Hobby, nämlich Fotografieren]].",
 "<b>das heißt / und zwar / beziehungsweise:</b> للتوضيح والتحديد، ولا تغيّر الترتيب: [[am Montag, und zwar um 9 Uhr]] · [[das heißt, du musst …]].",
 "<b>انتبه — خطأ شائع في بعض الجداول:</b> [[trotzdem]] و[[dennoch]] تعبّران عن نفس التعارض مثل [[obwohl]]، لكن الفعل <b>ليس</b> في الآخر: [[trotzdem gehe ich]] (الموقع 1).",
 "<b>«المرتبة الثالثة»:</b> بعض الكتب تقول إن الفعل بعد [[und, aber, denn…]] في المرتبة الثالثة، لأنها تعدّ الأداة. هي نفس قاعدتنا: الأداة + الفاعل + الفعل.",
 "<b>obgleich / obschon</b> = [[obwohl]]، لكنها رسمية وتُستعمل في الكتابة أكثر.",
 "<b>je … desto:</b> بعد [[je]] الفعل في الآخر، وبعد [[desto]] الفعل مباشرة: [[Je mehr du übst, desto besser sprichst du.]]"],
 fr:["<b>La première question : où va le verbe ?</b> Presque tous les connecteurs appartiennent à l'un des trois groupes : Nebensatz (verbe à la fin), position 0 ou position 1. Aux positions 0 et 1, le verbe reste en <b>2e position</b> dans la phrase.",
 "<b>Position 0 — retiens le mot ADUSO :</b> [[aber, denn, und, sondern, oder]]. Ensuite, la phrase est normale : [[…, denn ich bin krank]].",
 "<b>Position 1 :</b> [[deshalb, trotzdem, dann…]] sont le premier élément, donc le verbe vient juste après : [[deshalb bleibe ich]], pas [[deshalb ich bleibe]]. Ils peuvent aussi être au milieu de la phrase : [[Ich bleibe deshalb zu Hause.]]",
 "<b>Nebensatz :</b> une virgule avant le connecteur, et le verbe conjugué à la fin : [[…, weil ich krank bin]]. Avec le Perfekt ou un verbe de modalité, le verbe conjugué est tout à la fin : [[weil ich krank gewesen bin · weil ich arbeiten muss]].",
 "<b>Nebensatz au début → « verbe, verbe » :</b> [[Weil ich krank bin, bleibe ich zu Hause.]] · [[Als du geduscht hast, bin ich in die Schule gegangen.]]",
 "<b>Les verbes séparables se recollent dans le Nebensatz :</b> [[weil ich früh aufstehe]], pas [[weil ich stehe früh auf]].",
 "<b>als, wenn ou wann ?</b> [[als]] = une seule fois dans le passé. [[wenn]] = présent, futur, ou action répétée ([[immer wenn]]). [[wann]] = question sur le moment.",
 "<b>ob ou wenn ?</b> Après « je ne sais pas / je demande », on utilise [[ob]] (si), pas [[wenn]] : [[Ich weiß nicht, ob er kommt.]]",
 "<b>dass ou das ?</b> [[dass]] (avec deux s) est un connecteur : [[Ich hoffe, dass …]]. [[das]] est un article ou un pronom : [[das Buch, das ich lese]].",
 "<b>um … zu ou damit ?</b> Même sujet → [[um … zu]] : [[Ich lerne, um die Prüfung zu bestehen.]] Deux sujets différents → [[damit]] : [[Ich spreche langsam, damit du mich verstehst.]]",
 "<b>nämlich :</b> donne une cause comme denn, mais <b>ne se place jamais en début de phrase</b> ; il vient après le verbe : [[Ich bleibe zu Hause. Ich bin nämlich krank.]] Il a aussi un 2e sens, « à savoir », comme [[und zwar]] : [[ein neues Hobby, nämlich Fotografieren]].",
 "<b>das heißt / und zwar / beziehungsweise :</b> pour expliquer et préciser, sans changer l'ordre : [[am Montag, und zwar um 9 Uhr]] · [[das heißt, du musst …]].",
 "<b>Attention — erreur fréquente dans certains tableaux :</b> [[trotzdem]] et [[dennoch]] expriment la même opposition que [[obwohl]], mais le verbe n'est <b>pas</b> à la fin : [[trotzdem gehe ich]] (position 1).",
 "<b>« 3e position » :</b> certains livres disent que le verbe est en 3e position après [[und, aber, denn…]], car ils comptent le connecteur. C'est la même règle : connecteur + sujet + verbe.",
 "<b>obgleich / obschon</b> = [[obwohl]], mais plus soutenu, surtout à l'écrit.",
 "<b>je … desto :</b> après [[je]], le verbe est à la fin ; après [[desto]], le verbe vient juste après : [[Je mehr du übst, desto besser sprichst du.]]"],
 en:["<b>The first question: where does the verb go?</b> Almost every connector belongs to one of three groups: Nebensatz (verb at the end), position 0 or position 1. In positions 0 and 1, the verb stays in <b>second place</b> in the clause.",
 "<b>Position 0 — remember the word ADUSO:</b> [[aber, denn, und, sondern, oder]]. After them the clause is normal: [[…, denn ich bin krank]].",
 "<b>Position 1:</b> [[deshalb, trotzdem, dann…]] are the first element, so the verb comes right after: [[deshalb bleibe ich]], not [[deshalb ich bleibe]]. They can also go in the middle: [[Ich bleibe deshalb zu Hause.]]",
 "<b>Nebensatz:</b> a comma before the connector, and the conjugated verb at the end: [[…, weil ich krank bin]]. With the Perfekt or a modal verb, the conjugated verb goes at the very end: [[weil ich krank gewesen bin · weil ich arbeiten muss]].",
 "<b>Nebensatz first → “verb, verb”:</b> [[Weil ich krank bin, bleibe ich zu Hause.]] · [[Als du geduscht hast, bin ich in die Schule gegangen.]]",
 "<b>Separable verbs join up in a Nebensatz:</b> [[weil ich früh aufstehe]], not [[weil ich stehe früh auf]].",
 "<b>als, wenn or wann?</b> [[als]] = once, in the past. [[wenn]] = present, future, or repeated ([[immer wenn]]). [[wann]] = a question about time.",
 "<b>ob or wenn?</b> After “I don't know / I ask”, use [[ob]] (whether), not [[wenn]]: [[Ich weiß nicht, ob er kommt.]]",
 "<b>dass or das?</b> [[dass]] (double s) is a connector: [[Ich hoffe, dass …]]. [[das]] is an article or pronoun: [[das Buch, das ich lese]].",
 "<b>um … zu or damit?</b> Same subject → [[um … zu]]: [[Ich lerne, um die Prüfung zu bestehen.]] Different subjects → [[damit]]: [[Ich spreche langsam, damit du mich verstehst.]]",
 "<b>nämlich:</b> gives a reason like denn, but <b>never comes first in the sentence</b>; it goes after the verb: [[Ich bleibe zu Hause. Ich bin nämlich krank.]] It also has a second meaning, “namely”, like [[und zwar]]: [[ein neues Hobby, nämlich Fotografieren]].",
 "<b>das heißt / und zwar / beziehungsweise:</b> for explaining and specifying, without changing the order: [[am Montag, und zwar um 9 Uhr]] · [[das heißt, du musst …]].",
 "<b>Careful — a common mistake in some charts:</b> [[trotzdem]] and [[dennoch]] express the same contrast as [[obwohl]], but the verb is <b>not</b> at the end: [[trotzdem gehe ich]] (position 1).",
 "<b>“Third position”:</b> some books say the verb comes in third position after [[und, aber, denn…]], because they count the connector. It's the same rule: connector + subject + verb.",
 "<b>obgleich / obschon</b> = [[obwohl]], but more formal, mostly in writing.",
 "<b>je … desto:</b> after [[je]] the verb goes to the end; after [[desto]] the verb comes right after: [[Je mehr du übst, desto besser sprichst du.]]"]}[lang];
 return `<h3 class="rh">${H.esc(T.p1)}</h3><div class="tables">${card("Nebensatz","var(--blue)",NS)}</div>
<h3 class="rh">${H.esc(T.p2)}</h3><div class="tables">${card(T.p2a,"#7a4fd0",P0)}${card(T.p2b,"var(--red)",P1)}</div>
<h3 class="rh">${H.esc(T.p3)}</h3><div class="tables">${M.map((r,k)=>`<div class="tb"><h3 style="font-size:17px">${H.esc(T.m[k])}</h3><table class="kt"><tbody>${r.map((c,j)=>c=="—"?"":`<tr><td class="deu" style="color:var(--soft);font-size:13px;white-space:nowrap">${cols[j]}</td><td class="deu"><b>${H.esc(c)}</b></td></tr>`).join("")}</tbody></table></div>`).join("")}</div>
<h3 class="rh">${H.esc(T.p4)}</h3><div class="tables">${card("entweder … oder · sowohl … als auch · …","var(--green)",ZW)}</div>
<h3 class="rh">${H.esc(T.px)}</h3><div class="tables">${card("nämlich · das heißt · und zwar · bzw.","#b0631a",EXP)}</div>
<h3 class="rh">${H.esc(T.p5)}</h3><ul class="tips">${tips.map(s=>`<li>${H.de(s)}</li>`).join("")}</ul>`;
},
levels:[
{name:{ar:"المجموعات الثلاث",fr:"Les trois groupes",en:"The three groups"},task:{ar:"أين يذهب الفعل بعد هذه الأداة؟",fr:"Où va le verbe après ce connecteur ?",en:"Where does the verb go after this connector?"},o:["Verb am Ende","Verb direkt danach","Position 0"],word:1,q:[
GQ("weil"),GQ("deshalb"),GQ("aber"),GQ("dass"),GQ("trotzdem"),GQ("denn"),GQ("obwohl"),GQ("darum"),GQ("und"),GQ("wenn"),GQ("aus diesem Grund"),GQ("sondern"),GQ("als"),GQ("außerdem"),GQ("oder"),GQ("ob"),GQ("deswegen"),GQ("sobald"),GQ("sonst"),GQ("damit"),GQ("solange"),GQ("vorher")]},
{name:{ar:"Nebensatz: الفعل في الآخر",fr:"Nebensatz : verbe à la fin",en:"Nebensatz: verb at the end"},task:{ar:"اختر الجملة الصحيحة — الفعل المصرَّف في الآخر",fr:"Choisis la bonne phrase — le verbe conjugué à la fin",en:"Choose the correct clause — conjugated verb at the end"},word:1,q:[
X("Ich bleibe zu Hause, ___.","weil ich krank bin","weil",["weil ich krank bin","weil ich bin krank","weil bin ich krank","weil krank ich bin"]),
X("Ich glaube, ___.","dass er heute kommt","dass",["dass er heute kommt","dass er kommt heute","dass kommt er heute","dass heute er kommt"]),
X("Ich gehe spazieren, ___.","obwohl es kalt ist","obwohl",["obwohl es kalt ist","obwohl es ist kalt","obwohl ist es kalt","obwohl kalt es ist"]),
X("Ruf mich an, ___.","falls du Hilfe brauchst","falls",["falls du Hilfe brauchst","falls du brauchst Hilfe","falls brauchst du Hilfe","falls Hilfe du brauchst"]),
X("Ich weiß nicht, ___.","ob er Deutsch spricht","ob",["ob er Deutsch spricht","ob er spricht Deutsch","ob spricht er Deutsch","ob er Deutsch sprechen"]),
X("Ich weiß nicht, ___.","warum er nicht kommt","warum",["warum er nicht kommt","warum kommt er nicht","warum er kommt nicht","warum nicht er kommt"]),
X("Ich rufe dich an, ___.","sobald ich zu Hause bin","sobald",["sobald ich zu Hause bin","sobald ich bin zu Hause","sobald bin ich zu Hause","sobald zu Hause ich bin"]),
X("Du kannst bei uns wohnen, ___.","solange du willst","solange",["solange du willst","solange willst du","solange du wollen","solange wollen du"]),
X("Es regnete stark, ___.","sodass wir zu Hause blieben","sodass",["sodass wir zu Hause blieben","sodass wir blieben zu Hause","sodass blieben wir zu Hause","sodass zu Hause wir blieben"]),
X("Er ist müde, ___.","weil er schlecht geschlafen hat","weil",["weil er schlecht geschlafen hat","weil er hat schlecht geschlafen","weil er schlecht hat geschlafen","weil hat er schlecht geschlafen"],["مع Perfekt: hat في الآخر تمامًا.","Au Perfekt : hat tout à la fin.","In the Perfekt: hat at the very end."]),
X("Ich lerne viel, ___.","weil ich die Prüfung bestehen will","weil",["weil ich die Prüfung bestehen will","weil ich will die Prüfung bestehen","weil ich die Prüfung will bestehen","weil will ich die Prüfung bestehen"],["مع الفعل الناقص: will في الآخر تمامًا.","Avec un verbe de modalité : will tout à la fin.","With a modal verb: will at the very end."]),
X("Ich bin müde, ___.","weil ich früh aufstehe","weil",["weil ich früh aufstehe","weil ich stehe früh auf","weil ich früh stehe auf","weil ich auf früh stehe"],["الفعل المنفصل يلتصق: aufstehe.","Le verbe séparable se recolle : aufstehe.","The separable verb joins up: aufstehe."])]},
{name:{ar:"«فعل، فعل»",fr:"« verbe, verbe »",en:"“verb, verb”"},task:{ar:"Nebensatz في البداية — اختر الجملة الرئيسية الصحيحة",fr:"Le Nebensatz vient d'abord — choisis la bonne principale",en:"The Nebensatz comes first — choose the correct main clause"},word:1,q:[
X("Als ich klein war, ___.","wohnte ich in Tunis","als",["wohnte ich in Tunis","ich wohnte in Tunis","ich in Tunis wohnte","in Tunis ich wohnte"],VV),
X("Wenn es regnet, ___.","bleibe ich zu Hause","wenn",["bleibe ich zu Hause","ich bleibe zu Hause","ich zu Hause bleibe","zu Hause ich bleibe"],VV),
X("Als du geduscht hast, ___.","bin ich in die Schule gegangen","als",["bin ich in die Schule gegangen","ich bin in die Schule gegangen","ich in die Schule gegangen bin","bin in die Schule ich gegangen"],VV),
X("Weil ich krank bin, ___.","gehe ich zum Arzt","weil",["gehe ich zum Arzt","ich gehe zum Arzt","ich zum Arzt gehe","zum Arzt ich gehe"],VV),
X("Obwohl es kalt ist, ___.","trägt er keine Jacke","obwohl",["trägt er keine Jacke","er trägt keine Jacke","er keine Jacke trägt","keine Jacke er trägt"],VV),
X("Da ich keine Zeit habe, ___.","kann ich nicht kommen","da",["kann ich nicht kommen","ich kann nicht kommen","ich nicht kommen kann","kann nicht ich kommen"],VV),
X("Falls es morgen regnet, ___.","bleiben wir zu Hause","falls",["bleiben wir zu Hause","wir bleiben zu Hause","wir zu Hause bleiben","zu Hause wir bleiben"],VV),
X("Sobald ich fertig bin, ___.","rufe ich dich an","sobald",["rufe ich dich an","ich rufe dich an","ich dich anrufe","rufe dich ich an"],VV),
X("Bevor ich schlafe, ___.","putze ich mir die Zähne","bevor",["putze ich mir die Zähne","ich putze mir die Zähne","ich mir die Zähne putze","putze mir ich die Zähne"],VV),
X("Nachdem wir gegessen hatten, ___.","gingen wir spazieren","nachdem",["gingen wir spazieren","wir gingen spazieren","wir spazieren gingen","spazieren wir gingen"],VV)]},
{name:{ar:"الموقع 1: deshalb…",fr:"Position 1 : deshalb…",en:"Position 1: deshalb…"},task:{ar:"اختر الترتيب الصحيح — الفعل مباشرة بعد الأداة",fr:"Choisis le bon ordre — le verbe juste après le connecteur",en:"Choose the correct order — the verb right after the connector"},word:1,q:[
X("Ich bin krank, ___.","deshalb bleibe ich zu Hause","deshalb",["deshalb bleibe ich zu Hause","deshalb ich bleibe zu Hause","deshalb ich zu Hause bleibe","deshalb zu Hause ich bleibe"]),
X("Es regnet, ___.","trotzdem gehe ich spazieren","trotzdem",["trotzdem gehe ich spazieren","trotzdem ich gehe spazieren","trotzdem ich spazieren gehe","trotzdem spazieren ich gehe"]),
X("Ich habe keine Zeit, ___.","deshalb kann ich nicht kommen","deshalb",["deshalb kann ich nicht kommen","deshalb ich kann nicht kommen","deshalb ich nicht kommen kann","deshalb kann ich kommen nicht"]),
X("Die Mieten sind hoch. ___.","Aus diesem Grund wohne ich noch bei meinen Eltern","aus diesem Grund",["Aus diesem Grund wohne ich noch bei meinen Eltern","Aus diesem Grund ich wohne noch bei meinen Eltern","Aus diesem Grund ich noch bei meinen Eltern wohne","Aus diesem Grund noch ich wohne bei meinen Eltern"]),
X("Der Bus kommt nicht, ___.","deswegen nehme ich ein Taxi","deswegen",["deswegen nehme ich ein Taxi","deswegen ich nehme ein Taxi","deswegen ich ein Taxi nehme","deswegen ein Taxi ich nehme"]),
X("Er hat viel gelernt, ___.","daher hat er die Prüfung bestanden","daher",["daher hat er die Prüfung bestanden","daher er hat die Prüfung bestanden","daher er die Prüfung bestanden hat","daher hat die Prüfung er bestanden"]),
X("Es ist schon spät, ___.","also gehe ich nach Hause","also",["also gehe ich nach Hause","also ich gehe nach Hause","also ich nach Hause gehe","also nach Hause ich gehe"]),
X("Die Wohnung ist groß, ___.","außerdem ist sie günstig","außerdem",["außerdem ist sie günstig","außerdem sie ist günstig","außerdem sie günstig ist","außerdem günstig sie ist"]),
X("Zuerst frühstücke ich, ___.","dann gehe ich zur Arbeit","dann",["dann gehe ich zur Arbeit","dann ich gehe zur Arbeit","dann ich zur Arbeit gehe","dann zur Arbeit ich gehe"]),
X("Wir gehen ins Kino, ___.","vorher essen wir noch etwas","vorher",["vorher essen wir noch etwas","vorher wir essen noch etwas","vorher wir noch etwas essen","vorher noch etwas wir essen"]),
X("Beeil dich, ___.","sonst verpasst du den Zug","sonst",["sonst verpasst du den Zug","sonst du verpasst den Zug","sonst du den Zug verpasst","sonst den Zug du verpasst"])]},
{name:{ar:"الموقع 0 أم 1؟",fr:"Position 0 ou 1 ?",en:"Position 0 or 1?"},task:{ar:"ADUSO لا تغيّر الترتيب، وdeshalb / trotzdem / dann… تقلبه",fr:"ADUSO ne change pas l'ordre, deshalb / trotzdem / dann… l'inversent",en:"ADUSO doesn't change the order; deshalb / trotzdem / dann… invert it"},word:1,q:[
X("Ich bin müde, ___.","aber ich lerne noch","aber",["aber ich lerne noch","aber lerne ich noch","trotzdem ich lerne noch","aber ich noch lerne"]),
X("Ich bin müde, ___.","trotzdem lerne ich noch","trotzdem",["trotzdem lerne ich noch","trotzdem ich lerne noch","aber lerne ich noch","trotzdem ich noch lerne"]),
X("Ich bleibe zu Hause, ___.","denn ich bin krank","denn",["denn ich bin krank","denn bin ich krank","denn ich krank bin","deshalb ich bin krank"]),
X("Ich bin krank, ___.","deshalb bleibe ich zu Hause","deshalb",["deshalb bleibe ich zu Hause","deshalb ich bleibe zu Hause","denn bleibe ich zu Hause","deshalb ich zu Hause bleibe"]),
X("Er trinkt keinen Kaffee, ___.","sondern er trinkt Tee","sondern",["sondern er trinkt Tee","sondern trinkt er Tee","aber trinkt er Tee","sondern er Tee trinkt"]),
X("Ich koche, ___.","und mein Mann deckt den Tisch","und",["und mein Mann deckt den Tisch","und deckt mein Mann den Tisch","dann mein Mann deckt den Tisch","und mein Mann den Tisch deckt"]),
X("Ich koche, ___.","dann decke ich den Tisch","dann",["dann decke ich den Tisch","dann ich decke den Tisch","und decke ich den Tisch","dann ich den Tisch decke"]),
X("Nimm einen Schirm mit, ___.","sonst wirst du nass","sonst",["sonst wirst du nass","sonst du wirst nass","aber wirst du nass","sonst du nass wirst"])]},
{name:{ar:"نفس المعنى، ترتيب مختلف",fr:"Même sens, autre ordre",en:"Same meaning, different order"},task:{ar:"المعنى + مكان الفعل يحدّدان الأداة",fr:"Le sens + la place du verbe déterminent le connecteur",en:"Meaning + verb position decide the connector"},o:["weil","denn","deshalb","obwohl","aber","trotzdem"],word:1,q:[
X("Ich bin müde, ___ ich schlecht geschlafen habe.","weil"),
X("Ich bin müde, ___ ich habe schlecht geschlafen.","denn"),
X("Ich habe schlecht geschlafen, ___ bin ich müde.","deshalb"),
X("Ich bin müde, ___ ich gut geschlafen habe.","obwohl"),
X("Ich habe gut geschlafen, ___ ich bin müde.","aber"),
X("Ich habe gut geschlafen, ___ bin ich müde.","trotzdem"),
X("Es ist kalt, ___ trage ich eine Jacke.","deshalb"),
X("Es ist kalt, ___ trägt er nur ein T-Shirt.","trotzdem"),
X("Es ist kalt, ___ er trägt nur ein T-Shirt.","aber"),
X("Ich gehe nicht zur Party, ___ ich habe keine Lust.","denn"),
X("Er geht zur Arbeit, ___ er krank ist.","obwohl"),
X("Wir bleiben zu Hause, ___ das Wetter schlecht ist.","weil")]},
{name:{ar:"als · wenn · wann · ob · dass",fr:"als · wenn · wann · ob · dass",en:"als · wenn · wann · ob · dass"},task:{ar:"كلمات صغيرة وأخطاء كبيرة — اختر الكلمة الصحيحة",fr:"Petits mots, grosses erreurs — choisis le bon mot",en:"Small words, big mistakes — choose the right one"},o:["als","wenn","wann","ob","dass"],word:1,q:[
X("___ ich ein Kind war, wohnte ich in Sousse.","als"),
X("___ ich Zeit habe, besuche ich dich.","wenn"),
X("___ beginnt der Kurs?","wann"),
X("Ich weiß nicht, ___ er morgen Zeit hat oder nicht.","ob"),
X("Ich hoffe, ___ du bald gesund wirst.","dass"),
X("Immer ___ es regnete, blieben wir zu Hause.","wenn",null,null,["immer wenn = التكرار، حتى في الماضي.","immer wenn = répétition, même au passé.","immer wenn = repetition, even in the past."]),
X("Kannst du mir sagen, ___ der Zug abfährt? — Um 8 Uhr.","wann"),
X("Er sagt, ___ er keine Zeit hat.","dass"),
X("___ wir gestern in Paris ankamen, war es schon dunkel.","als"),
X("Weißt du, ___ das Restaurant heute geöffnet ist? — Ja, bis 22 Uhr.","ob"),
X("Es ist wichtig, ___ du jeden Tag übst.","dass"),
X("Ich frage mich, ___ ich die Prüfung bestanden habe.","ob")]},
{name:{ar:"um … zu أم damit؟",fr:"um … zu ou damit ?",en:"um … zu or damit?"},task:{ar:"نفس الفاعل + zu ← um · فعل مصرَّف في الآخر ← damit",fr:"Même sujet + zu → um · verbe conjugué à la fin → damit",en:"Same subject + zu → um · conjugated verb at the end → damit"},o:["um","damit"],word:1,q:[
X("Ich lerne Deutsch, ___ in Deutschland zu studieren.","um"),
X("Ich spreche langsam, ___ du mich verstehst.","damit"),
X("Er spart Geld, ___ ein Auto zu kaufen.","um"),
X("Die Mutter kocht, ___ die Kinder etwas essen.","damit"),
X("Wir stehen früh auf, ___ den Zug nicht zu verpassen.","um"),
X("Ich schreibe es auf, ___ ich es nicht vergesse.","damit",null,null,["هنا الفعل مصرَّف (vergesse)، فلا يمكن um … zu.","Ici le verbe est conjugué (vergesse), donc pas um … zu.","Here the verb is conjugated (vergesse), so um … zu isn't possible."]),
X("Sie geht zum Arzt, ___ sich untersuchen zu lassen.","um"),
X("Ich gebe dir meine Nummer, ___ du mich anrufen kannst.","damit")]},
{name:{ar:"أدوات من جزأين",fr:"Connecteurs en deux parties",en:"Two-part connectors"},task:{ar:"أكمل الأداة الثنائية",fr:"Complète le connecteur en deux parties",en:"Complete the two-part connector"},word:1,q:[
["Ich trinke ___ Kaffee noch Tee.","weder","weder … noch = لا … ولا.","weder … noch = ni … ni.","weder … noch = neither … nor.","",["weder","entweder","sowohl","nicht nur"]],
["Er spricht ___ Deutsch als auch Englisch.","sowohl","sowohl … als auch = كلاهما.","sowohl … als auch = à la fois … et.","sowohl … als auch = both … and.","",["sowohl","weder","entweder","zwar"]],
["Wir fahren ___ mit dem Zug oder mit dem Bus.","entweder","entweder … oder = إمّا … أو.","entweder … oder = soit … soit.","entweder … oder = either … or.","",["entweder","weder","sowohl","zwar"]],
["Sie ist nicht nur klug, ___ auch fleißig.","sondern","nicht nur … sondern auch = ليس فقط … بل أيضًا.","nicht nur … sondern auch = non seulement … mais aussi.","nicht nur … sondern auch = not only … but also.","",["sondern","aber","oder","noch"]],
["Das Hotel ist zwar teuer, ___ sehr schön.","aber","zwar … aber = صحيح أنّ … لكن.","zwar … aber = certes … mais.","zwar … aber = admittedly … but.","",["aber","sondern","oder","noch"]],
["Je mehr du übst, ___ besser sprichst du.","desto","je … desto = كلّما … كلّما. بعد je الفعل في الآخر، وبعد desto الفعل مباشرة.","je … desto = plus … plus. Après je, verbe à la fin ; après desto, verbe juste après.","je … desto = the more … the more. After je the verb goes to the end; after desto it comes right after.","",["desto","als","wie","dann"]],
["Ich habe weder Zeit ___ Geld.","noch","weder … noch = لا … ولا.","weder … noch = ni … ni.","weder … noch = neither … nor.","",["noch","oder","und","aber"]],
["Sowohl meine Mutter ___ mein Vater sprechen Französisch.","als auch","sowohl … als auch = كلاهما.","sowohl … als auch = à la fois … et.","sowohl … als auch = both … and.","",["als auch","oder","noch","sondern auch"]],
["___ mehr ich lese, desto mehr lerne ich.","Je","je … desto = كلّما … كلّما.","je … desto = plus … plus.","je … desto = the more … the more.","",["Je","Desto","Als","Wenn"]],
["Je älter er wird, ___ ruhiger ist er.","umso","je … umso = je … desto (كلّما … كلّما).","je … umso = je … desto (plus … plus).","je … umso = je … desto (the more … the more).","",["umso","als","dann","so"]],
["Er kommt ___ heute noch morgen.","weder","weder … noch = لا … ولا.","weder … noch = ni … ni.","weder … noch = neither … nor.","",["weder","entweder","sowohl","nicht"]]]},
{name:{ar:"التوضيح: nämlich، das heißt…",fr:"Expliquer : nämlich, das heißt…",en:"Explaining: nämlich, das heißt…"},task:{ar:"أدوات التوضيح والتحديد — انتبه لمكان nämlich",fr:"Expliquer et préciser — attention à la place de nämlich",en:"Explaining and specifying — watch where nämlich goes"},word:1,q:[
["Ich bleibe heute zu Hause. ___","Ich bin nämlich krank.","nämlich لا تأتي في أول الجملة أبدًا؛ تأتي بعد الفعل.","nämlich ne se place jamais en début de phrase ; il vient après le verbe.","nämlich never comes first; it goes after the verb.","",["Ich bin nämlich krank.","Nämlich bin ich krank.","Nämlich ich bin krank.","Ich nämlich bin krank."]],
["Er kann nicht kommen. ___","Er muss nämlich arbeiten.","nämlich بعد الفعل: Er muss nämlich arbeiten.","nämlich après le verbe : Er muss nämlich arbeiten.","nämlich after the verb: Er muss nämlich arbeiten.","",["Er muss nämlich arbeiten.","Nämlich muss er arbeiten.","Nämlich er muss arbeiten.","Er nämlich muss arbeiten."]],
["Er spricht sehr gut Deutsch. Er hat ___ fünf Jahre in Wien gelebt.","nämlich","nämlich = لأنّ، وتأتي بعد الفعل.","nämlich = car, et vient après le verbe.","nämlich = you see / because, and comes after the verb.","",["nämlich","deshalb","trotzdem","sonst"]],
["Der Kurs beginnt am Montag, ___ in zwei Tagen.","das heißt","das heißt (d. h.) = يعني: نقول نفس الشيء بطريقة أخرى.","das heißt (d. h.) = c'est-à-dire : on redit la même chose autrement.","das heißt (d. h.) = that is: saying the same thing another way.","",["das heißt","trotzdem","sondern","deshalb"]],
["Der Kurs beginnt am Montag, ___ um 9 Uhr.","und zwar","und zwar = وتحديدًا: نضيف معلومة أدق.","und zwar = et plus précisément : on ajoute un détail.","und zwar = and to be precise: adding a detail.","",["und zwar","das heißt","trotzdem","sondern"]],
["Ich habe ein neues Hobby, ___ Fotografieren.","und zwar","und zwar = وهو تحديدًا… (ويمكن أيضًا: nämlich Fotografieren.)","und zwar = à savoir… (On peut aussi dire : nämlich Fotografieren.)","und zwar = namely… (You can also say: nämlich Fotografieren.)","",["und zwar","sondern","deshalb","trotzdem"]],
["Das Geschäft ist sonntags geschlossen, ___, du musst am Samstag einkaufen.","das heißt","das heißt لا تغيّر الترتيب: du musst. (deshalb تحتاج: deshalb musst du.)","das heißt ne change pas l'ordre : du musst. (deshalb demanderait : deshalb musst du.)","das heißt doesn't change the order: du musst. (deshalb would need: deshalb musst du.)","",["das heißt","deshalb","sondern","und zwar"]],
["Ich komme heute Abend ___ morgen früh, je nachdem, wann ich Zeit habe.","beziehungsweise","beziehungsweise (bzw.) = أو بالأحرى / أو.","beziehungsweise (bzw.) = ou plutôt / ou.","beziehungsweise (bzw.) = or rather / or.","",["beziehungsweise","und zwar","sondern","das heißt"]]]},
{name:{ar:"كل الأدوات",fr:"Tous les connecteurs",en:"All connectors"},task:{ar:"اختر أداة الربط المناسبة",fr:"Choisis le bon connecteur",en:"Choose the right connector"},word:1,q:[
X("Ich weiß, ___ du recht hast.","dass","dass",["dass","ob","denn","deshalb"]),
X("Kannst du mir sagen, ___ der Laden heute offen ist?","ob","ob",["ob","dass","als","deshalb"]),
X("Das ist nicht mein Auto, ___ das Auto von meinem Bruder.","sondern","sondern",["sondern","aber","denn","oder"]),
X("___ ich frühstücke, dusche ich.","Bevor","bevor",["Bevor","Nachdem","Ob","Denn"]),
X("___ ich gegessen habe, putze ich mir die Zähne.","Nachdem","nachdem",["Nachdem","Bevor","Ob","Denn"]),
X("Ich spare Geld, ___ ich ein Auto kaufen kann.","damit","damit",["damit","dass","deshalb","denn"]),
X("___ du kochst, decke ich den Tisch.","Während","während",["Während","Nachdem","Ob","Denn"]),
X("Warte hier, ___ ich zurückkomme.","bis","bis",["bis","bevor","ob","denn"]),
X("___ ich in Deutschland wohne, spreche ich besser Deutsch.","Seitdem","seitdem",["Seitdem","Als","Bevor","Ob"]),
X("Die Wohnung ist schön, ___ ist sie günstig.","außerdem","außerdem",["außerdem","und","denn","weil"]),
X("Es regnete stark, ___ wir zu Hause blieben.","sodass","sodass",["sodass","deshalb","denn","trotzdem"]),
X("Es war spät, ___ sind wir nach Hause gegangen.","deshalb","deshalb",["deshalb","weil","denn","obwohl"]),
X("Ich habe Hunger, ___ ich habe nichts gegessen.","denn","denn",["denn","weil","deshalb","obwohl"]),
X("Immer ___ er Zeit hat, spielt er Fußball.","wenn","wenn",["wenn","als","wann","ob"])]},
{name:{ar:"كتابة",fr:"Écriture",en:"Writing"},task:{ar:"اكتب أداة الربط — التلميح يعطيك المعنى ومكان الفعل",fr:"Écris le connecteur — l'indice donne le sens et la place du verbe",en:"Type the connector — the hint gives the meaning and the verb position"},w:1,q:[
X("Ich bleibe zu Hause, ___ ich krank bin.","weil|da","weil",undefined,["(da صحيحة أيضًا.)","(da est aussi correct.)","(da is also correct.)"],"Grund · Verb am Ende"),
X("Ich bleibe zu Hause, ___ ich bin krank.","denn","denn",undefined,undefined,"Grund · Verb auf Position 2"),
X("Ich bin krank, ___ bleibe ich zu Hause.","deshalb|deswegen|darum|daher|also|aus diesem Grund","deshalb",undefined,["(وكذلك deswegen وdarum وdaher وalso وaus diesem Grund.)","(deswegen, darum, daher, also et aus diesem Grund aussi.)","(deswegen, darum, daher, also and aus diesem Grund too.)"],"Folge · Verb direkt danach"),
X("___ ich klein war, hatte ich einen Hund.","als","als",undefined,undefined,"Zeit · einmal in der Vergangenheit"),
X("Es ist kalt, ___ gehe ich schwimmen.","trotzdem|dennoch","trotzdem",undefined,["(dennoch صحيحة أيضًا.)","(dennoch est aussi correct.)","(dennoch is also correct.)"],"Gegensatz · Verb direkt danach"),
X("Ich gehe schwimmen, ___ es kalt ist.","obwohl|obgleich|obschon","obwohl",undefined,["(obgleich وobschon صحيحتان أيضًا.)","(obgleich et obschon sont aussi corrects.)","(obgleich and obschon are also correct.)"],"Gegensatz · Verb am Ende"),
X("Ich weiß nicht, ___ er morgen kommt oder nicht.","ob","ob",undefined,undefined,"ja oder nein?"),
X("Sie sagt, ___ sie keine Zeit hat.","dass","dass",undefined,undefined,"Inhalt"),
X("Ich spreche langsam, ___ du mich verstehst.","damit","damit",undefined,undefined,"Ziel · zwei Personen"),
X("Ich lerne Deutsch, ___ in Berlin zu studieren.","um","um",undefined,undefined,"Ziel · zu + Infinitiv"),
X("Er ist nicht müde, ___ hungrig.","sondern","sondern",undefined,undefined,"nicht …, ___ …"),
X("Immer ___ es regnete, spielten wir drinnen.","wenn","wenn",undefined,undefined,"Zeit · wiederholt"),
X("Beeil dich, ___ verpasst du den Bus.","sonst","sonst",undefined,undefined,"wenn nicht … · Verb direkt danach"),
["Ich habe weder Zeit ___ Geld.","noch","weder … noch = لا … ولا.","weder … noch = ni … ni.","weder … noch = neither … nor.","weder … ___"]]},
{name:{ar:"صحيح أم خطأ؟",fr:"Vrai ou faux ?",en:"Right or wrong?"},task:{ar:"هل الجملة صحيحة؟",fr:"Cette phrase est-elle correcte ?",en:"Is this sentence correct?"},o:["R","W"],word:1,tf:1,q:[
RI("Als ich ein Kind war, wohnte ich in Sousse.","als"),
WR("Wenn ich ein Kind war, wohnte ich in Sousse.","Als ich ein Kind war, wohnte ich in Sousse.","als"),
WR("Ich bleibe zu Hause, weil ich bin krank.","Ich bleibe zu Hause, weil ich krank bin.","weil"),
RI("Ich bleibe zu Hause, denn ich bin krank.","denn"),
WR("Ich bin krank, deshalb ich bleibe zu Hause.","Ich bin krank, deshalb bleibe ich zu Hause.","deshalb"),
RI("Die Mieten sind hoch. Aus diesem Grund wohne ich bei meinen Eltern.","aus diesem Grund"),
RI("Als du geduscht hast, bin ich in die Schule gegangen.","als"),
WR("Als du geduscht hast, ich bin in die Schule gegangen.","Als du geduscht hast, bin ich in die Schule gegangen.","als"),
WR("Obwohl es regnet, ich gehe spazieren.","Obwohl es regnet, gehe ich spazieren.","obwohl"),
RI("Es regnet, trotzdem gehe ich spazieren.","trotzdem"),
WR("Ich weiß, dass du bist müde.","Ich weiß, dass du müde bist.","dass"),
WR("Ich weiß nicht, wenn er kommt.","Ich weiß nicht, ob er kommt. / Ich weiß nicht, wann er kommt.","ob"),
WR("Ich bin müde, weil ich stehe früh auf.","Ich bin müde, weil ich früh aufstehe.","weil"),
WR("Ich lerne Deutsch, um in Deutschland arbeiten.","Ich lerne Deutsch, um in Deutschland zu arbeiten.","um"),
RI("Ich spreche langsam, damit du mich verstehst.","damit"),
["Ich bleibe zu Hause. Nämlich bin ich krank.","W","nämlich لا تأتي في أول الجملة. الصحيح: Ich bin nämlich krank.","nämlich ne se place jamais en tête. Correct : Ich bin nämlich krank.","nämlich never comes first. Correct: Ich bin nämlich krank."],
WR("Es regnet, trotzdem ich spazieren gehe.","Es regnet, trotzdem gehe ich spazieren.","trotzdem"),
["Je mehr ich lerne, desto besser verstehe ich.","R","je … desto: بعد je الفعل في الآخر (lerne)، وبعد desto الفعل مباشرة (verstehe) ✓","je … desto : après je, verbe à la fin (lerne) ; après desto, verbe juste après (verstehe) ✓","je … desto: after je the verb is at the end (lerne); after desto it comes right after (verstehe) ✓"]]}
]
});
}
