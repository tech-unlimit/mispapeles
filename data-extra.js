// Extra content: forms, fees, CCSE practice, Spain guide, provinces.
// Fees: amounts cited by several 2026 guides (Orden PJC/617/2025). Always re-check before each release.
window.MP_EXTRA = (() => {
  const FORMS_URL = 'https://www.inclusion.gob.es/web/migraciones';
  const FORMS = [
    { n: 'EX-10', es: 'Circunstancias excepcionales: arraigos (social, sociolaboral, socioformativo, familiar) y razones humanitarias', ar: 'ظروف استثنائية: التجذر بأنواعه (اجتماعي، مهني، تكويني، عائلي) والأسباب الإنسانية', hot: true },
    { n: 'EX-02', es: 'Reagrupación familiar', ar: 'لمّ الشمل العائلي', hot: true },
    { n: 'EX-17', es: 'Tarjeta de Identidad de Extranjero (TIE) – Policía, con cita', ar: 'بطاقة إقامة الأجنبي TIE – في الشرطة بموعد', hot: true },
    { n: 'EX-15', es: 'NIE y certificados – Policía, con cita', ar: 'رقم NIE والشهادات – في الشرطة بموعد', hot: true },
    { n: 'EX-26', es: 'Modificación de una autorización (cambiar de tipo de permiso)', ar: 'تعديل الإقامة (تغيير نوع الرخصة)', hot: true },
    { n: 'EX-11', es: 'Residencia de larga duración y larga duración-UE', ar: 'الإقامة طويلة المدة (والإقامة طويلة المدة-الاتحاد الأوروبي)' },
    { n: 'EX-01', es: 'Residencia no lucrativa (sin trabajar)', ar: 'إقامة بدون عمل (غير ربحية)' },
    { n: 'EX-03', es: 'Residencia y trabajo por cuenta ajena', ar: 'إقامة وعمل عند مشغّل' },
    { n: 'EX-07', es: 'Residencia y trabajo por cuenta propia (autónomos)', ar: 'إقامة وعمل لحسابك (مستقل)' },
    { n: 'EX-24', es: 'Familiares de personas españolas', ar: 'أفراد عائلة مواطن إسباني' },
    { n: 'EX-19', es: 'Tarjeta de familiar de ciudadano de la UE', ar: 'بطاقة فرد عائلة مواطن أوروبي' },
    { n: 'EX-18', es: 'Registro de ciudadano de la UE', ar: 'تسجيل مواطن الاتحاد الأوروبي' },
    { n: 'EX-00', es: 'Estancia de larga duración (estudios, investigación, voluntariado)', ar: 'إقامة طويلة للدراسة أو البحث أو التطوع' },
    { n: 'EX-13', es: 'Autorización de regreso (viajar mientras se tramita)', ar: 'رخصة العودة (للسفر خلال دراسة الملف)' },
    { n: 'EX-25', es: 'Menores extranjeros', ar: 'القاصرون الأجانب' },
  ];

  // code, label, amount (EUR)
  const FEES = {
    '012a': { code: '790-012', es: 'Primera TIE', ar: 'أول بطاقة TIE', eur: 16.08 },
    '012r': { code: '790-012', es: 'TIE por renovación / prórroga', ar: 'بطاقة TIE عند التجديد', eur: 19.30 },
    '012l': { code: '790-012', es: 'TIE de larga duración', ar: 'بطاقة TIE طويلة المدة', eur: 21.87 },
    '012n': { code: '790-012', es: 'Asignación de NIE / certificado', ar: 'رقم NIE / شهادة', eur: 9.84 },
    '012u': { code: '790-012', es: 'Familiar de español / certificado UE', ar: 'فرد عائلة إسباني / شهادة أوروبية', eur: 12.00 },
    '052e': { code: '790-052', es: 'Autorización por arraigo / circunstancias excepcionales', ar: 'رخصة التجذر / الظروف الاستثنائية', eur: 38.28 },
    '052r': { code: '790-052', es: 'Renovación de residencia temporal', ar: 'تجديد الإقامة المؤقتة', eur: 16.40 },
    '052f': { code: '790-052', es: 'Reagrupación familiar (autorización inicial)', ar: 'لمّ الشمل (الرخصة الأولى)', eur: 10.94 },
    '052l': { code: '790-052', es: 'Residencia de larga duración', ar: 'الإقامة طويلة المدة', eur: 21.87 },
    '026': { code: '790-026', es: 'Nacionalidad por residencia', ar: 'الجنسية بالإقامة', eur: 104.05 },
  };
  const FEE_CASES = [
    { id: 'renov', es: 'Renovar mi residencia temporal', ar: 'تجديد إقامتي المؤقتة', fees: ['052r', '012r'] },
    { id: 'arraigo', es: 'Pedir arraigo (primera vez)', ar: 'طلب التجذر (أول مرة)', fees: ['052e', '012a'] },
    { id: 'tie1', es: 'Sacar mi primera TIE', ar: 'استخراج أول بطاقة TIE', fees: ['012a'] },
    { id: 'tieR', es: 'Sacar la TIE tras renovar', ar: 'استخراج البطاقة بعد التجديد', fees: ['012r'] },
    { id: 'reag', es: 'Reagrupar a un familiar', ar: 'لمّ شمل فرد من العائلة', fees: ['052f'], note: { es: 'Después, el familiar paga su propia TIE (790-012).', ar: 'بعد وصوله، يؤدي فرد العائلة رسم بطاقته (790-012).' } },
    { id: 'larga', es: 'Residencia de larga duración', ar: 'الإقامة طويلة المدة', fees: ['052l', '012l'] },
    { id: 'nie', es: 'Certificado de NIE', ar: 'شهادة NIE', fees: ['012n'] },
    { id: 'nac', es: 'Nacionalidad española', ar: 'الجنسية الإسبانية', fees: ['026'], note: { es: 'Aparte: examen CCSE y DELE A2 en el Instituto Cervantes.', ar: 'إضافةً: امتحانا CCSE و DELE A2 في معهد سيرفانتس.' } },
  ];

  // CCSE practice — ORIGINAL questions written for this app (not the official bank).
  const Q = (cat, es, ar, opts, a) => ({ cat, q: { es, ar }, o: opts.map(([e, r]) => ({ es: e, ar: r })), a });
  const CCSE = [
    Q('c', '¿En qué año se aprobó la Constitución española actual?', 'في أي سنة تمت المصادقة على الدستور الإسباني الحالي؟', [['1978', '1978'], ['1975', '1975'], ['1986', '1986']], 0),
    Q('c', '¿Cuál es la forma política del Estado español?', 'ما هو شكل نظام الحكم في إسبانيا؟', [['República federal', 'جمهورية فيدرالية'], ['Monarquía parlamentaria', 'ملكية برلمانية'], ['Monarquía absoluta', 'ملكية مطلقة']], 1),
    Q('c', '¿Quién es el Jefe del Estado en España?', 'من هو رئيس الدولة في إسبانيا؟', [['El presidente del Gobierno', 'رئيس الحكومة'], ['El presidente del Congreso', 'رئيس مجلس النواب'], ['El Rey', 'الملك']], 2),
    Q('c', '¿Qué dos cámaras forman las Cortes Generales?', 'ما هما الغرفتان اللتان تشكلان البرلمان (Cortes Generales)؟', [['Congreso de los Diputados y Senado', 'مجلس النواب ومجلس الشيوخ'], ['Senado y Tribunal Supremo', 'مجلس الشيوخ والمحكمة العليا'], ['Congreso y Consejo de Ministros', 'مجلس النواب ومجلس الوزراء']], 0),
    Q('c', '¿Cuál es la lengua oficial de todo el Estado?', 'ما هي اللغة الرسمية في كل الدولة؟', [['El catalán', 'الكتالانية'], ['El castellano', 'القشتالية (الإسبانية)'], ['El inglés', 'الإنجليزية']], 1),
    Q('c', '¿Cuántas comunidades autónomas hay en España?', 'كم عدد الجهات المستقلة (comunidades autónomas) في إسبانيا؟', [['15', '15'], ['17', '17'], ['20', '20']], 1),
    Q('c', '¿Qué día se celebra el Día de la Constitución?', 'في أي يوم يُحتفل بيوم الدستور؟', [['6 de diciembre', '6 دجنبر'], ['12 de octubre', '12 أكتوبر'], ['1 de mayo', '1 ماي']], 0),
    Q('c', '¿Quién elige al presidente del Gobierno?', 'من ينتخب رئيس الحكومة؟', [['El Rey, libremente', 'الملك بحرية'], ['El Senado', 'مجلس الشيوخ'], ['El Congreso de los Diputados', 'مجلس النواب']], 2),
    Q('c', '¿A qué edad se alcanza la mayoría de edad en España?', 'في أي سن يصبح الشخص راشداً في إسبانيا؟', [['16 años', '16 سنة'], ['18 años', '18 سنة'], ['21 años', '21 سنة']], 1),
    Q('c', '¿Qué institución defiende los derechos de los ciudadanos ante la Administración?', 'أي مؤسسة تدافع عن حقوق المواطنين أمام الإدارة؟', [['El Defensor del Pueblo', 'المدافع عن الشعب (Defensor del Pueblo)'], ['El Banco de España', 'بنك إسبانيا'], ['La Guardia Civil', 'الحرس المدني']], 0),
    Q('c', '¿Qué tribunal interpreta la Constitución?', 'أي محكمة تفسر الدستور؟', [['El Tribunal Supremo', 'المحكمة العليا'], ['El Tribunal Constitucional', 'المحكمة الدستورية'], ['La Audiencia Provincial', 'المحكمة الإقليمية']], 1),
    Q('c', '¿Cada cuántos años hay, como norma general, elecciones generales?', 'كل كم سنة تُجرى الانتخابات العامة عادةً؟', [['Cada 4 años', 'كل 4 سنوات'], ['Cada 5 años', 'كل 5 سنوات'], ['Cada 6 años', 'كل 6 سنوات']], 0),
    Q('c', '¿Quién aprueba las leyes del Estado?', 'من يصادق على قوانين الدولة؟', [['Los ayuntamientos', 'البلديات'], ['Las Cortes Generales', 'البرلمان (Cortes Generales)'], ['La Policía Nacional', 'الشرطة الوطنية']], 1),
    Q('c', '¿Cuáles son las dos ciudades autónomas?', 'ما هما المدينتان ذاتيتا الحكم؟', [['Ceuta y Melilla', 'سبتة ومليلية'], ['Cádiz y Málaga', 'قادس ومالقة'], ['Ibiza y Menorca', 'إيبيزا ومينوركا']], 0),
    Q('c', '¿Cuál es la capital de España?', 'ما هي عاصمة إسبانيا؟', [['Barcelona', 'برشلونة'], ['Sevilla', 'إشبيلية'], ['Madrid', 'مدريد']], 2),
    Q('c', '¿Quién es el actual rey de España?', 'من هو ملك إسبانيا الحالي؟', [['Juan Carlos I', 'خوان كارلوس الأول'], ['Felipe VI', 'فيليبي السادس'], ['Alfonso XIII', 'ألفونسو الثالث عشر']], 1),
    Q('s', '¿Cuál es el número de teléfono de emergencias en España y en la UE?', 'ما هو رقم الطوارئ في إسبانيا والاتحاد الأوروبي؟', [['112', '112'], ['911', '911'], ['010', '010']], 0),
    Q('s', '¿Qué colores tiene la bandera de España?', 'ما هي ألوان علم إسبانيا؟', [['Rojo y amarillo', 'الأحمر والأصفر'], ['Rojo y blanco', 'الأحمر والأبيض'], ['Verde y blanco', 'الأخضر والأبيض']], 0),
    Q('s', '¿Qué día es la Fiesta Nacional de España?', 'ما هو يوم العيد الوطني لإسبانيا؟', [['6 de enero', '6 يناير'], ['12 de octubre', '12 أكتوبر'], ['25 de julio', '25 يوليوز']], 1),
    Q('s', '¿En qué año entró España en la Comunidad Económica Europea?', 'في أي سنة انضمت إسبانيا إلى المجموعة الاقتصادية الأوروبية؟', [['1978', '1978'], ['1986', '1986'], ['2002', '2002']], 1),
    Q('s', '¿Cuál es la moneda de España?', 'ما هي عملة إسبانيا؟', [['La peseta', 'البيسيتا'], ['El euro', 'الأورو'], ['El dólar', 'الدولار']], 1),
    Q('s', '¿Cuál es la montaña más alta de España?', 'ما هو أعلى جبل في إسبانيا؟', [['El Teide', 'تيدي (El Teide)'], ['El Mulhacén', 'مولاسين'], ['El Aneto', 'أنيتو']], 0),
    Q('s', '¿Qué río pasa por Sevilla?', 'أي نهر يمر من إشبيلية؟', [['El Ebro', 'إيبرو'], ['El Guadalquivir', 'الوادي الكبير'], ['El Duero', 'دويرو']], 1),
    Q('s', '¿Qué dos archipiélagos pertenecen a España?', 'ما هما الأرخبيلان التابعان لإسبانيا؟', [['Baleares y Canarias', 'جزر البليار وجزر الكناري'], ['Azores y Madeira', 'الأزور وماديرا'], ['Córcega y Cerdeña', 'كورسيكا وسردينيا']], 0),
    Q('s', '¿Con qué país limita España por el oeste?', 'مع أي دولة تحد إسبانيا من الغرب؟', [['Francia', 'فرنسا'], ['Portugal', 'البرتغال'], ['Italia', 'إيطاليا']], 1),
    Q('s', '¿Quién escribió «Don Quijote de la Mancha»?', 'من كتب رواية «دون كيشوت»؟', [['Miguel de Cervantes', 'ميغيل دي سيرفانتس'], ['Federico García Lorca', 'فيديريكو غارسيا لوركا'], ['Lope de Vega', 'لوبي دي فيغا']], 0),
    Q('s', '¿Quién pintó el «Guernica»?', 'من رسم لوحة «غيرنيكا»؟', [['Velázquez', 'فيلاثكيث'], ['Goya', 'غويا'], ['Pablo Picasso', 'بابلو بيكاسو']], 2),
    Q('s', '¿Quién pintó «Las Meninas»?', 'من رسم لوحة «لاس مينيناس»؟', [['Diego Velázquez', 'دييغو فيلاثكيث'], ['Salvador Dalí', 'سلفادور دالي'], ['Joan Miró', 'خوان ميرو']], 0),
    Q('s', '¿En qué ciudad está la Sagrada Familia, de Gaudí?', 'في أي مدينة توجد كنيسة «ساغرادا فاميليا» لغاودي؟', [['Madrid', 'مدريد'], ['Barcelona', 'برشلونة'], ['Valencia', 'فالنسيا']], 1),
    Q('s', '¿En qué ciudad está la Alhambra?', 'في أي مدينة يوجد قصر الحمراء؟', [['Granada', 'غرناطة'], ['Córdoba', 'قرطبة'], ['Toledo', 'طليطلة']], 0),
    Q('s', '¿En qué ciudad está la Mezquita-Catedral más famosa de España?', 'في أي مدينة يوجد المسجد-الكاتدرائية الأشهر في إسبانيا؟', [['Sevilla', 'إشبيلية'], ['Córdoba', 'قرطبة'], ['Murcia', 'مرسية']], 1),
    Q('s', '¿En qué ciudad está el Museo del Prado?', 'في أي مدينة يوجد متحف البرادو؟', [['Madrid', 'مدريد'], ['Bilbao', 'بلباو'], ['Málaga', 'مالقة']], 0),
    Q('s', '¿Qué lengua es cooficial en Galicia?', 'ما هي اللغة الرسمية المشتركة في غاليسيا؟', [['El euskera', 'الباسكية'], ['El gallego', 'الغاليسية'], ['El catalán', 'الكتالانية']], 1),
    Q('s', '¿Qué se come tradicionalmente a las doce de la noche en Nochevieja?', 'ماذا يُؤكل تقليدياً عند منتصف ليلة رأس السنة؟', [['Doce uvas', 'اثنتا عشرة حبة عنب'], ['Turrón', 'الحلوى (turrón)'], ['Churros', 'التشوروس']], 0),
    Q('s', '¿Qué día se celebra el Día de Reyes?', 'في أي يوم يُحتفل بيوم الملوك (Día de Reyes)؟', [['25 de diciembre', '25 دجنبر'], ['6 de enero', '6 يناير'], ['19 de marzo', '19 مارس']], 1),
    Q('s', '¿En qué ciudad se celebran las Fallas?', 'في أي مدينة يُحتفل بمهرجان «لاس فاياس»؟', [['Valencia', 'فالنسيا'], ['Pamplona', 'بامبلونا'], ['Cádiz', 'قادس']], 0),
    Q('s', '¿En qué ciudad se celebran los Sanfermines?', 'في أي مدينة تُقام احتفالات «سان فيرمين»؟', [['Sevilla', 'إشبيلية'], ['Pamplona', 'بامبلونا'], ['Zaragoza', 'سرقسطة']], 1),
    Q('s', '¿De qué comunidad es típica la paella?', 'من أي جهة أصل طبق «الباييا»؟', [['Comunidad Valenciana', 'جهة فالنسيا'], ['Asturias', 'أستورياس'], ['Aragón', 'أراغون']], 0),
    Q('s', '¿Entre qué edades es obligatoria la escolarización en España?', 'ما هي أعمار التعليم الإجباري في إسبانيا؟', [['De 3 a 12 años', 'من 3 إلى 12 سنة'], ['De 6 a 16 años', 'من 6 إلى 16 سنة'], ['De 6 a 18 años', 'من 6 إلى 18 سنة']], 1),
    Q('s', '¿Cuál es la edad mínima general para trabajar en España?', 'ما هو السن الأدنى للعمل في إسبانيا عموماً؟', [['14 años', '14 سنة'], ['16 años', '16 سنة'], ['18 años', '18 سنة']], 1),
    Q('s', '¿Qué documento necesitas para ir al médico de la sanidad pública?', 'ما الوثيقة التي تحتاجها للذهاب إلى طبيب الصحة العمومية؟', [['La tarjeta sanitaria', 'البطاقة الصحية'], ['El carné de conducir', 'رخصة السياقة'], ['El libro de familia', 'دفتر العائلة']], 0),
  ];

  const GUIDE = [
    { icon: '🏥', t: { es: 'Sanidad y tarjeta sanitaria', ar: 'الصحة والبطاقة الصحية' }, b: [
      { es: 'Con el empadronamiento y tu pasaporte o NIE, pide la tarjeta sanitaria en tu centro de salud.', ar: 'بشهادة السكنى وجواز السفر أو NIE، اطلب البطاقة الصحية في المركز الصحي التابع لك.' },
      { es: 'Las urgencias atienden siempre. Teléfono de emergencias: 112.', ar: 'المستعجلات تستقبل الجميع دائماً. رقم الطوارئ: 112.' },
      { es: 'Si no tienes papeles, la mayoría de comunidades dan asistencia con requisitos: pregunta en tu centro de salud o a una asociación.', ar: 'إذا لم تكن لديك أوراق، أغلب الجهات تمنح العلاج بشروط: اسأل في المركز الصحي أو جمعية.' },
    ] },
    { icon: '🏦', t: { es: 'Abrir una cuenta bancaria', ar: 'فتح حساب بنكي' }, b: [
      { es: 'Tienes derecho a una «cuenta de pago básica» con comisiones limitadas, también si acabas de llegar.', ar: 'لك الحق في «حساب أداء أساسي» بعمولات محدودة، حتى إذا وصلت حديثاً.' },
      { es: 'Si el banco te la niega, pide la negativa por escrito y reclama ante el Banco de España.', ar: 'إذا رفض البنك، اطلب الرفض كتابةً وقدّم شكاية لدى بنك إسبانيا.' },
    ] },
    { icon: '🔑', t: { es: 'Alquilar una vivienda', ar: 'كراء سكن' }, b: [
      { es: 'Pide siempre contrato por escrito. La fianza legal para vivienda es de un mes de renta.', ar: 'اطلب دائماً عقداً مكتوباً. الضمانة القانونية (fianza) للسكن هي شهر واحد من الكراء.' },
      { es: 'Nunca pagues antes de ver el piso y comprobar quién es el propietario: hay muchas estafas.', ar: 'لا تدفع أبداً قبل رؤية الشقة والتأكد من المالك: هناك نصب كثير.' },
      { es: 'Con el contrato podrás empadronarte, que es clave para casi todos los trámites.', ar: 'بالعقد يمكنك التسجيل في البلدية (padrón)، وهو أساس أغلب الإجراءات.' },
    ] },
    { icon: '👷', t: { es: 'Trabajar con derechos', ar: 'العمل بحقوقك' }, b: [
      { es: 'Tu empresa debe darte de alta en la Seguridad Social desde el primer día. Compruébalo en tu vida laboral.', ar: 'يجب على المشغّل تسجيلك في الضمان الاجتماعي من أول يوم. تحقق من ذلك في Vida laboral.' },
      { es: 'Guarda contrato y nóminas: los necesitarás para renovar y reagrupar.', ar: 'احتفظ بالعقد وكشوف الأجر: ستحتاجها للتجديد ولمّ الشمل.' },
      { es: 'Si hay abusos, puedes denunciar ante la Inspección de Trabajo o acudir a un sindicato.', ar: 'إذا تعرضت لاستغلال، يمكنك التبليغ لدى مفتشية الشغل أو اللجوء إلى نقابة.' },
    ] },
    { icon: '🎒', t: { es: 'Colegio de los hijos', ar: 'مدرسة الأبناء' }, b: [
      { es: 'Todos los menores tienen derecho a estudiar, sea cual sea su situación de papeles. Es obligatorio de 6 a 16 años.', ar: 'كل القاصرين لهم الحق في الدراسة مهما كانت وضعيتهم القانونية. التعليم إجباري من 6 إلى 16 سنة.' },
      { es: 'La matrícula se hace en el colegio o en la web de tu comunidad autónoma, normalmente en primavera.', ar: 'التسجيل يتم في المدرسة أو في موقع جهتك، عادةً في فصل الربيع.' },
    ] },
    { icon: '🇲🇦', t: { es: 'Documentos de Marruecos', ar: 'الوثائق المغربية' }, b: [
      { es: 'Marruecos forma parte del Convenio de La Haya: sus documentos oficiales necesitan apostilla para valer en España.', ar: 'المغرب عضو في اتفاقية لاهاي: وثائقه الرسمية تحتاج أبوستيل لتكون صالحة في إسبانيا.' },
      { es: 'Además, deben ir con traducción jurada al español.', ar: 'ويجب أن تكون معها ترجمة محلفة إلى الإسبانية.' },
      { es: 'Muchos documentos (antecedentes, actas) se piden a través de los consulados de Marruecos en España, con cita.', ar: 'وثائق كثيرة (السوابق، العقود) تُطلب عبر القنصليات المغربية في إسبانيا بموعد.' },
    ] },
  ];

  const PROVINCES = ['A Coruña', 'Álava', 'Albacete', 'Alicante', 'Almería', 'Asturias', 'Ávila', 'Badajoz', 'Barcelona', 'Bizkaia', 'Burgos', 'Cáceres', 'Cádiz', 'Cantabria', 'Castellón', 'Ceuta', 'Ciudad Real', 'Córdoba', 'Cuenca', 'Gipuzkoa', 'Girona', 'Granada', 'Guadalajara', 'Huelva', 'Huesca', 'Illes Balears', 'Jaén', 'La Rioja', 'Las Palmas', 'León', 'Lleida', 'Lugo', 'Madrid', 'Málaga', 'Melilla', 'Murcia', 'Navarra', 'Ourense', 'Palencia', 'Pontevedra', 'Salamanca', 'Santa Cruz de Tenerife', 'Segovia', 'Sevilla', 'Soria', 'Tarragona', 'Teruel', 'Toledo', 'Valencia', 'Valladolid', 'Zamora', 'Zaragoza'];
  const PLACES = [
    { icon: '🏛️', q: 'Oficina de Extranjería', es: 'Oficina de Extranjería', ar: 'مكتب الأجانب' },
    { icon: '👮', q: 'Comisaría Policía Nacional expedición TIE', es: 'Comisaría (huellas y TIE)', ar: 'مركز الشرطة (البصمات والبطاقة)' },
    { icon: '⚖️', q: 'abogado extranjería', es: 'Abogados de extranjería', ar: 'محامو الأجانب' },
    { icon: '🤝', q: 'asociación ayuda inmigrantes', es: 'Asociaciones de ayuda (a menudo gratis)', ar: 'جمعيات المساعدة (غالباً مجاناً)' },
    { icon: '🇲🇦', q: 'Consulado de Marruecos', es: 'Consulado de Marruecos más cercano', ar: 'أقرب قنصلية مغربية' },
  ];

  return { FORMS_URL, FORMS, FEES, FEE_CASES, CCSE, GUIDE, PROVINCES, PLACES };
})();
