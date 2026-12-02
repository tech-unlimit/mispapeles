// Content for "أوراقي · MisPapeles". Every text is { ar, es }.
// Legal info is general orientation only. Re-check against BOE / official sites before each release.
window.MP_DATA = (() => {
  const LINKS = {
    cita: { url: 'https://icp.administracionelectronica.gob.es/icpplus/index.html', ar: 'موعد الأجانب والشرطة (Cita previa – ICP)', es: 'Cita previa Extranjería y Policía (ICP)' },
    sede: { url: 'https://sede.administracionespublicas.gob.es/', ar: 'المقر الإلكتروني للإدارات (تقديم الطلبات أونلاين)', es: 'Sede electrónica de Administraciones Públicas' },
    clave: { url: 'https://clave.gob.es/', ar: 'نظام Cl@ve (للدخول للخدمات الرسمية)', es: 'Sistema Cl@ve' },
    segsocial: { url: 'https://www.seg-social.es/', ar: 'الضمان الاجتماعي (Vida laboral عبر Importass)', es: 'Seguridad Social (Vida laboral en Importass)' },
    sepe: { url: 'https://www.sepe.es/', ar: 'SEPE – التسجيل كباحث عن عمل', es: 'SEPE – Demandante de empleo' },
    inclusion: { url: 'https://www.inclusion.gob.es/web/migraciones', ar: 'وزارة الإدماج والهجرة', es: 'Ministerio de Inclusión – Migraciones' },
    boe316: { url: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-8284', ar: 'المرسوم الملكي 316/2026 في الجريدة الرسمية BOE', es: 'Real Decreto 316/2026 en el BOE' },
    cervantes: { url: 'https://examenes.cervantes.es/', ar: 'امتحانات معهد سيرفانتس (DELE و CCSE)', es: 'Exámenes Instituto Cervantes (DELE y CCSE)' },
    ccseManual: { url: 'https://examenes.cervantes.es/sites/default/files/manual-ccse-2026-def.pdf', ar: 'الدليل الرسمي لامتحان CCSE 2026 (PDF)', es: 'Manual oficial CCSE 2026 (PDF)' },
    justicia: { url: 'https://sede.mjusticia.gob.es/', ar: 'المقر الإلكتروني لوزارة العدل (الجنسية)', es: 'Sede electrónica Ministerio de Justicia (nacionalidad)' },
  };

  const TRAMITES = [
    {
      id: 'reg2026',
      icon: '🔄',
      hot: true,
      title: { ar: 'تجديد إقامة التسوية الاستثنائية 2026', es: 'Renovar la regularización extraordinaria 2026' },
      summary: {
        ar: 'الإقامة التي أُعطيت في التسوية الاستثنائية (المرسوم 316/2026) صالحة لسنة واحدة. قبل انتهائها يجب اختيار طريق: تعديلها إلى إقامة وعمل إذا كنت تعمل، أو طلب تمديد استثنائي لسنة إذا كنت تبحث عن عمل ومسجلاً في SEPE.',
        es: 'La autorización de la regularización extraordinaria (RD 316/2026) dura un año. Antes de que caduque hay que elegir: modificarla a residencia y trabajo si trabajas, o pedir una prórroga excepcional de un año si buscas empleo activamente y estás inscrito en el SEPE.',
      },
      who: {
        ar: 'كل من حصل على الإقامة عبر التسوية الاستثنائية لسنة 2026.',
        es: 'Quien obtuvo la autorización por la regularización extraordinaria de 2026.',
      },
      steps: [
        { ar: 'اعرف تاريخ انتهاء بطاقتك (TIE) وسجّله في الصفحة الرئيسية للتطبيق.', es: 'Mira la fecha de caducidad de tu TIE y guárdala en la pantalla de inicio.' },
        { ar: 'أجرِ «الاختبار» في التطبيق لتعرف الطريق المناسب لحالتك.', es: 'Haz el «Test» de la app para saber qué vía encaja contigo.' },
        { ar: 'اجمع الوثائق من القائمة أسفله وعلّم على كل وثيقة جاهزة.', es: 'Reúne los documentos de la lista y marca los que ya tengas.' },
        { ar: 'قدّم الطلب داخل الأجل (عادةً من 60 يوماً قبل الانتهاء حتى 90 يوماً بعده) أونلاين عبر المقر الإلكتروني بـ Cl@ve أو شهادة رقمية، أو عبر مهني مختص.', es: 'Presenta la solicitud en plazo (normalmente de 60 días antes a 90 días después de la caducidad) en la sede electrónica con Cl@ve o certificado digital, o mediante un profesional.' },
        { ar: 'احتفظ بوصل التقديم (resguardo): هو دليلك أن طلبك قيد الدراسة.', es: 'Guarda el resguardo de presentación: acredita que tu solicitud está en trámite.' },
        { ar: 'بعد القرار الإيجابي، اطلب موعد البصمات لاستخراج البطاقة الجديدة (انظر «بطاقة TIE»).', es: 'Con la resolución favorable, pide cita de huellas para la nueva tarjeta (ver «Tarjeta TIE»).' },
      ],
      docs: [
        { ar: 'جواز سفر ساري المفعول (نسخة كاملة لكل الصفحات)', es: 'Pasaporte en vigor (copia completa)' },
        { ar: 'بطاقة الإقامة الحالية TIE', es: 'TIE actual' },
        { ar: 'تقرير الحياة المهنية Vida laboral (من Importass)', es: 'Informe de vida laboral (Importass)' },
        { ar: 'عقود العمل وكشوف الأجر (nóminas) — إذا كنت تعمل', es: 'Contratos y nóminas — si trabajas' },
        { ar: 'وثيقة التسجيل في SEPE كباحث عن عمل (DARDE) — إذا لم تكن تعمل', es: 'Inscripción como demandante de empleo en el SEPE (DARDE) — si no trabajas' },
        { ar: 'شهادة السكنى (empadronamiento) محدّثة', es: 'Certificado de empadronamiento actualizado' },
        { ar: 'الاستمارة الرسمية المناسبة (تأكد من رقمها في الموقع الرسمي)', es: 'Formulario oficial correspondiente (comprueba el modelo en la web oficial)' },
        { ar: 'وصل أداء الرسم: نموذج 790 رمز 052', es: 'Tasa pagada: modelo 790 código 052' },
      ],
      tips: [
        { ar: 'لا تنتظر آخر يوم: الطلبات كثيرة جداً هذه السنة لأن مئات الآلاف من الناس سيجددون في نفس الفترة.', es: 'No esperes al último día: este año cientos de miles de personas renuevan a la vez.' },
        { ar: 'إذا لم تكن تعمل، سجّل في SEPE الآن ولا تنتظر.', es: 'Si no trabajas, inscríbete en el SEPE ya, no esperes.' },
        { ar: 'المصادر لا تتفق على كل التفاصيل: راجع النص الرسمي في BOE أو اسأل مختصاً.', es: 'Las fuentes no coinciden en todos los detalles: consulta el BOE o a un profesional.' },
      ],
      links: ['boe316', 'sede', 'clave', 'segsocial', 'sepe'],
    },
    {
      id: 'tie',
      icon: '🪪',
      title: { ar: 'بطاقة الإقامة TIE (البصمات والاستلام)', es: 'Tarjeta TIE (huellas y recogida)' },
      summary: {
        ar: 'بعد الحصول على قرار إيجابي، يجب أخذ البصمات في مركز الشرطة لاستخراج البطاقة، ثم الرجوع لاستلامها.',
        es: 'Tras la resolución favorable hay que tomar las huellas en comisaría para expedir la tarjeta y después recogerla.',
      },
      who: { ar: 'كل من حصل على إقامة جديدة أو تجديد.', es: 'Quien obtiene una autorización nueva o una renovación.' },
      steps: [
        { ar: 'اطلب موعداً في Cita previa واختر الإقليم ثم «POLICÍA – TOMA DE HUELLAS (EXPEDICIÓN DE TARJETA)».', es: 'Pide cita previa, elige provincia y «POLICÍA – TOMA DE HUELLAS (EXPEDICIÓN DE TARJETA)».' },
        { ar: 'في الإقامة الأولى غالباً يجب طلب البطاقة خلال شهر من الإشعار بالقرار.', es: 'En la primera autorización normalmente hay que pedir la tarjeta en el plazo de un mes desde la notificación.' },
        { ar: 'احضر في الموعد بكل الوثائق، وخذ الوصل (resguardo) بعد أخذ البصمات.', es: 'Acude a la cita con todo y guarda el resguardo tras las huellas.' },
        { ar: 'بعد عدة أسابيع اطلب موعد «RECOGIDA DE TARJETA» لاستلامها.', es: 'Unas semanas después pide cita de «RECOGIDA DE TARJETA».' },
      ],
      docs: [
        { ar: 'استمارة EX-17 معمّرة وموقعة', es: 'Formulario EX-17 relleno y firmado' },
        { ar: 'جواز السفر الأصلي + نسخة', es: 'Pasaporte original y copia' },
        { ar: 'القرار الإيجابي (resolución favorable)', es: 'Resolución favorable' },
        { ar: 'صورة شمسية حديثة بخلفية بيضاء', es: 'Foto reciente con fondo blanco' },
        { ar: 'وصل أداء الرسم: نموذج 790 رمز 012', es: 'Tasa pagada: modelo 790 código 012' },
        { ar: 'شهادة السكنى (تطلبها بعض المكاتب)', es: 'Empadronamiento (lo piden algunas oficinas)' },
      ],
      tips: [
        { ar: 'الرسم 790-012 يُؤدى في البنك أو أونلاين قبل الموعد. احتفظ بالنسخة المختومة.', es: 'La tasa 790-012 se paga en el banco u online antes de la cita. Guarda la copia sellada.' },
      ],
      links: ['cita'],
    },
    {
      id: 'arraigo',
      icon: '🏠',
      title: { ar: 'الإقامة بالتجذر (Arraigo)', es: 'Arraigo' },
      summary: {
        ar: 'طريق للحصول على الإقامة لمن يعيش في إسبانيا منذ مدة. منذ ماي 2025 (النظام الجديد للأجانب) هناك أنواع: اجتماعي، اجتماعي-مهني، اجتماعي-تكويني، عائلي، و«فرصة ثانية». أغلبها يتطلب سنتين من الإقامة المتواصلة.',
        es: 'Vía para regularizarse tras un tiempo viviendo en España. Desde mayo de 2025 (nuevo Reglamento) hay arraigo social, sociolaboral, socioformativo, familiar y de segunda oportunidad. La mayoría exige dos años de permanencia continuada.',
      },
      who: { ar: 'من يعيش في إسبانيا بدون إقامة ويستوفي شروط أحد الأنواع.', es: 'Quien vive en España sin autorización y cumple los requisitos de algún tipo.' },
      steps: [
        { ar: 'حدد نوع التجذر المناسب لك (عمل، تكوين، عائلة…).', es: 'Identifica el tipo de arraigo que encaja contigo (trabajo, formación, familia…).' },
        { ar: 'اجمع أدلة الإقامة المتواصلة (شهادة السكنى التاريخية وغيرها).', es: 'Reúne pruebas de permanencia continuada (empadronamiento histórico, etc.).' },
        { ar: 'استخرج شهادة السوابق من المغرب، مصادقاً عليها بالأبوستيل ومترجمة ترجمة محلفة.', es: 'Consigue los antecedentes penales de Marruecos, apostillados y con traducción jurada.' },
        { ar: 'قدّم الطلب أونلاين أو في مكتب الأجانب بالاستمارة EX-10.', es: 'Presenta la solicitud online o en Extranjería con el formulario EX-10.' },
      ],
      docs: [
        { ar: 'جواز سفر ساري (نسخة كاملة)', es: 'Pasaporte en vigor (copia completa)' },
        { ar: 'شهادة السوابق العدلية من المغرب (أبوستيل + ترجمة محلفة)', es: 'Antecedentes penales de Marruecos (apostilla + traducción jurada)' },
        { ar: 'شهادة السكنى التاريخية (empadronamiento histórico)', es: 'Empadronamiento histórico' },
        { ar: 'أدلة أخرى على الإقامة (فواتير، مواعيد طبية، دراسة…)', es: 'Otras pruebas de permanencia (facturas, citas médicas, estudios…)' },
        { ar: 'حسب النوع: عقد عمل / تسجيل في تكوين / وثائق القرابة', es: 'Según el tipo: contrato / matrícula de formación / documentos de parentesco' },
        { ar: 'استمارة EX-10', es: 'Formulario EX-10' },
        { ar: 'وصل الرسم: نموذج 790 رمز 052', es: 'Tasa: modelo 790 código 052' },
      ],
      tips: [
        { ar: 'الوثائق المغربية تحتاج أبوستيل (المغرب عضو في اتفاقية لاهاي) + ترجمة محلفة إلى الإسبانية.', es: 'Los documentos marroquíes necesitan apostilla (Marruecos está en el Convenio de La Haya) y traducción jurada.' },
        { ar: 'احذر من بيع شهادات السكنى أو الفواتير المزورة: هذا قد يُسقط ملفك ويعرّضك للمتابعة.', es: 'Cuidado con la venta de empadronamientos o facturas falsas: puede tumbar tu expediente y traerte problemas legales.' },
      ],
      links: ['sede', 'inclusion'],
    },
    {
      id: 'padron',
      icon: '📍',
      title: { ar: 'شهادة السكنى (Empadronamiento)', es: 'Empadronamiento' },
      summary: {
        ar: 'التسجيل في سجل سكان البلدية. هو أساس تقريباً كل الإجراءات: الصحة، المدرسة، التجذر، التجديد…',
        es: 'Inscripción en el padrón municipal. Es la base de casi todo: sanidad, colegio, arraigo, renovaciones…',
      },
      who: { ar: 'كل من يسكن في إسبانيا، حتى بدون إقامة.', es: 'Todo el que vive en España, incluso sin autorización.' },
      steps: [
        { ar: 'اطلب موعداً في بلدية (Ayuntamiento) المدينة التي تسكن فيها.', es: 'Pide cita en el Ayuntamiento de tu municipio.' },
        { ar: 'احمل وثائق الهوية وما يثبت السكن.', es: 'Lleva identificación y prueba de domicilio.' },
        { ar: 'اطلب «volante» أو «certificado»؛ وللتجذر اطلب الشهادة التاريخية «histórico».', es: 'Pide volante o certificado; para arraigo, el histórico.' },
      ],
      docs: [
        { ar: 'جواز السفر أو NIE/TIE', es: 'Pasaporte o NIE/TIE' },
        { ar: 'عقد الكراء، أو إذن صاحب السكن + نسخة من بطاقته', es: 'Contrato de alquiler, o autorización del titular + copia de su DNI' },
        { ar: 'استمارة التسجيل في البلدية', es: 'Hoja de inscripción padronal' },
      ],
      tips: [
        { ar: 'التسجيل في البلدية حق حتى بدون أوراق. إذا رفضوا بدون سبب، اسأل جمعية أو مساعداً اجتماعياً.', es: 'Empadronarse es un derecho incluso sin papeles. Si te lo niegan sin motivo, consulta a una asociación o trabajador social.' },
      ],
      links: [],
    },
    {
      id: 'reagrupacion',
      icon: '👨‍👩‍👧',
      title: { ar: 'لمّ الشمل العائلي (Reagrupación familiar)', es: 'Reagrupación familiar' },
      summary: {
        ar: 'جلب الزوج(ة) أو الأبناء أو أحياناً الوالدين إلى إسبانيا. يشترط إقامة قانونية، دخلاً كافياً، وسكناً مناسباً.',
        es: 'Traer a cónyuge, hijos o, en algunos casos, padres. Requiere residencia legal, medios económicos suficientes y vivienda adecuada.',
      },
      who: { ar: 'المقيم بشكل قانوني الذي يستوفي الشروط.', es: 'Residente legal que cumpla los requisitos.' },
      steps: [
        { ar: 'تحقق من الشروط (مدة الإقامة، الدخل، السكن) في الموقع الرسمي لأنها تتغير.', es: 'Comprueba los requisitos (residencia, ingresos, vivienda) en la web oficial: cambian.' },
        { ar: 'اطلب تقرير السكن المناسب (informe de vivienda) من البلدية أو الجهة.', es: 'Pide el informe de vivienda adecuada al ayuntamiento o comunidad.' },
        { ar: 'قدّم الطلب بالاستمارة EX-02.', es: 'Presenta la solicitud con el formulario EX-02.' },
        { ar: 'بعد القبول، يطلب أفراد العائلة التأشيرة من القنصلية الإسبانية في المغرب.', es: 'Tras la concesión, el familiar pide el visado en el consulado español en Marruecos.' },
      ],
      docs: [
        { ar: 'استمارة EX-02', es: 'Formulario EX-02' },
        { ar: 'جوازك وبطاقة الإقامة', es: 'Tu pasaporte y TIE' },
        { ar: 'جوازات أفراد العائلة (نسخ كاملة)', es: 'Pasaportes de los familiares (copia completa)' },
        { ar: 'عقد الزواج / رسوم الولادة (أبوستيل + ترجمة محلفة)', es: 'Acta de matrimonio / nacimiento (apostilla + traducción jurada)' },
        { ar: 'إثبات الدخل (عقد، كشوف أجر، Vida laboral)', es: 'Prueba de medios económicos (contrato, nóminas, vida laboral)' },
        { ar: 'تقرير السكن المناسب', es: 'Informe de vivienda adecuada' },
        { ar: 'وصل الرسم: نموذج 790 رمز 052', es: 'Tasa: modelo 790 código 052' },
      ],
      tips: [
        { ar: 'الدخل المطلوب يُحسب على أساس IPREM ويزيد مع كل فرد إضافي.', es: 'Los ingresos exigidos se calculan sobre el IPREM y suben por cada familiar.' },
      ],
      links: ['sede', 'inclusion'],
    },
    {
      id: 'nacionalidad',
      icon: '🇪🇸',
      title: { ar: 'الجنسية الإسبانية بالإقامة', es: 'Nacionalidad por residencia' },
      summary: {
        ar: 'للمغاربة عادةً: 10 سنوات من الإقامة القانونية المتواصلة (سنة واحدة فقط لمن تزوج بإسباني(ة) أو وُلد في إسبانيا). يجب النجاح في امتحاني DELE A2 و CCSE.',
        es: 'Para marroquíes, en general: 10 años de residencia legal y continuada (1 año si estás casado con español/a o naciste en España). Hay que aprobar el DELE A2 y el CCSE.',
      },
      who: { ar: 'المقيم القانوني الذي أتم المدة المطلوبة.', es: 'Residente legal que cumple el tiempo exigido.' },
      steps: [
        { ar: 'سجّل في امتحاني DELE A2 و CCSE لدى معهد سيرفانتس.', es: 'Inscríbete al DELE A2 y al CCSE en el Instituto Cervantes.' },
        { ar: 'استخرج عقد الولادة وشهادة السوابق من المغرب (أبوستيل + ترجمة محلفة).', es: 'Consigue partida de nacimiento y antecedentes de Marruecos (apostilla + traducción jurada).' },
        { ar: 'أدِّ الرسم وقدّم الطلب أونلاين في المقر الإلكتروني لوزارة العدل.', es: 'Paga la tasa y presenta la solicitud online en la sede del Ministerio de Justicia.' },
        { ar: 'تابع الملف أونلاين وأجب عن أي طلب وثائق (requerimiento) داخل الأجل.', es: 'Sigue el expediente online y responde a cualquier requerimiento en plazo.' },
      ],
      docs: [
        { ar: 'جواز السفر وبطاقة الإقامة', es: 'Pasaporte y TIE' },
        { ar: 'عقد الولادة (أبوستيل + ترجمة محلفة)', es: 'Partida de nacimiento (apostilla + traducción jurada)' },
        { ar: 'شهادة السوابق من المغرب (أبوستيل + ترجمة محلفة)', es: 'Antecedentes penales de Marruecos (apostilla + traducción jurada)' },
        { ar: 'شهادة DELE A2 أو أعلى', es: 'Diploma DELE A2 o superior' },
        { ar: 'شهادة CCSE', es: 'Certificado CCSE' },
        { ar: 'شهادة السكنى', es: 'Certificado de empadronamiento' },
        { ar: 'وصل الرسم: نموذج 790 رمز 026', es: 'Tasa: modelo 790 código 026' },
      ],
      tips: [
        { ar: 'الإقامة يجب أن تكون متواصلة: الغياب الطويل عن إسبانيا قد يُحسب ضدك.', es: 'La residencia debe ser continuada: ausencias largas pueden perjudicarte.' },
      ],
      links: ['justicia', 'cervantes'],
    },
    {
      id: 'vidalaboral',
      icon: '💼',
      title: { ar: 'الضمان الاجتماعي و Vida laboral', es: 'Seguridad Social y vida laboral' },
      summary: {
        ar: 'تقرير Vida laboral يبيّن كل أيام عملك المصرح بها. تحتاجه في التجديد ولمّ الشمل والجنسية.',
        es: 'El informe de vida laboral muestra todos tus días cotizados. Lo necesitas para renovar, reagrupar o pedir la nacionalidad.',
      },
      who: { ar: 'كل من اشتغل بعقد أو كمستقل (autónomo).', es: 'Quien ha trabajado por cuenta ajena o como autónomo.' },
      steps: [
        { ar: 'ادخل إلى Importass في موقع الضمان الاجتماعي أو التطبيق الرسمي.', es: 'Entra en Importass desde la web o la app oficial de la Seguridad Social.' },
        { ar: 'تحقق من هويتك (رسالة SMS للهاتف المسجل، أو Cl@ve).', es: 'Identifícate (SMS al móvil registrado o Cl@ve).' },
        { ar: 'اختر «Informe de vida laboral» وحمّل الملف PDF.', es: 'Elige «Informe de vida laboral» y descarga el PDF.' },
      ],
      docs: [
        { ar: 'رقم الضمان الاجتماعي (NAF/NUSS)', es: 'Número de afiliación (NAF/NUSS)' },
        { ar: 'NIE أو TIE', es: 'NIE o TIE' },
        { ar: 'رقم هاتف مسجل لدى الضمان الاجتماعي', es: 'Móvil registrado en la Seguridad Social' },
      ],
      tips: [
        { ar: 'إذا كان رقم هاتفك غير مسجل، يمكن تسجيله أونلاين أو في مكتب الضمان الاجتماعي.', es: 'Si tu móvil no está registrado, puedes darlo de alta online o en una oficina.' },
      ],
      links: ['segsocial', 'clave'],
    },
  ];

  const CITA = {
    steps: [
      { ar: 'افتح موقع المواعيد الرسمي (الرابط أسفله).', es: 'Abre la web oficial de cita previa (enlace abajo).' },
      { ar: 'اختر الإقليم (Provincia) الذي تسكن فيه ثم اضغط «Aceptar».', es: 'Elige tu provincia y pulsa «Aceptar».' },
      { ar: 'اختر الإجراء (Trámite) المناسب. مثال: «TOMA DE HUELLAS» للبصمات.', es: 'Elige el trámite. Ejemplo: «TOMA DE HUELLAS».' },
      { ar: 'اقرأ المعلومات واضغط «Entrar»، ثم أدخل NIE أو رقم الجواز، والاسم، والجنسية.', es: 'Lee la información, pulsa «Entrar» e introduce NIE o pasaporte, nombre y nacionalidad.' },
      { ar: 'اضغط «Solicitar Cita» واختر المكتب والتاريخ إذا كانت هناك مواعيد.', es: 'Pulsa «Solicitar Cita» y elige oficina y fecha si hay huecos.' },
      { ar: 'أدخل هاتفك وبريدك، وأكّد الموعد بالرمز الذي يصلك، واحفظ رقم التأكيد.', es: 'Introduce teléfono y email, confirma con el código recibido y guarda el justificante.' },
    ],
    tips: [
      { ar: 'المواعيد الرسمية مجانية 100%. أي شخص يبيع لك موعداً يرتكب مخالفة، ولا تدفع له.', es: 'La cita oficial es 100% gratuita. Quien te venda una cita comete una irregularidad: no pagues.' },
      { ar: 'جرّب في أوقات مختلفة من اليوم، فالمواعيد الجديدة تُفتح على دفعات.', es: 'Prueba a distintas horas: los huecos nuevos se liberan por tandas.' },
      { ar: 'إذا لم تجد مكاتب في مدينتك، جرّب مكاتب أخرى في نفس الإقليم.', es: 'Si no hay hueco en tu ciudad, prueba otras oficinas de la provincia.' },
      { ar: 'لا تستعمل الموعد لإجراء غير الذي اخترته: قد يرفضون استقبالك.', es: 'No uses una cita para un trámite distinto: pueden no atenderte.' },
      { ar: 'كثير من الطلبات (التجديد، التجذر…) يمكن تقديمها أونلاين بدون موعد عبر المقر الإلكتروني.', es: 'Muchas solicitudes (renovación, arraigo…) se presentan online sin cita en la sede electrónica.' },
    ],
    links: ['cita', 'sede', 'clave'],
  };

  // Renewal quiz for the 2026 regularization permit.
  const QUIZ = [
    { id: 'has', q: { ar: 'هل حصلت على الإقامة عبر التسوية الاستثنائية 2026 (صالحة لسنة)؟', es: '¿Obtuviste la autorización por la regularización extraordinaria 2026 (válida un año)?' } },
    { id: 'work', q: { ar: 'هل تعمل الآن بعقد أو كمستقل (autónomo) ومصرّح بك في الضمان الاجتماعي؟', es: '¿Trabajas ahora con contrato o como autónomo y estás dado de alta?' } },
    { id: 'worked', q: { ar: 'هل اشتغلت مدة مهمة خلال هذه السنة (تظهر في Vida laboral)؟', es: '¿Has trabajado un tiempo importante este año (consta en tu vida laboral)?' } },
    { id: 'health', q: { ar: 'هل لديك مرض خطير أو إعاقة تمنعك من العمل؟', es: '¿Tienes una enfermedad grave o discapacidad que te impide trabajar?' } },
    { id: 'sepe', q: { ar: 'هل أنت مسجل في SEPE كباحث عن عمل وتبحث بنشاط؟', es: '¿Estás inscrito en el SEPE como demandante de empleo y buscas activamente?' } },
  ];

  const RESULTS = {
    not: {
      tone: 'info',
      title: { ar: 'هذا الاختبار خاص بإقامة التسوية 2026', es: 'Este test es para la regularización 2026' },
      body: { ar: 'لحالتك، انظر قسم «الإجراءات»: التجذر، لمّ الشمل، أو تجديد الإقامة العادية.', es: 'Para tu caso, mira «Trámites»: arraigo, reagrupación o renovación ordinaria.' },
    },
    modify: {
      tone: 'good',
      title: { ar: 'الطريق الأقرب: تعديل الإقامة إلى «إقامة وعمل»', es: 'Vía probable: modificación a residencia y trabajo' },
      body: {
        ar: 'بما أنك تعمل، يمكنك غالباً طلب تعديل إقامتك إلى إقامة وعمل (قد تصل إلى 4 سنوات حسب حالتك). قدّم الطلب ابتداءً من شهرين قبل انتهاء البطاقة. جهّز: Vida laboral، العقود، كشوف الأجر، وشهادة السكنى.',
        es: 'Como trabajas, probablemente puedes pedir la modificación a residencia y trabajo (puede llegar a 4 años según tu caso). Preséntala desde dos meses antes de la caducidad. Prepara vida laboral, contratos, nóminas y empadronamiento.',
      },
    },
    extend: {
      tone: 'warn',
      title: { ar: 'الطريق الأقرب: التمديد الاستثنائي لسنة واحدة', es: 'Vía probable: prórroga excepcional de un año' },
      body: {
        ar: 'إذا لم تكن تعمل لكنك مسجل في SEPE وتبحث عن عمل بنشاط، فالمرسوم يتيح تمديداً استثنائياً لسنة. احتفظ بكل ما يثبت بحثك عن العمل (طلبات، تكوينات، مقابلات).',
        es: 'Si no trabajas pero estás inscrito en el SEPE y buscas empleo activamente, el RD prevé una prórroga excepcional de un año. Guarda pruebas de tu búsqueda (candidaturas, cursos, entrevistas).',
      },
    },
    health: {
      tone: 'warn',
      title: { ar: 'حالة خاصة: مرض أو إعاقة', es: 'Caso especial: enfermedad o discapacidad' },
      body: {
        ar: 'يوجد تمديد خاص في حالات تمنع من العمل مثل المرض الخطير أو الإعاقة، لكنه ليس تلقائياً. اجمع التقارير الطبية واستشر مختصاً (محامي أو جمعية) قبل التقديم.',
        es: 'Existe una prórroga especial cuando hay circunstancias que impiden trabajar (enfermedad grave, discapacidad), pero no es automática. Reúne informes médicos y consulta a un profesional o asociación.',
      },
    },
    urgent: {
      tone: 'bad',
      title: { ar: 'تنبيه: تحرّك الآن', es: 'Atención: actúa ya' },
      body: {
        ar: 'لا تعمل ولست مسجلاً في SEPE. سجّل في SEPE فوراً كباحث عن عمل، وابدأ بجمع ما يثبت بحثك، واستشر مختصاً قبل انتهاء البطاقة.',
        es: 'No trabajas y no estás inscrito en el SEPE. Inscríbete ya como demandante de empleo, reúne pruebas de búsqueda y consulta a un profesional antes de la caducidad.',
      },
    },
  };

  // Glossary of words found in official letters. `m` = match patterns (lowercase, no accents).
  const GLOSSARY = [
    { es: 'Requerimiento', m: ['requerimiento', 'se le requiere', 'requiere'], ar: 'طلب رسمي لإكمال ملفك أو إرسال وثائق ناقصة. غالباً لديك 10 أيام عمل للرد. إذا لم تُجب، قد يُغلق ملفك.', exp: 'Petición para completar tu expediente. Suele dar 10 días hábiles. Si no respondes, pueden archivarlo.', important: true },
    { es: 'Subsanación / Subsanar', m: ['subsanacion', 'subsanar', 'subsane'], ar: 'تصحيح أو إكمال خطأ أو نقص في ملفك داخل أجل محدد.', exp: 'Corregir o completar un defecto del expediente en plazo.', important: true },
    { es: 'Plazo', m: ['plazo'], ar: 'الأجل أو المدة المحددة للقيام بشيء. انتبه لنوع الأيام: عمل أو تقويمية.', exp: 'Tiempo máximo para hacer algo. Fíjate si son días hábiles o naturales.', important: true },
    { es: 'Días hábiles', m: ['dias habiles', 'habiles'], ar: 'أيام العمل: لا تُحسب السبت والأحد والعطل الرسمية.', exp: 'No cuentan sábados, domingos ni festivos.' },
    { es: 'Días naturales', m: ['dias naturales', 'naturales'], ar: 'أيام تقويمية: تُحسب كل الأيام بما فيها العطل.', exp: 'Cuentan todos los días, incluidos festivos.' },
    { es: 'Resolución favorable / Concesión', m: ['favorable', 'concesion', 'se concede', 'conceder'], ar: 'قرار إيجابي: تم قبول طلبك. الخطوة التالية غالباً موعد البصمات.', exp: 'Te han concedido lo solicitado. Lo siguiente suele ser la cita de huellas.' },
    { es: 'Resolución desfavorable / Denegación', m: ['desfavorable', 'denegacion', 'denegatoria', 'se deniega', 'denegar'], ar: 'قرار سلبي: تم رفض طلبك. يمكنك الطعن داخل الأجل.', exp: 'Te han denegado la solicitud. Puedes recurrir en plazo.', important: true },
    { es: 'Archivo del expediente', m: ['archivo', 'archivar', 'archiva'], ar: 'تم إغلاق الملف بدون دراسته (غالباً لعدم الرد على طلب وثائق).', exp: 'Cierran el expediente sin resolver el fondo (a menudo por no responder a un requerimiento).', important: true },
    { es: 'Desistimiento', m: ['desistimiento', 'desistido', 'desiste'], ar: 'اعتبار أنك تخليت عن طلبك.', exp: 'Se considera que has abandonado la solicitud.', important: true },
    { es: 'Recurso de reposición', m: ['reposicion'], ar: 'طعن أمام نفس الإدارة. الأجل عادةً شهر واحد من الإشعار.', exp: 'Recurso ante el mismo órgano. Plazo general: un mes desde la notificación.', important: true },
    { es: 'Recurso de alzada', m: ['alzada'], ar: 'طعن أمام الجهة الأعلى من التي أصدرت القرار. الأجل عادةً شهر.', exp: 'Recurso ante el órgano superior. Plazo general: un mes.' },
    { es: 'Recurso contencioso-administrativo', m: ['contencioso'], ar: 'طعن أمام المحكمة الإدارية. الأجل عادةً شهران. يحتاج محامياً.', exp: 'Recurso ante los tribunales. Plazo general: dos meses. Necesita abogado.' },
    { es: 'Silencio administrativo', m: ['silencio administrativo', 'silencio'], ar: 'عندما لا تجيب الإدارة في الأجل. في أغلب إجراءات الأجانب يعتبر الصمت رفضاً.', exp: 'Cuando la Administración no responde en plazo. En extranjería suele ser negativo.' },
    { es: 'Notificación', m: ['notificacion', 'notifica', 'notificado'], ar: 'الإشعار الرسمي بقرار أو طلب. الآجال تبدأ من يوم الإشعار.', exp: 'Comunicación oficial. Los plazos empiezan a contar desde ella.' },
    { es: 'Notificación electrónica / DEHú', m: ['dehu', 'direccion electronica habilitada', 'comparecencia', 'sede electronica'], ar: 'إشعار إلكتروني. انتبه: إذا لم تفتحه خلال 10 أيام، يُعتبر أنك توصلت به.', exp: 'Notificación online. Si no la abres en 10 días naturales, se entiende practicada.', important: true },
    { es: 'Expediente', m: ['expediente'], ar: 'ملفك لدى الإدارة. احتفظ برقمه دائماً.', exp: 'Tu caso en la Administración. Guarda siempre el número.' },
    { es: 'Resguardo / Justificante', m: ['resguardo', 'justificante'], ar: 'وصل يثبت أنك قدّمت طلباً. احتفظ به جيداً.', exp: 'Comprobante de que has presentado algo. Guárdalo.' },
    { es: 'Prórroga', m: ['prorroga', 'prorrogar'], ar: 'تمديد مدة الإقامة أو الأجل.', exp: 'Ampliación del plazo o de la vigencia.' },
    { es: 'Renovación', m: ['renovacion', 'renovar'], ar: 'تجديد الإقامة قبل أو بعد انتهائها داخل الأجل.', exp: 'Renovar la autorización dentro del plazo.' },
    { es: 'Modificación', m: ['modificacion'], ar: 'تغيير نوع الإقامة (مثلاً من التسوية إلى إقامة وعمل).', exp: 'Cambio de tipo de autorización (p. ej. a residencia y trabajo).' },
    { es: 'Caducidad / Caducada', m: ['caducidad', 'caducada', 'caducado', 'caduca'], ar: 'انتهاء الصلاحية.', exp: 'Fin de la validez.' },
    { es: 'Autorización de residencia y trabajo', m: ['residencia y trabajo'], ar: 'إقامة تسمح لك بالسكن والعمل في إسبانيا.', exp: 'Permite residir y trabajar en España.' },
    { es: 'Cuenta ajena / Cuenta propia', m: ['cuenta ajena', 'cuenta propia'], ar: 'العمل عند مشغّل (ajena) أو لحسابك الخاص كمستقل (propia).', exp: 'Trabajar para una empresa (ajena) o como autónomo (propia).' },
    { es: 'Arraigo', m: ['arraigo'], ar: 'التجذر: إقامة بسبب ارتباطك بإسبانيا (عمل، تكوين، عائلة…).', exp: 'Autorización por vínculos con España (trabajo, formación, familia…).' },
    { es: 'Reagrupación familiar', m: ['reagrupacion', 'reagrupante', 'reagrupado'], ar: 'لمّ الشمل العائلي.', exp: 'Traer a familiares a España.' },
    { es: 'Empadronamiento / Padrón', m: ['empadronamiento', 'padron', 'empadronado'], ar: 'شهادة السكنى في البلدية.', exp: 'Inscripción en el padrón municipal.' },
    { es: 'Vida laboral', m: ['vida laboral'], ar: 'تقرير بكل أيام عملك المصرح بها في الضمان الاجتماعي.', exp: 'Informe de tus días cotizados.' },
    { es: 'Alta / Baja en Seguridad Social', m: ['alta en', 'dado de alta', 'baja en'], ar: 'Alta: التصريح بك كعامل. Baja: انتهاء التصريح.', exp: 'Alta: empiezas a cotizar. Baja: dejas de cotizar.' },
    { es: 'Demandante de empleo / DARDE', m: ['demandante de empleo', 'darde'], ar: 'مسجل في SEPE كباحث عن عمل. DARDE هي الورقة التي تثبت ذلك.', exp: 'Inscrito en el SEPE. El DARDE lo acredita.' },
    { es: 'Tasa / Modelo 790', m: ['tasa', 'modelo 790', '790'], ar: 'الرسم الذي يجب أداؤه قبل تقديم الطلب. الرمز يتغير حسب الإجراء (012، 052، 026…).', exp: 'Tasa que se paga antes de presentar. El código depende del trámite.' },
    { es: 'Toma de huellas', m: ['huellas', 'huella'], ar: 'أخذ البصمات في الشرطة لاستخراج البطاقة.', exp: 'Toma de huellas en Policía para la tarjeta.' },
    { es: 'TIE', m: ['tie', 'tarjeta de identidad de extranjero'], ar: 'بطاقة إقامة الأجنبي.', exp: 'Tarjeta de Identidad de Extranjero.' },
    { es: 'NIE', m: ['nie', 'numero de identidad de extranjero'], ar: 'رقم هوية الأجنبي (رقم شخصي ثابت).', exp: 'Número de Identidad de Extranjero.' },
    { es: 'Antecedentes penales', m: ['antecedentes penales', 'antecedentes'], ar: 'شهادة السوابق العدلية.', exp: 'Certificado de antecedentes penales.' },
    { es: 'Apostilla', m: ['apostilla', 'apostillado'], ar: 'ختم رسمي يجعل الوثيقة الأجنبية صالحة في إسبانيا.', exp: 'Sello que valida un documento extranjero.' },
    { es: 'Traducción jurada', m: ['traduccion jurada', 'traductor jurado'], ar: 'ترجمة محلّفة يقوم بها مترجم معتمد.', exp: 'Traducción hecha por traductor jurado oficial.' },
    { es: 'Informe de integración / esfuerzo de integración', m: ['esfuerzo de integracion', 'informe de integracion', 'integracion'], ar: 'تقرير يثبت اندماجك (لغة، تكوين، مشاركة…).', exp: 'Informe que acredita tu integración (idioma, formación…).' },
    { es: 'Informe de vivienda', m: ['informe de vivienda', 'vivienda adecuada'], ar: 'تقرير يثبت أن السكن مناسب (للمّ الشمل).', exp: 'Acredita que la vivienda es adecuada (reagrupación).' },
    { es: 'Medios económicos / IPREM', m: ['medios economicos', 'iprem'], ar: 'الدخل الكافي. IPREM هو المرجع لحساب المبلغ المطلوب.', exp: 'Ingresos suficientes. El IPREM es la referencia.' },
    { es: 'Oficina de Extranjería / Subdelegación', m: ['oficina de extranjeria', 'subdelegacion', 'delegacion del gobierno'], ar: 'المكتب الذي يدرس طلبات الإقامة في إقليمك.', exp: 'Oficina que tramita las autorizaciones en tu provincia.' },
    { es: 'Comisaría', m: ['comisaria'], ar: 'مركز الشرطة (للبصمات والبطاقات).', exp: 'Comisaría de Policía (huellas y tarjetas).' },
    { es: 'Certificado digital / Cl@ve', m: ['certificado digital', 'cl@ve', 'clave pin', 'clave'], ar: 'وسائل الدخول للخدمات الرسمية أونلاين.', exp: 'Sistemas para identificarte online.' },
    { es: 'Nómina', m: ['nomina', 'nominas'], ar: 'كشف الأجر الشهري.', exp: 'Recibo mensual del salario.' },
    { es: 'Autónomo', m: ['autonomo'], ar: 'عامل مستقل يعمل لحسابه.', exp: 'Trabajador por cuenta propia.' },
    { es: 'Acuse de recibo', m: ['acuse de recibo'], ar: 'إشعار بالتوصل.', exp: 'Confirmación de recepción.' },
  ];

  return { LINKS, TRAMITES, CITA, QUIZ, RESULTS, GLOSSARY };
})();
