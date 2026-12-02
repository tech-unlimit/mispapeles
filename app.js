(() => {
  'use strict';
  const D = window.MP_DATA;
  const KEY = 'mispapeles_v1';
  const DAY = 86400000;

  const STR = {
    ar: {
      brand: 'أوراقي', other: 'Español',
      tHome: 'الرئيسية', tTram: 'الإجراءات', tCita: 'المواعيد', tTest: 'الاختبار', tDict: 'الرسائل',
      hello: 'دليلك لأوراق الإقامة في إسبانيا',
      myCard: 'بطاقة الإقامة ديالي', expiryLabel: 'تاريخ انتهاء بطاقة الإقامة (TIE):',
      daysLeft: 'يوم باقي', daysAgo: 'يوم مرّت على الانتهاء',
      stInfo: (d, date) => `أجل التجديد يُفتح بعد ${d} يوم (${date}). ابدأ بجمع الوثائق من الآن.`,
      stOpen: 'أجل التجديد مفتوح الآن: قدّم طلبك.',
      stSoon: 'باقي وقت قليل! قدّم طلبك في أقرب وقت.',
      stLate: (d) => `انتهت البطاقة. مازال عندك تقريباً ${d} يوم للتجديد (قد تكون هناك غرامة). قدّم الآن.`,
      stOut: 'مرّ أكثر من 90 يوماً على الانتهاء. استشر مختصاً بسرعة.',
      windowNote: 'القاعدة العامة: من 60 يوماً قبل الانتهاء حتى 90 يوماً بعده. تأكد في الموقع الرسمي.',
      addCal: '📅 أضف تذكيراً للتقويم', change: 'تغيير التاريخ', save: 'حفظ',
      quick: 'وصول سريع',
      qTram: 'الإجراءات والوثائق', qTramD: 'لائحة الوثائق لكل إجراء',
      qCita: 'كيف تأخذ موعداً', qCitaD: 'خطوة بخطوة + تحذير من النصب',
      qTest: 'التجديد: أي طريق؟', qTestD: 'اختبار في دقيقة',
      qDict: 'فهم رسالة رسمية', qDictD: 'ألصق الرسالة ونشرح لك',
      hotTitle: 'جديد 2026', hotText: 'إذا حصلت على الإقامة في التسوية الاستثنائية 2026، فهي صالحة لسنة واحدة فقط. اعرف ماذا تفعل قبل انتهائها.',
      open: 'افتح',
      disclaimer: 'تطبيق مستقل، ليس تابعاً للحكومة الإسبانية ولا يقدّم استشارة قانونية. المعلومات للتوجيه فقط وقد تتغير. تأكد دائماً من المواقع الرسمية أو اسأل محامياً أو جمعية.',
      tramTitle: 'الإجراءات', tramSub: 'اختر الإجراء لترى الخطوات ولائحة الوثائق',
      back: '→ رجوع', who: 'لمن؟', steps: 'الخطوات', docs: 'الوثائق المطلوبة', tips: 'نصائح', links: 'روابط رسمية',
      ready: (a, b) => `${a} من ${b} وثائق جاهزة`, reset: 'إعادة تعيين اللائحة',
      citaTitle: 'كيف تأخذ موعداً (Cita previa)', citaSub: 'الموعد الرسمي مجاني. اتبع هذه الخطوات:',
      testTitle: 'تجديد إقامة التسوية 2026: أي طريق يناسبك؟', yes: 'نعم', no: 'لا', restart: 'أعد الاختبار',
      seeDocs: 'شوف لائحة الوثائق',
      testNote: 'هذه النتيجة توجيه عام فقط وليست قراراً قانونياً.',
      dictTitle: 'الرسائل الرسمية', segLetter: 'شرح رسالة', segWords: 'القاموس',
      pasteLabel: 'ألصق هنا نص الرسالة بالإسبانية (من البريد أو DEHú أو صورة نسختها):',
      analyze: 'اشرح الرسالة', clear: 'مسح',
      found: 'الكلمات المهمة في رسالتك', none: 'لم نجد كلمات معروفة. جرّب القاموس أو اسأل مختصاً.',
      deadlines: '⏰ آجال وجدناها في الرسالة', important: 'مهم',
      search: 'ابحث عن كلمة (بالعربية أو الإسبانية)…',
      aiSoon: 'قريباً: صوّر الرسالة بالكاميرا ويشرحها لك الذكاء الاصطناعي بالدارجة.',
      calTitle1: 'أوراقي: فُتح أجل تجديد الإقامة', calTitle2: 'أوراقي: باقي 30 يوماً على انتهاء الإقامة', calTitle3: 'أوراقي: باقي 7 أيام على انتهاء الإقامة',
      calDone: 'تم تحميل ملف التذكير. افتحه لإضافته للتقويم.',
      saved: 'تم الحفظ',
      tCcse: 'CCSE', tMore: 'المزيد', moreTitle: 'كل الأدوات',
      mForms: 'الاستمارات EX', mFormsD: 'أي استمارة لأي إجراء',
      mFees: 'حاسبة الرسوم 790', mFeesD: 'شحال غادي تخلص',
      mLote: 'واش البطاقة واجدة؟', mLoteD: 'تحقق من رقم الدفعة (lote)',
      mOff: 'المكاتب والمحامون', mOffD: 'الأقرب ليك فالخريطة',
      mGuide: 'دليل الحياة في إسبانيا', mGuideD: 'الصحة، البنك، الكراء، العمل…',
      tNews: 'الأخبار', newsTitle: 'أخبار الهجرة والإقامة', latest: 'آخر الأخبار', seeAll: 'كل الأخبار',
      fAll: 'الكل', fBoe: 'رسمي (BOE)', fPress: 'الصحافة', fProv: 'إقليمي', official: 'رسمي',
      newsUpdated: (d) => `آخر تحديث: ${d}`, newsEmpty: 'ما كاين حتى خبر دابا.', newsOffline: 'ما قدرناش نجيبو الأخبار. كنوريو ليك آخر نسخة محفوظة.',
      newsNote: 'العناوين كتجي من الجريدة الرسمية BOE ومن الصحافة عبر Google News. الصحافة ماشي مصدر رسمي: تأكد دائماً قبل ما تدير شي حاجة.',
      origTitle: 'العنوان الأصلي', newBadge: (n) => `${n} جديد`, provHint: 'اختار الإقليم ديالك ف «المكاتب» باش تشوف أخبار الإقليم.',
      formsTitle: 'الاستمارات الرسمية (EX)', formsSub: 'الأرقام حسب النظام الجديد للأجانب (منذ ماي 2025). حمّل دائماً آخر نسخة من الموقع الرسمي لأن الاستمارات القديمة تُرفض.',
      formsLink: 'تحميل الاستمارات من موقع وزارة الإدماج', common: 'الأكثر استعمالاً',
      feesTitle: 'حاسبة رسوم 790', feesSub: 'اختر الإجراء لترى الرسوم التي يجب أداؤها:',
      total: 'المجموع التقريبي', feesNote: 'المبالغ حسب الأمر PJC/617/2025 كما نشرتها عدة مصادر في 2026. تأكد من المبلغ المطبوع على الاستمارة الرسمية قبل الأداء. يُؤدى الرسم في البنك أو أونلاين، واحتفظ بالنسخة المختومة.',
      allFees: 'كل الرسوم',
      loteTitle: 'واش البطاقة ديالي واجدة؟', loteSub: 'بعد البصمات، كتاخد وصل (resguardo) فيه رقم الدفعة (lote) بحال 2026/123. الشرطة كتنشر آخر دفعة واجدة فكل مركز.',
      loteMine: 'رقم الدفعة ديالك (من الوصل):', loteLast: 'آخر دفعة منشورة فالمركز ديالك:',
      loteCheck: 'تحقق', loteReady: '✅ البطاقة ديالك غالباً واجدة! اطلب موعد «RECOGIDA DE TARJETA» وجيب الجواز والوصل (والبطاقة القديمة إذا كان تجديد).',
      loteWait: '⏳ مازال. الدفعة ديالك ما وصلاتش. عاود تحقق من بعد أيام.', loteBad: 'اكتب الرقم بهاد الشكل: 2026/123',
      loteHow: 'كيفاش تعرف آخر دفعة منشورة؟', loteHow1: 'افتح موقع المواعيد الرسمي واختر الإقليم.', loteHow2: 'اختر مركز الشرطة المكتوب فالوصل ديالك.', loteHow3: 'اختر إجراء «Recogida de tarjeta de identidad de extranjero»، وغادي يبان ليك آخر lote.',
      offTitle: 'المكاتب والمحامون', offSub: 'اختر الإقليم ديالك ونفتح ليك الخريطة:', province: 'الإقليم', openMap: 'افتح فالخريطة',
      guideTitle: 'دليل الحياة في إسبانيا',
      ccseTitle: 'تدريب على امتحان CCSE', ccseSub: 'امتحان المعارف الدستورية والثقافية، ضروري للجنسية. 25 سؤال، 45 دقيقة، وكتنجح بـ 15 جواب صحيح.',
      ccseStart: 'ابدأ امتحان تجريبي (25 سؤال)', ccseNote: 'هاد الأسئلة كتبناها حنا للتدريب، وماشي هي الأسئلة الرسمية. قرا الدليل الرسمي ديال معهد سيرفانتس.',
      ccseManual: 'الدليل الرسمي لمعهد سيرفانتس', ccseBest: 'أحسن نتيجة', qOf: (a, b) => `السؤال ${a} من ${b}`,
      next: 'التالي', finish: 'النتيجة', pass: '🎉 نجحت!', fail: 'ما نجحتيش هاد المرة، عاود!', score: (a, b) => `${a} من ${b} صحيحة`,
      review: 'مراجعة الأخطاء', yourAns: 'جوابك', rightAns: 'الجواب الصحيح', again: 'امتحان جديد', showEs: 'السؤال بالإسبانية',
    },
    es: {
      brand: 'MisPapeles', other: 'العربية',
      tHome: 'Inicio', tTram: 'Trámites', tCita: 'Citas', tTest: 'Test', tDict: 'Cartas',
      hello: 'Tu guía de papeles de residencia en España',
      myCard: 'Mi tarjeta de residencia', expiryLabel: 'Fecha de caducidad de tu TIE:',
      daysLeft: 'días restantes', daysAgo: 'días desde la caducidad',
      stInfo: (d, date) => `El plazo de renovación se abre en ${d} días (${date}). Empieza ya a reunir documentos.`,
      stOpen: 'El plazo de renovación está abierto: presenta tu solicitud.',
      stSoon: '¡Queda poco! Presenta tu solicitud cuanto antes.',
      stLate: (d) => `Tu tarjeta ha caducado. Te quedan unos ${d} días para renovar (puede haber multa). Hazlo ya.`,
      stOut: 'Han pasado más de 90 días desde la caducidad. Consulta urgentemente a un profesional.',
      windowNote: 'Regla general: de 60 días antes a 90 días después de la caducidad. Compruébalo en la web oficial.',
      addCal: '📅 Añadir recordatorio al calendario', change: 'Cambiar fecha', save: 'Guardar',
      quick: 'Acceso rápido',
      qTram: 'Trámites y documentos', qTramD: 'Lista de documentos por trámite',
      qCita: 'Cómo pedir cita', qCitaD: 'Paso a paso + aviso de estafas',
      qTest: 'Renovación: ¿qué vía?', qTestD: 'Test de un minuto',
      qDict: 'Entender una carta', qDictD: 'Pega la carta y te la explicamos',
      hotTitle: 'Novedad 2026', hotText: 'Si obtuviste la autorización por la regularización extraordinaria 2026, solo vale un año. Descubre qué hacer antes de que caduque.',
      open: 'Abrir',
      disclaimer: 'App independiente: no pertenece al Gobierno de España ni ofrece asesoramiento jurídico. La información es orientativa y puede cambiar. Comprueba siempre las webs oficiales o consulta a un abogado o asociación.',
      tramTitle: 'Trámites', tramSub: 'Elige un trámite para ver los pasos y los documentos',
      back: '← Volver', who: '¿Para quién?', steps: 'Pasos', docs: 'Documentos necesarios', tips: 'Consejos', links: 'Enlaces oficiales',
      ready: (a, b) => `${a} de ${b} documentos listos`, reset: 'Reiniciar la lista',
      citaTitle: 'Cómo pedir cita previa', citaSub: 'La cita oficial es gratuita. Sigue estos pasos:',
      testTitle: 'Renovar la regularización 2026: ¿qué vía te corresponde?', yes: 'Sí', no: 'No', restart: 'Repetir el test',
      seeDocs: 'Ver la lista de documentos',
      testNote: 'El resultado es una orientación general, no una decisión jurídica.',
      dictTitle: 'Cartas oficiales', segLetter: 'Explicar carta', segWords: 'Diccionario',
      pasteLabel: 'Pega aquí el texto de la carta en español (email, DEHú o copiado de una foto):',
      analyze: 'Explicar la carta', clear: 'Borrar',
      found: 'Palabras importantes de tu carta', none: 'No hemos encontrado palabras conocidas. Prueba el diccionario o consulta a un profesional.',
      deadlines: '⏰ Plazos encontrados en la carta', important: 'Importante',
      search: 'Busca una palabra (en español o árabe)…',
      aiSoon: 'Próximamente: haz una foto de la carta y la IA te la explica en tu idioma.',
      calTitle1: 'MisPapeles: se abre el plazo de renovación', calTitle2: 'MisPapeles: faltan 30 días para la caducidad', calTitle3: 'MisPapeles: faltan 7 días para la caducidad',
      calDone: 'Recordatorio descargado. Ábrelo para añadirlo a tu calendario.',
      saved: 'Guardado',
      tCcse: 'CCSE', tMore: 'Más', moreTitle: 'Todas las herramientas',
      mForms: 'Formularios EX', mFormsD: 'Qué modelo para cada trámite',
      mFees: 'Calculadora tasa 790', mFeesD: 'Cuánto vas a pagar',
      mLote: '¿Está lista mi TIE?', mLoteD: 'Comprueba tu número de lote',
      mOff: 'Oficinas y abogados', mOffD: 'Los más cercanos en el mapa',
      mGuide: 'Guía para vivir en España', mGuideD: 'Sanidad, banco, alquiler, trabajo…',
      tNews: 'Noticias', newsTitle: 'Noticias de extranjería', latest: 'Últimas noticias', seeAll: 'Todas las noticias',
      fAll: 'Todo', fBoe: 'Oficial (BOE)', fPress: 'Prensa', fProv: 'Mi provincia', official: 'Oficial',
      newsUpdated: (d) => `Actualizado: ${d}`, newsEmpty: 'No hay noticias por ahora.', newsOffline: 'No hemos podido cargar las noticias. Te mostramos la última copia guardada.',
      newsNote: 'Los titulares vienen del BOE y de la prensa vía Google News. La prensa no es una fuente oficial: compruébalo siempre antes de actuar.',
      origTitle: 'Título original', newBadge: (n) => `${n} nuevas`, provHint: 'Elige tu provincia en «Oficinas» para ver noticias de tu provincia.',
      formsTitle: 'Formularios oficiales (EX)', formsSub: 'Numeración del nuevo Reglamento de Extranjería (desde mayo de 2025). Descarga siempre la última versión de la web oficial: los modelos antiguos se rechazan.',
      formsLink: 'Descargar formularios en la web del Ministerio de Inclusión', common: 'Los más usados',
      feesTitle: 'Calculadora de tasas 790', feesSub: 'Elige tu trámite para ver qué tasas tienes que pagar:',
      total: 'Total aproximado', feesNote: 'Importes según la Orden PJC/617/2025 tal como los publican varias fuentes en 2026. Comprueba el importe impreso en el modelo oficial antes de pagar. Se paga en el banco u online; guarda el ejemplar sellado.',
      allFees: 'Todas las tasas',
      loteTitle: '¿Está lista mi TIE?', loteSub: 'Tras las huellas te dan un resguardo con un número de lote, por ejemplo 2026/123. La Policía publica el último lote disponible en cada comisaría.',
      loteMine: 'Tu número de lote (del resguardo):', loteLast: 'Último lote publicado en tu comisaría:',
      loteCheck: 'Comprobar', loteReady: '✅ ¡Tu tarjeta probablemente está lista! Pide cita de «RECOGIDA DE TARJETA» y lleva pasaporte y resguardo (y la TIE anterior si es renovación).',
      loteWait: '⏳ Todavía no. Tu lote aún no ha salido. Vuelve a mirar en unos días.', loteBad: 'Escribe el número así: 2026/123',
      loteHow: '¿Cómo ver el último lote publicado?', loteHow1: 'Abre la web oficial de cita previa y elige tu provincia.', loteHow2: 'Elige la comisaría que aparece en tu resguardo.', loteHow3: 'Elige «Recogida de tarjeta de identidad de extranjero»: verás el último lote.',
      offTitle: 'Oficinas y abogados', offSub: 'Elige tu provincia y abrimos el mapa:', province: 'Provincia', openMap: 'Abrir en el mapa',
      guideTitle: 'Guía para vivir en España',
      ccseTitle: 'Practica el examen CCSE', ccseSub: 'Prueba de conocimientos constitucionales y socioculturales, necesaria para la nacionalidad. 25 preguntas, 45 minutos; apruebas con 15 aciertos.',
      ccseStart: 'Empezar simulacro (25 preguntas)', ccseNote: 'Estas preguntas son nuestras, para practicar; no son las preguntas oficiales. Estudia el manual oficial del Instituto Cervantes.',
      ccseManual: 'Manual oficial del Instituto Cervantes', ccseBest: 'Mejor resultado', qOf: (a, b) => `Pregunta ${a} de ${b}`,
      next: 'Siguiente', finish: 'Ver resultado', pass: '🎉 ¡Aprobado!', fail: 'Esta vez no, ¡inténtalo de nuevo!', score: (a, b) => `${a} de ${b} correctas`,
      review: 'Repasar errores', yourAns: 'Tu respuesta', rightAns: 'Respuesta correcta', again: 'Nuevo simulacro', showEs: 'Pregunta en árabe',
    },
  };

  // ---------- state ----------
  const state = load();
  // ?demo=ar|es fills sample data, used only to take store screenshots (nothing is saved).
  const demo = new URLSearchParams(location.search).get('demo');
  if (demo) {
    const d = new Date(Date.now() + 49 * 86400000);
    Object.assign(state, {
      lang: demo === 'es' ? 'es' : 'ar', expiry: d.toISOString().slice(0, 10), province: 'Madrid', feeCase: 'renov',
      checks: { reg2026: { 0: 1, 1: 1, 2: 1, 5: 1 } }, newsSeen: '2000-01-01',
      letter: 'Por medio de la presente se le notifica un requerimiento para que, en el plazo de diez días hábiles, aporte el certificado de antecedentes penales apostillado. De no hacerlo, se le tendrá por desistido y se procederá al archivo del expediente.',
    });
  }
  function load() {
    try { return Object.assign({ lang: 'ar', expiry: '', checks: {}, letter: '', dictTab: 'letter' }, JSON.parse(localStorage.getItem(KEY) || '{}')); }
    catch { return { lang: 'ar', expiry: '', checks: {}, letter: '', dictTab: 'letter' }; }
  }
  function save() { if (!new URLSearchParams(location.search).get('demo')) localStorage.setItem(KEY, JSON.stringify(state)); }
  const L = () => state.lang;
  const S = () => STR[state.lang];
  const tx = (o) => (o ? o[L()] : '');

  // ---------- helpers ----------
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const view = $('#view');
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2600);
  }
  function today() { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function parseDate(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
  function fmtDate(d) {
    return d.toLocaleDateString(L() === 'ar' ? 'ar-MA' : 'es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  function linksHtml(keys) {
    if (!keys || !keys.length) return '';
    return `<div class="card links"><h3>${S().links}</h3>${keys.map((k) => {
      const l = D.LINKS[k];
      return `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(tx(l))}</a>`;
    }).join('')}</div>`;
  }
  const notice = () => `<p class="notice">⚖️ ${S().disclaimer}</p>`;

  // ---------- countdown ----------
  function countdownHtml() {
    const s = S();
    if (!state.expiry || state.editing) {
      return `<div class="card hero">
        <h3>${s.myCard}</h3>
        <label class="field" for="exp">${s.expiryLabel}</label>
        <input type="date" id="exp" value="${esc(state.expiry)}">
        <div class="actions"><button class="btn" id="saveExp" type="button">${s.save}</button></div>
        <p class="muted" style="margin-top:10px">${s.windowNote}</p>
      </div>`;
    }
    const exp = parseDate(state.expiry);
    const diff = Math.round((exp - today()) / DAY);
    let num, unit, cls, msg;
    if (diff > 60) {
      num = diff; unit = s.daysLeft; cls = 'info';
      msg = s.stInfo(diff - 60, fmtDate(new Date(exp.getTime() - 60 * DAY)));
    } else if (diff >= 0) {
      num = diff; unit = s.daysLeft; cls = diff <= 15 ? 'warn' : 'good';
      msg = diff <= 15 ? s.stSoon : s.stOpen;
    } else if (diff >= -90) {
      num = -diff; unit = s.daysAgo; cls = 'bad'; msg = s.stLate(90 + diff);
    } else {
      num = -diff; unit = s.daysAgo; cls = 'bad'; msg = s.stOut;
    }
    return `<div class="card hero">
      <h3>${s.myCard}</h3>
      <div class="muted">${fmtDate(exp)}</div>
      <div class="count"><span class="num">${num}</span><span>${unit}</span></div>
      <div class="status ${cls}">${msg}</div>
      <div class="actions">
        <button class="btn" id="calBtn" type="button">${s.addCal}</button>
        <button class="btn ghost" id="editExp" type="button">${s.change}</button>
      </div>
      <p class="muted" style="margin-top:10px">${s.windowNote}</p>
    </div>`;
  }

  function downloadIcs() {
    const s = S();
    const exp = parseDate(state.expiry);
    const ymd = (d) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
    const ev = (off, title, i) => {
      const d = new Date(exp.getTime() - off * DAY);
      const n = new Date(d.getTime() + DAY);
      return ['BEGIN:VEVENT', `UID:mispapeles-${ymd(exp)}-${i}@mispapeles`, `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${ymd(d)}`, `DTEND;VALUE=DATE:${ymd(n)}`, `SUMMARY:${title}`,
        'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${title}`, 'TRIGGER:-PT15H', 'END:VALARM', 'END:VEVENT'].join('\r\n');
    };
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//MisPapeles//ES', 'CALSCALE:GREGORIAN',
      ev(60, s.calTitle1, 1), ev(30, s.calTitle2, 2), ev(7, s.calTitle3, 3), 'END:VCALENDAR'].join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = 'mispapeles-renovacion.ics';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast(s.calDone);
  }

  // ---------- views ----------
  function vHome() {
    const s = S();
    const tiles = [
      ['#/tramites', '📋', s.qTram, s.qTramD], ['#/citas', '🗓️', s.qCita, s.qCitaD],
      ['#/test', '🧭', s.qTest, s.qTestD], ['#/cartas', '✉️', s.qDict, s.qDictD],
      ['#/lote', '🪪', s.mLote, s.mLoteD], ['#/tasas', '💶', s.mFees, s.mFeesD],
      ['#/ccse', '🎓', s.ccseTitle, s.tCcse], ['#/mas', '➕', s.moreTitle, s.mOffD],
    ];
    return `<h1>${s.hello}</h1>
      ${countdownHtml()}
      ${newsHomeHtml()}
      <a class="row" href="#/t/reg2026">
        <span class="ico">🔄</span>
        <span class="grow"><b>${s.hotTitle}</b><span class="badge">2026</span><br><span class="muted">${s.hotText}</span></span>
        <span class="chev">›</span>
      </a>
      <h2>${s.quick}</h2>
      <div class="grid">${tiles.map(([h, i, t, d]) => `<a class="tile" href="${h}"><span class="ico">${i}</span><b>${t}</b><span class="muted">${d}</span></a>`).join('')}</div>
      ${notice()}`;
  }

  function vTramites() {
    const s = S();
    return `<h1>${s.tramTitle}</h1><p class="muted">${s.tramSub}</p>
      <div class="list">${D.TRAMITES.map((t) => {
        const c = state.checks[t.id] || {};
        const n = t.docs.filter((_, i) => c[i]).length;
        return `<a class="row" href="#/t/${t.id}">
          <span class="ico">${t.icon}</span>
          <span class="grow"><b>${esc(tx(t.title))}</b>${t.hot ? '<span class="badge">2026</span>' : ''}<br>
          <span class="muted">${s.ready(n, t.docs.length)}</span></span>
          <span class="chev">›</span></a>`;
      }).join('')}</div>${notice()}`;
  }

  function vTramite(id) {
    const s = S();
    const t = D.TRAMITES.find((x) => x.id === id);
    if (!t) return vTramites();
    const c = state.checks[t.id] || {};
    const n = t.docs.filter((_, i) => c[i]).length;
    return `<a class="back" href="#/tramites">${s.back}</a>
      <h1>${t.icon} ${esc(tx(t.title))}</h1>
      <div class="card"><p>${esc(tx(t.summary))}</p><p class="muted"><b>${s.who}</b> ${esc(tx(t.who))}</p></div>
      ${t.id === 'reg2026' ? `<a class="row" href="#/test"><span class="ico">🧭</span><span class="grow"><b>${s.qTest}</b><br><span class="muted">${s.qTestD}</span></span><span class="chev">›</span></a>` : ''}
      <h2>${s.docs}</h2>
      <div class="card">
        <div class="muted" id="prog">${s.ready(n, t.docs.length)}</div>
        <div class="progress"><i id="bar" style="width:${(100 * n) / t.docs.length}%"></i></div>
        ${t.docs.map((d, i) => `<label class="check ${c[i] ? 'done' : ''}"><input type="checkbox" data-t="${t.id}" data-i="${i}" ${c[i] ? 'checked' : ''}><span>${esc(tx(d))}</span></label>`).join('')}
        <div class="actions"><button class="btn ghost" id="resetChecks" data-t="${t.id}" type="button">${s.reset}</button></div>
      </div>
      <h2>${s.steps}</h2>
      <div class="card"><ol class="steps">${t.steps.map((x) => `<li>${esc(tx(x))}</li>`).join('')}</ol></div>
      ${t.tips.length ? `<h2>${s.tips}</h2><div class="card"><ul class="tips">${t.tips.map((x) => `<li>${esc(tx(x))}</li>`).join('')}</ul></div>` : ''}
      ${linksHtml(t.links)}${notice()}`;
  }

  function vCitas() {
    const s = S();
    return `<h1>${s.citaTitle}</h1><p class="muted">${s.citaSub}</p>
      <div class="card"><ol class="steps">${D.CITA.steps.map((x) => `<li>${esc(tx(x))}</li>`).join('')}</ol></div>
      <h2>${s.tips}</h2>
      <div class="card"><ul class="tips">${D.CITA.tips.map((x, i) => `<li>${i === 0 ? '<b>' : ''}${esc(tx(x))}${i === 0 ? '</b>' : ''}</li>`).join('')}</ul></div>
      ${linksHtml(D.CITA.links)}${notice()}`;
  }

  // quiz
  let quiz = { step: 0, ans: {}, result: null };
  function quizNext(id, yes) {
    quiz.ans[id] = yes;
    if (id === 'has' && !yes) quiz.result = 'not';
    else if ((id === 'work' || id === 'worked') && yes) quiz.result = 'modify';
    else if (id === 'health' && yes) quiz.result = 'health';
    else if (id === 'sepe') quiz.result = yes ? 'extend' : 'urgent';
    else quiz.step += 1;
    render();
  }
  function vTest() {
    const s = S();
    if (quiz.result) {
      const r = D.RESULTS[quiz.result];
      return `<h1>${s.testTitle}</h1>
        <div class="card"><div class="status ${r.tone === 'good' ? 'good' : r.tone}" style="margin:0 0 10px">${esc(tx(r.title))}</div>
        <p>${esc(tx(r.body))}</p><p class="muted">${s.testNote}</p>
        <div class="actions">${quiz.result !== 'not' ? `<a class="btn" href="#/t/reg2026">${s.seeDocs}</a>` : `<a class="btn" href="#/tramites">${s.tTram}</a>`}
        <button class="btn ghost" id="restart" type="button">${s.restart}</button></div></div>${notice()}`;
    }
    const q = D.QUIZ[quiz.step];
    return `<h1>${s.testTitle}</h1>
      <div class="card"><div class="dots">${D.QUIZ.map((_, i) => `<i class="${i <= quiz.step ? 'on' : ''}"></i>`).join('')}</div>
      <div class="quiz-q">${esc(tx(q.q))}</div>
      <div class="quiz-btns"><button class="btn" data-q="${q.id}" data-a="1" type="button">${s.yes}</button>
      <button class="btn ghost" data-q="${q.id}" data-a="0" type="button">${s.no}</button></div></div>${notice()}`;
  }

  // letters + glossary
  const norm = (ch) => ch.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  function analyze(text) {
    let n = ''; const map = [];
    for (let i = 0; i < text.length; i++) { const c = norm(text[i]); for (const x of c) { n += x; map.push(i); } }
    map.push(text.length);
    const ranges = [];
    D.GLOSSARY.forEach((g, gi) => g.m.forEach((p) => {
      const re = new RegExp(`(?<![a-z0-9@])${p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![a-z0-9])`, 'g');
      let m; while ((m = re.exec(n))) ranges.push({ s: map[m.index], e: map[m.index + m[0].length], gi });
    }));
    ranges.sort((a, b) => a.s - b.s || (b.e - b.s) - (a.e - a.s));
    const kept = []; let end = -1;
    for (const r of ranges) if (r.s >= end) { kept.push(r); end = r.e; }
    let html = ''; let pos = 0;
    for (const r of kept) {
      html += esc(text.slice(pos, r.s)) + `<mark class="${D.GLOSSARY[r.gi].important ? 'imp' : ''}">${esc(text.slice(r.s, r.e))}</mark>`;
      pos = r.e;
    }
    html += esc(text.slice(pos));
    const found = [...new Set(kept.map((r) => r.gi))].sort((a, b) => (D.GLOSSARY[b].important ? 1 : 0) - (D.GLOSSARY[a].important ? 1 : 0));
    const words = { un: 1, una: 1, dos: 2, tres: 3, cinco: 5, diez: 10, quince: 15, veinte: 20, treinta: 30 };
    const dl = []; const re2 = /plazo (?:maximo )?de (\d+|un|una|dos|tres|cinco|diez|quince|veinte|treinta)(?: \(\d+\))? (dias|mes|meses)(?: (habiles|naturales))?/g;
    let m; while ((m = re2.exec(n))) dl.push(text.slice(map[m.index], map[m.index + m[0].length]));
    return { html, found, dl: [...new Set(dl)] };
  }
  function termHtml(g) {
    const s = S();
    return `<div class="term"><span class="es">${esc(g.es)}</span>${g.important ? `<span class="star">● ${s.important}</span>` : ''}
      <div>${esc(L() === 'ar' ? g.ar : g.exp)}</div>${L() === 'ar' ? `<div class="muted" dir="ltr" style="text-align:right">${esc(g.exp)}</div>` : `<div class="muted" dir="rtl">${esc(g.ar)}</div>`}</div>`;
  }
  function vCartas() {
    const s = S();
    const seg = `<div class="seg"><button type="button" data-seg="letter" aria-pressed="${state.dictTab === 'letter'}">${s.segLetter}</button>
      <button type="button" data-seg="words" aria-pressed="${state.dictTab === 'words'}">${s.segWords}</button></div>`;
    if (state.dictTab === 'words') {
      return `<h1>${s.dictTitle}</h1>${seg}<input type="search" id="q" placeholder="${s.search}">
        <div class="card" id="terms" style="margin-top:12px">${D.GLOSSARY.map(termHtml).join('')}</div>${notice()}`;
    }
    let out = '';
    if (state.letter.trim()) {
      const r = analyze(state.letter);
      out = `${r.dl.length ? `<div class="card"><h3>${s.deadlines}</h3><ul class="tips">${r.dl.map((x) => `<li dir="ltr" style="text-align:start">${esc(x)}</li>`).join('')}</ul></div>` : ''}
        <div class="card"><div class="letter">${r.html}</div></div>
        <h2>${s.found}</h2>
        <div class="card">${r.found.length ? r.found.map((i) => termHtml(D.GLOSSARY[i])).join('') : `<p class="muted">${s.none}</p>`}</div>`;
    }
    return `<h1>${s.dictTitle}</h1>${seg}
      <div class="card"><label class="field" for="letter">${s.pasteLabel}</label>
      <textarea id="letter" placeholder="Se le requiere para que, en el plazo de diez días hábiles, aporte...">${esc(state.letter)}</textarea>
      <div class="actions"><button class="btn" id="analyze" type="button">${s.analyze}</button>
      <button class="btn ghost" id="clearLetter" type="button">${s.clear}</button></div>
      <p class="muted" style="margin-top:10px">✨ ${s.aiSoon}</p></div>
      <div id="result">${out}</div>${notice()}`;
  }

  // ---------- more tools ----------
  const X = window.MP_EXTRA;
  const MORE = [
    ['#/citas', '🗓️', 'qCita', 'qCitaD'],
    ['#/test', '🧭', 'qTest', 'qTestD'], ['#/cartas', '✉️', 'qDict', 'qDictD'],
    ['#/formularios', '📝', 'mForms', 'mFormsD'], ['#/tasas', '💶', 'mFees', 'mFeesD'],
    ['#/lote', '🪪', 'mLote', 'mLoteD'], ['#/oficinas', '📍', 'mOff', 'mOffD'],
    ['#/guia', '📚', 'mGuide', 'mGuideD'], ['#/ccse', '🎓', 'ccseTitle', 'tCcse'],
  ];
  const MORE_ROUTES = MORE.map((m) => m[0]).filter((r) => r !== '#/ccse');
  const eur = (n) => n.toLocaleString(L() === 'ar' ? 'ar-MA' : 'es-ES', { style: 'currency', currency: 'EUR' });
  const other = (o) => o[L() === 'ar' ? 'es' : 'ar'];
  const otherDir = () => (L() === 'ar' ? 'ltr' : 'rtl');

  function vMore() {
    const s = S();
    return `<h1>${s.moreTitle}</h1><div class="grid">${MORE.map(([h, i, t, d]) =>
      `<a class="tile" href="${h}"><span class="ico">${i}</span><b>${s[t]}</b><span class="muted">${s[d]}</span></a>`).join('')}</div>${notice()}
      <p class="muted" style="text-align:center"><a href="https://appsnextgen.com/mispapeles/privacy.html" target="_blank" rel="noopener noreferrer">${L() === 'ar' ? 'سياسة الخصوصية' : 'Política de privacidad'}</a></p>`;
  }

  function vForms() {
    const s = S();
    const row = (f) => `<div class="term"><span class="es">${f.n}</span><div>${esc(L() === 'ar' ? f.ar : f.es)}</div>
      <div class="muted" dir="${otherDir()}" style="text-align:start">${esc(L() === 'ar' ? f.es : f.ar)}</div></div>`;
    return `<h1>📝 ${s.formsTitle}</h1><p class="muted">${s.formsSub}</p>
      <h2>${s.common}</h2><div class="card">${X.FORMS.filter((f) => f.hot).map(row).join('')}</div>
      <div class="card">${X.FORMS.filter((f) => !f.hot).map(row).join('')}</div>
      <div class="card links"><a href="${X.FORMS_URL}" target="_blank" rel="noopener noreferrer">${s.formsLink}</a></div>${notice()}`;
  }

  function vTasas() {
    const s = S();
    const c = X.FEE_CASES.find((x) => x.id === state.feeCase) || X.FEE_CASES[0];
    const fees = c.fees.map((k) => X.FEES[k]);
    const sum = fees.reduce((a, f) => a + f.eur, 0);
    return `<h1>💶 ${s.feesTitle}</h1><p class="muted">${s.feesSub}</p>
      <div class="card"><select id="feeCase" class="select">${X.FEE_CASES.map((x) => `<option value="${x.id}" ${x.id === c.id ? 'selected' : ''}>${esc(tx(x))}</option>`).join('')}</select>
      <div style="margin-top:12px">${fees.map((f) => `<div class="fee"><span><b dir="ltr">${f.code}</b><br><span class="muted">${esc(tx(f))}</span></span><b>${eur(f.eur)}</b></div>`).join('')}</div>
      <div class="fee total"><span>${s.total}</span><b>${eur(sum)}</b></div>
      ${c.note ? `<p class="status info">${esc(tx(c.note))}</p>` : ''}</div>
      <p class="notice">${s.feesNote}</p>
      <h2>${s.allFees}</h2><div class="card">${Object.values(X.FEES).map((f) => `<div class="fee"><span><b dir="ltr">${f.code}</b> · ${esc(tx(f))}</span><b>${eur(f.eur)}</b></div>`).join('')}</div>${notice()}`;
  }

  const parseLote = (v) => { const m = String(v || '').trim().match(/^(\d{4})\s*[/-]\s*(\d{1,6})$/); return m ? [Number(m[1]), Number(m[2])] : null; };
  function vLote() {
    const s = S();
    let res = '';
    if (state.loteMine || state.loteLast) {
      const a = parseLote(state.loteMine); const b = parseLote(state.loteLast);
      if (!a || !b) res = `<div class="status bad">${s.loteBad}</div>`;
      else {
        const ready = b[0] > a[0] || (b[0] === a[0] && b[1] >= a[1]);
        res = `<div class="status ${ready ? 'good' : 'warn'}">${ready ? s.loteReady : s.loteWait}</div>`;
      }
    }
    return `<h1>🪪 ${s.loteTitle}</h1><p class="muted">${s.loteSub}</p>
      <div class="card"><label class="field" for="loteMine">${s.loteMine}</label>
      <input class="text" id="loteMine" inputmode="numeric" dir="ltr" placeholder="2026/123" value="${esc(state.loteMine || '')}">
      <label class="field" for="loteLast" style="margin-top:10px">${s.loteLast}</label>
      <input class="text" id="loteLast" inputmode="numeric" dir="ltr" placeholder="2026/150" value="${esc(state.loteLast || '')}">
      <div class="actions"><button class="btn" id="loteBtn" type="button">${s.loteCheck}</button></div>
      <div style="margin-top:10px">${res}</div></div>
      <h2>${s.loteHow}</h2><div class="card"><ol class="steps"><li>${s.loteHow1}</li><li>${s.loteHow2}</li><li>${s.loteHow3}</li></ol></div>
      ${linksHtml(['cita'])}${notice()}`;
  }

  function vOficinas() {
    const s = S();
    const p = state.province || 'Madrid';
    const url = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${q} ${p}`)}`;
    return `<h1>📍 ${s.offTitle}</h1><p class="muted">${s.offSub}</p>
      <div class="card"><label class="field" for="prov">${s.province}</label>
      <select id="prov" class="select" dir="ltr">${X.PROVINCES.map((x) => `<option ${x === p ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
      <div class="list">${X.PLACES.map((pl) => `<a class="row" href="${url(pl.q)}" target="_blank" rel="noopener noreferrer">
        <span class="ico">${pl.icon}</span><span class="grow"><b>${esc(tx(pl))}</b><br><span class="muted">${s.openMap} · ${esc(p)}</span></span><span class="chev">↗</span></a>`).join('')}</div>${notice()}`;
  }

  function vGuia() {
    const s = S();
    return `<h1>📚 ${s.guideTitle}</h1>${X.GUIDE.map((g) => `<details class="card acc"><summary><span class="ico">${g.icon}</span> ${esc(tx(g.t))}</summary>
      <ul class="tips">${g.b.map((x) => `<li>${esc(tx(x))}</li>`).join('')}</ul></details>`).join('')}${notice()}`;
  }

  // CCSE simulator: 10 constitution + 15 society questions, random order.
  let exam = null;
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function newExam() {
    const idx = (cat, n) => shuffle(X.CCSE.map((q, i) => (q.cat === cat ? i : -1)).filter((i) => i >= 0)).slice(0, n);
    const qs = shuffle([...idx('c', 10), ...idx('s', 15)]);
    exam = { qs, ord: qs.map(() => shuffle([0, 1, 2])), ans: [], i: 0 };
  }
  function vCcse() {
    const s = S();
    if (!exam) {
      return `<h1>🎓 ${s.ccseTitle}</h1><div class="card"><p>${s.ccseSub}</p>
        ${state.ccseBest != null ? `<p class="status info">${s.ccseBest}: ${s.score(state.ccseBest, 25)}</p>` : ''}
        <div class="actions"><button class="btn" id="ccseStart" type="button">${s.ccseStart}</button></div></div>
        <p class="notice">${s.ccseNote}</p>${linksHtml(['ccseManual'])}`;
    }
    const n = exam.qs.length;
    if (exam.i >= n) {
      const ok = exam.qs.filter((qi, k) => exam.ans[k] === X.CCSE[qi].a).length;
      const wrong = exam.qs.map((qi, k) => [qi, k]).filter(([qi, k]) => exam.ans[k] !== X.CCSE[qi].a);
      return `<h1>🎓 ${s.ccseTitle}</h1>
        <div class="card"><div class="status ${ok >= 15 ? 'good' : 'bad'}" style="margin:0 0 8px">${ok >= 15 ? s.pass : s.fail}</div>
        <div class="count"><span class="num">${ok}</span><span>/ ${n}</span></div>
        <div class="actions"><button class="btn" id="ccseStart" type="button">${s.again}</button></div></div>
        ${wrong.length ? `<h2>${s.review}</h2><div class="card">${wrong.map(([qi, k]) => {
          const q = X.CCSE[qi];
          return `<div class="term"><b>${esc(tx(q.q))}</b>
            <div class="muted">✗ ${s.yourAns}: ${esc(tx(q.o[exam.ans[k]]))}</div>
            <div style="color:var(--good)">✓ ${s.rightAns}: ${esc(tx(q.o[q.a]))}</div></div>`;
        }).join('')}</div>` : ''}`;
    }
    const q = X.CCSE[exam.qs[exam.i]];
    return `<h1>🎓 ${s.ccseTitle}</h1>
      <div class="card"><div class="muted">${s.qOf(exam.i + 1, n)}</div>
      <div class="progress"><i style="width:${(100 * exam.i) / n}%"></i></div>
      <div class="quiz-q">${esc(tx(q.q))}</div>
      <div class="muted" dir="${otherDir()}" style="text-align:start;margin:-8px 0 12px">${esc(other(q.q))}</div>
      <div class="list">${exam.ord[exam.i].map((k, pos) => `<button class="opt" data-opt="${k}" type="button"><span><b>${'abc'[pos]})</b> ${esc(tx(q.o[k]))}</span>
        <span class="muted" dir="${otherDir()}">${esc(other(q.o[k]))}</span></button>`).join('')}</div></div>`;
  }

  // ---------- router + render ----------
  // ---------- news ----------
  // On GitHub Pages news.json sits next to index.html. The Android build can set window.MP_NEWS_URL to the full URL.
  const androidNewsUrl = (() => { try { return window.Android && window.Android.newsUrl ? window.Android.newsUrl() : ''; } catch { return ''; } })();
  const NEWS_URL = window.MP_NEWS_URL || androidNewsUrl || 'news.json';
  const NEWS_KEY = 'mispapeles_news_v1';
  let news = (() => { try { return JSON.parse(localStorage.getItem(NEWS_KEY)) || null; } catch { return null; } })();
  let newsFailed = false;
  async function loadNews() {
    try {
      let res = await fetch(`${NEWS_URL}?t=${Date.now()}`, { cache: 'no-store' }).catch(() => null);
      // Remote copy unreachable (offline, or Pages not set up yet): fall back to the bundled copy.
      if ((!res || !res.ok) && NEWS_URL !== 'news.json') res = await fetch('news.json');
      if (!res || !res.ok) throw new Error('news');
      const j = await res.json();
      news = { updated: j.updated, items: j.items || [] };
      // First launch: start counting "new" from now instead of showing everything as new.
      if (!state.newsSeen && news.items[0]) { state.newsSeen = news.items[0].date; save(); }
      localStorage.setItem(NEWS_KEY, JSON.stringify(news));
      newsFailed = false;
    } catch { newsFailed = true; }
    const r = route();
    if (r === '#/' || r === '#/noticias') render();
    else renderTabs();
  }
  const provSlug = (p) => p.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_');
  const newCount = () => (news ? news.items.filter((i) => !state.newsSeen || i.date > state.newsSeen).length : 0);
  const newsTitle = (i) => {
    if (L() === 'ar') return i.lang === 'ar' ? i.title : i.title_ar || i.title;
    return i.lang === 'es' ? i.title : i.title_es || i.title;
  };
  const fmtWhen = (iso) => new Date(iso).toLocaleDateString(L() === 'ar' ? 'ar-MA' : 'es-ES', { day: 'numeric', month: 'short' });
  function newsItemHtml(i) {
    const s = S(); const t = newsTitle(i);
    const translated = t !== i.title;
    const dir = /[؀-ۿ]/.test(t) ? 'rtl' : 'ltr';
    return `<a class="news" href="${esc(i.url)}" target="_blank" rel="noopener noreferrer">
      <div class="news-meta">${i.kind === 'boe' ? `<span class="badge off">${s.official}</span>` : ''}<span>${esc(i.source)}</span><span>· ${fmtWhen(i.date)}</span></div>
      <div class="news-t" dir="${dir}">${esc(t)}</div>
      ${translated ? `<div class="muted" dir="${i.lang === 'ar' ? 'rtl' : 'ltr'}" style="text-align:start">${esc(i.title)}</div>` : ''}</a>`;
  }
  function newsHomeHtml() {
    const s = S();
    if (!news || !news.items.length) return '';
    const n = newCount();
    return `<h2>📰 ${s.latest}${n ? `<span class="badge">${s.newBadge(n)}</span>` : ''}</h2>
      <div class="card">${news.items.slice(0, 3).map(newsItemHtml).join('')}
      <div class="actions"><a class="btn ghost" href="#/noticias">${s.seeAll}</a></div></div>`;
  }
  function vNoticias() {
    const s = S();
    const f = state.newsFilter || 'all';
    const slug = state.province ? provSlug(state.province) : '';
    let items = news ? news.items : [];
    if (f === 'boe') items = items.filter((i) => i.kind === 'boe');
    else if (f === 'press') items = items.filter((i) => i.kind === 'press');
    else if (f === 'prov') items = items.filter((i) => slug && (i.prov || []).includes(slug));
    else if (f === 'all') items = items.filter((i) => L() === 'ar' || i.lang === 'es' || i.title_es);
    const seg = [['all', s.fAll], ['boe', s.fBoe], ['press', s.fPress], ['prov', s.fProv]]
      .map(([k, l]) => `<button type="button" data-nf="${k}" aria-pressed="${f === k}">${l}</button>`).join('');
    const body = items.length ? items.map(newsItemHtml).join('') : `<p class="muted">${f === 'prov' && !slug ? s.provHint : s.newsEmpty}</p>`;
    // Opening the page marks everything as read.
    if (news && news.items[0]) { state.newsSeen = news.items[0].date; save(); }
    return `<h1>📰 ${s.newsTitle}</h1>
      ${newsFailed ? `<p class="status warn">${s.newsOffline}</p>` : ''}
      ${news?.updated ? `<p class="muted">${s.newsUpdated(new Date(news.updated).toLocaleString(L() === 'ar' ? 'ar-MA' : 'es-ES', { dateStyle: 'medium', timeStyle: 'short' }))}</p>` : ''}
      <div class="seg">${seg}</div>
      <div class="card">${body}</div>
      <p class="notice">ℹ️ ${s.newsNote}</p>${notice()}`;
  }

  const TABS = [['#/', '🏠', 'tHome'], ['#/tramites', '📋', 'tTram'], ['#/noticias', '📰', 'tNews'], ['#/ccse', '🎓', 'tCcse'], ['#/mas', '➕', 'tMore']];
  function renderTabs() {
    const s = S(); const r = route();
    const active = r.startsWith('#/t/') ? '#/tramites' : MORE_ROUTES.includes(r) ? '#/mas' : r;
    const n = r === '#/noticias' ? 0 : newCount();
    $('#tabs').innerHTML = TABS.map(([h, i, k]) => `<a href="${h}" class="${h === active ? 'on' : ''}"><span class="ti">${i}${h === '#/noticias' && n ? '<i class="dot"></i>' : ''}</span>${s[k]}</a>`).join('');
  }
  function route() { return location.hash || '#/'; }
  function render() {
    const s = S(); const r = route();
    document.documentElement.lang = L();
    document.documentElement.dir = L() === 'ar' ? 'rtl' : 'ltr';
    document.title = L() === 'ar' ? 'أوراقي · MisPapeles' : 'MisPapeles · أوراقي';
    $('#brandName').textContent = s.brand;
    $('#langBtn').textContent = s.other;
    let html;
    if (r.startsWith('#/t/')) html = vTramite(r.slice(4));
    else if (r === '#/tramites') html = vTramites();
    else if (r === '#/citas') html = vCitas();
    else if (r === '#/test') html = vTest();
    else if (r === '#/cartas') html = vCartas();
    else if (r === '#/mas') html = vMore();
    else if (r === '#/formularios') html = vForms();
    else if (r === '#/tasas') html = vTasas();
    else if (r === '#/lote') html = vLote();
    else if (r === '#/oficinas') html = vOficinas();
    else if (r === '#/guia') html = vGuia();
    else if (r === '#/ccse') html = vCcse();
    else if (r === '#/noticias') html = vNoticias();
    else html = vHome();
    view.innerHTML = html;
    renderTabs();
  }

  // ---------- events ----------
  view.addEventListener('click', (e) => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.id === 'saveExp') {
      const v = $('#exp').value; if (!v) return;
      state.expiry = v; state.editing = false; save(); render(); toast(S().saved);
    } else if (t.id === 'editExp') { state.editing = true; render(); }
    else if (t.id === 'calBtn') downloadIcs();
    else if (t.id === 'resetChecks') { delete state.checks[t.dataset.t]; save(); render(); }
    else if (t.dataset.q) quizNext(t.dataset.q, t.dataset.a === '1');
    else if (t.id === 'restart') { quiz = { step: 0, ans: {}, result: null }; render(); }
    else if (t.dataset.seg) { state.dictTab = t.dataset.seg; save(); render(); }
    else if (t.dataset.nf) { state.newsFilter = t.dataset.nf; save(); render(); }
    else if (t.id === 'analyze') { state.letter = $('#letter').value; save(); render(); $('#result').scrollIntoView({ behavior: 'smooth' }); }
    else if (t.id === 'clearLetter') { state.letter = ''; save(); render(); }
    else if (t.id === 'loteBtn') { state.loteMine = $('#loteMine').value; state.loteLast = $('#loteLast').value; save(); render(); }
    else if (t.id === 'ccseStart') { newExam(); render(); window.scrollTo(0, 0); }
    else if (t.dataset.opt) {
      exam.ans[exam.i] = Number(t.dataset.opt); exam.i += 1;
      if (exam.i >= exam.qs.length) {
        const ok = exam.qs.filter((qi, k) => exam.ans[k] === X.CCSE[qi].a).length;
        if (state.ccseBest == null || ok > state.ccseBest) { state.ccseBest = ok; save(); }
      }
      render();
    }
  });
  view.addEventListener('change', (e) => {
    if (e.target.id === 'feeCase') { state.feeCase = e.target.value; save(); render(); return; }
    if (e.target.id === 'prov') { state.province = e.target.value; save(); render(); syncPush(); return; }
    const c = e.target; if (c.type !== 'checkbox' || !c.dataset.t) return;
    const m = (state.checks[c.dataset.t] = state.checks[c.dataset.t] || {});
    if (c.checked) m[c.dataset.i] = 1; else delete m[c.dataset.i];
    save();
    c.closest('.check').classList.toggle('done', c.checked);
    const t = D.TRAMITES.find((x) => x.id === c.dataset.t);
    const n = t.docs.filter((_, i) => m[i]).length;
    $('#prog').textContent = S().ready(n, t.docs.length);
    $('#bar').style.width = `${(100 * n) / t.docs.length}%`;
  });
  view.addEventListener('input', (e) => {
    if (e.target.id !== 'q') return;
    const q = norm(e.target.value.trim());
    $('#terms').innerHTML = D.GLOSSARY.filter((g) => !q || norm(g.es).includes(q) || g.ar.includes(e.target.value.trim()) || norm(g.exp).includes(q))
      .map(termHtml).join('');
  });
  $('#langBtn').addEventListener('click', () => { state.lang = L() === 'ar' ? 'es' : 'ar'; save(); render(); syncPush(); });
  window.addEventListener('hashchange', () => {
    if (route() !== '#/test') quiz = { step: 0, ans: {}, result: null };
    if (route() !== '#/ccse') exam = null;
    render(); window.scrollTo(0, 0);
  });

  // Android app: follow the FCM topics for the chosen language and province.
  function syncPush() {
    try {
      if (window.Android && window.Android.setPush) window.Android.setPush(L(), state.province ? provSlug(state.province) : '');
    } catch { /* not in the Android app */ }
  }

  render();
  syncPush();
  loadNews();
  setInterval(loadNews, 30 * 60 * 1000);
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
