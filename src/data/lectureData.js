import { PAGES_PART_1 } from "./lecturePart1.js";
import { PAGES_PART_2 } from "./lecturePart2.js";

export const ACADEMY_PAGES = [...PAGES_PART_1, ...PAGES_PART_2];

export const PAGE_REVIEWS = {
  1: {
    title: "ملخص الصفحة 1: تشريح العظم وطيف الأمراض الالتهابية",
    simpleWay: "شوف دكتور العظم يتكون من <mark class=\"hl-class\">Compact bone</mark> (البيها <mark class=\"hl-def\">Osteon و Haversian canal</mark>) ومن <mark class=\"hl-class\">Cancellous bone</mark> (البيها <mark class=\"hl-def\">Trabeculae وأوعية دموية</mark>). والالتهاب يتصنف حسب مكانه: بؤرة موضعية <mark class=\"hl-def\">Osteitis</mark> أو انتشار بالنخاع <mark class=\"hl-exam\">Osteomyelitis</mark> أو بالسمحاق <mark class=\"hl-class\">Periostitis</mark>.",
    takeaways: [
      "طبقة <mark class=\"hl-class\">Periosteum</mark> خارجية و <mark class=\"hl-class\">Cortical bone</mark> درع وسطي و <mark class=\"hl-class\">Medullary marrow</mark> لب داخلي.",
      "<mark class=\"hl-exam\">Alveolar Osteitis (dry socket)</mark> هو المثال الكلاسيكي للـ <mark class=\"hl-def\">Localized Defect</mark> بدون انتشار نخاعي.",
      "<mark class=\"hl-exam\">Osteomyelitis</mark> تضرب <mark class=\"hl-def\">Cortex + Medulla</mark> وتنتشر عبر فراغات النخاع.",
      "<mark class=\"hl-cause\">Periostitis</mark> غالباً تجي بالتزامن مع <mark class=\"hl-warn\">underlying osteomyelitis</mark>."
    ],
    traps: [
      "مصيدة الامتحان: الـ Osteitis ما ينتشر بالنخاع إنما يبقى محصور بموقع مثل الـ Extraction Socket.",
      "ميز بين الـ Osteon (بالـ Compact bone) وبين الـ Trabeculae (بالـ Cancellous bone)."
    ]
  },
  2: {
    title: "ملخص الصفحة 2: التهاب السنخ الجاف (Dry Socket)",
    simpleWay: "الـ <mark class=\"hl-def\">Fibrinolytic Alveolitis</mark> يصير لما الخثرة تنحل قبل وقتها بتحول <mark class=\"hl-func\">Plasminogen إلى Plasmin</mark> فتنفرز <mark class=\"hl-warn\">Kinins</mark> وتنكشف الأعصاب والعظم ويبدي ألم نابض بيوم <mark class=\"hl-num\">2 إلى 4</mark> بعد القلع.",
    takeaways: [
      "النسبة <mark class=\"hl-num\">1–5%</mark> عموماً وترتفع إلى <mark class=\"hl-exam\">30%</mark> بضرس العقل السفلي المطمور.",
      "الأسباب: <mark class=\"hl-cause\">التدخين</mark> (نيكوتين + سحب) و <mark class=\"hl-cause\">الإستروجين (OCPs)</mark> و <mark class=\"hl-cause\">الرض الجراحي</mark> وسوء النظافة.",
      "الوقاية والعناية الأولية: <mark class=\"hl-num\">0.12% أو 0.2% CHX</mark> + أشعة قبل الغسل اللطيف بالـ warm saline أو CHX.",
      "الضمادات: <mark class=\"hl-def\">ZOE</mark> أو <mark class=\"hl-def\">Alvogyl (iodoform + eugenol)</mark> ومسكنات <mark class=\"hl-func\">NSAIDs</mark> و <mark class=\"hl-func\">PRF / LLLT</mark>."
    ],
    traps: [
      "أخطر فخ: <mark class=\"hl-warn\">ممنوع تسوي Curettage</mark> للسوكت لأن يزيد الرض والألم.",
      "فخ المضادات: <mark class=\"hl-exam\">Systemic antibiotics غير مطلوبة</mark> إلا إذا اكو علامات واضحة لعدوى منتشرة."
    ]
  },
  3: {
    title: "ملخص الصفحة 3: تصنيف Osteomyelitis وعوامله المهيئة",
    simpleWay: "نقسم الـ Osteomyelitis إلى قسمين: <mark class=\"hl-warn\">Suppurative</mark> (عدوى بكتيرية مباشرة + <mark class=\"hl-warn\">Pus + Sequestra</mark>) و <mark class=\"hl-diff\">Primary Chronic Non-Suppurative</mark> (تفاعل مجهول السبب + <mark class=\"hl-diff\">Sclerosis وألم بدون قيح</mark>).",
    takeaways: [
      "أصل الكلمة: <mark class=\"hl-def\">Osteo</mark> (عظم) و <mark class=\"hl-def\">Myel</mark> (نخاع العظم) و <mark class=\"hl-def\">-itis</mark> (التهاب).",
      "أنواع الـ <mark class=\"hl-class\">Non-Suppurative</mark>: Focal sclerosing و Diffuse sclerosing و Garré's.",
      "أشيع العوامل الموضعية: <mark class=\"hl-exam\">Odontogenic infections and jaw fractures</mark>.",
      "العظم قليل التروية: <mark class=\"hl-cause\">Radiation + Osteopetrosis + Paget's + Florid cemento-osseous dysplasia</mark>."
    ],
    traps: [
      "انتبه: الـ Primary Chronic Non-Suppurative ما بيها لا Pus ولا Sequestra!",
      "الأدوية المهيئة: <mark class=\"hl-exam\">Anti-resorptives و Anti-angiogenics</mark> مع السكري غير المسيطر عليه ونقص المناعة."
    ]
  },
  4: {
    title: "ملخص الصفحة 4: التهاب النخاع القيحي الحاد (Acute Suppurative)",
    simpleWay: "بالالتهاب الحاد مدة المرض <mark class=\"hl-num\">أقل من 1 month</mark> لأن الالتهاب يسرح بالنخاع قبل ما الجسم يلحك يسوي جدار فيطلع عند المريض <mark class=\"hl-warn\">حرارة و Leukocytosis وخدر بالشفة السفلى</mark>.",
    takeaways: [
      "التعريف الزمني: <mark class=\"hl-num\">Less than 1 month</mark> مع <mark class=\"hl-exam\">ill-defined radiolucency</mark> و <mark class=\"hl-exam\">lower lip paresthesia</mark>.",
      "<mark class=\"hl-def\">Sequestrum</mark>: قطعة عظم ميت منفصلة فجواتها فارغة من الـ osteocytes.",
      "<mark class=\"hl-def\">Involucrum</mark>: عظم ميت غير حي مغلف بعظم حي جديد تفاعلي.",
      "العلاج: <mark class=\"hl-func\">Penicillin / Clindamycin / Cephalexin + surgical drainage</mark> والـ sequestra المعقمة ممكن تنترك كـ <mark class=\"hl-exam\">scaffolding</mark>."
    ],
    traps: [
      "فرق بين <mark class=\"hl-def\">Sequestrum</mark> (القطعة الميتة المنفصلة) و <mark class=\"hl-def\">Involucrum</mark> (غلاف العظم الحي الجديد).",
      "الـ PMNs هي الخلايا الالتهابية السائدة مجهرياً في الطور الحاد."
    ]
  },
  5: {
    title: "ملخص الصفحة 5: التهاب النخاع القيحي المزمن وبروتوكول الجراحة",
    simpleWay: "بعد <mark class=\"hl-num\">شهر واحد</mark> الجسم يلف العظم الميت بجدار ليفي كثيف (<mark class=\"hl-warn\">Encircled dead space</mark>) فيفشل المضاد لوحده وتصير <mark class=\"hl-exam\">الجراحة إلزامية Mandatory</mark> ويا <mark class=\"hl-func\">High-dose IV antibiotics</mark>.",
    takeaways: [
      "الأعراض المزمنة: ألم وتورم و <mark class=\"hl-warn\">sinus formation</mark> و <mark class=\"hl-warn\">purulent discharge</mark> وفقدان أسنان وكسور مرضية.",
      "الأشعة: <mark class=\"hl-exam\">Patchy ragged ill-defined radiolucency with central radiopaque sequestra</mark> و <mark class=\"hl-class\">periosteal hyperplasia</mark>.",
      "الخطر الوعائي: انسداد <mark class=\"hl-exam\">single feeder artery</mark> ينخر ربع كامل من الفك.",
      "الخطة الجراحية: Small (curettage + decortication) / Extensive (+ cancellous chips) / Persistent (resection + autologous graft)."
    ],
    traps: [
      "تعريف <mark class=\"hl-def\">Decortication</mark>: ثقب أو إزالة العظم القشري لإحداث نزف وتحرير خلايا بناء العظم من النخاع.",
      "المجهر بالمزمن: نسيج ضام ليفي ملتهب بين الترابيكولا + scattered sequestra + pockets of abscess."
    ]
  },
  6: {
    title: "ملخص الصفحة 6: التهاب العظم المصلّب البؤري (Condensing Osteitis)",
    simpleWay: "بالـ <mark class=\"hl-def\">Focal Sclerosing Osteomyelitis</mark> تشوف شاب عنده كتلة بيضاء يم ذروة <mark class=\"hl-exam\">Mandibular 1st molar</mark> بيها <mark class=\"hl-cause\">long-standing pulpitis</mark> وعلاجه تعالج السن فقط <mark class=\"hl-exam\">وما تشيل العظم أبداً</mark>.",
    takeaways: [
      "العمر والموقع: <mark class=\"hl-num\">Young adults</mark> وبدون أعراض وعند ذروة <mark class=\"hl-exam\">mandibular first molars</mark>.",
      "إذا يم سن سليم خالٍ من التسوس (caries-free): يسمى <mark class=\"hl-exam\">focal periapical osteopetrosis</mark>.",
      "يبقى بالفك <mark class=\"hl-warn\">indefinitely</mark> حتى بعد قلع السن (ويصير اسمه <mark class=\"hl-class\">Bony scar</mark>).",
      "الـ DDx: periapical cemental dysplasia / osteoma / complex odontoma / cementoblastoma / osteoblastoma / hypercementosis."
    ],
    traps: [
      "فخ العلاج: <mark class=\"hl-exam\">Surgical removal of the bone lesion is NOT necessary</mark> عالج اللب فقط!",
      "الخزعة فقط إذا شكيت بأمراض أخطر بالـ differential diagnosis."
    ]
  },
  7: {
    title: "ملخص الصفحة 7: التهاب العظم المصلّب المنتشر (Diffuse Sclerosing)",
    simpleWay: "الـ <mark class=\"hl-def\">Diffuse Sclerosing</mark> يضرب <mark class=\"hl-exam\">middle-aged Black women</mark> بآفة واسعة غير محددة الحدود بسبب بكتيريا ضعيفة الضراوة تدخل من <mark class=\"hl-cause\">chronic periodontal disease</mark> وأفضل فحص لمداه هو <mark class=\"hl-exam\">Scintigraphy</mark>.",
    takeaways: [
      "المراحل الشعاعية: مبكرة (radiolucent + sclerotic) ← متقدمة (<mark class=\"hl-class\">radiopaque sclerosis + periosteal thickening</mark>).",
      "المجهر: نخاع مستبدل بنسيج ليفي قليل الالتهاب + حواجز بـ osteoblasts + <mark class=\"hl-exam\">prominent reversal lines</mark>.",
      "التفريق عن <mark class=\"hl-diff\">Florid osseous dysplasia</mark>: المنتشر عملية التهابية بينما الفلوريد خلل تنسج عظمي.",
      "العلاج: إزالة السبب + <mark class=\"hl-func\">antibiotics + low-dose corticosteroids + decortication + pamidronate + hyperbaric oxygen</mark>."
    ],
    traps: [
      "فخ الجراحة: <mark class=\"hl-warn\">Surgical removal غير مناسب عموماً</mark> بسبب طبيعة العظم <mark class=\"hl-warn\">avascular</mark> وحجمه الكبير.",
      "الـ Portal of entry الأهم هو <mark class=\"hl-cause\">chronic periodontal disease</mark> مو التسوس."
    ]
  },
  8: {
    title: "ملخص الصفحة 8: مرض غاري (Garré's Osteomyelitis)",
    simpleWay: "طفل أو شاب عنده خراج بذروة رحى سفلية يسوي ورم عظمي صلب بدون ألم بجهة وحدة وأشعة <mark class=\"hl-exam\">Occlusal</mark> تطلع طبقات <mark class=\"hl-exam\">Onion-skin</mark>. عالج السن بدون قص العظم ويرجع طبيعي خلال <mark class=\"hl-num\">6 إلى 12 شهر</mark>.",
    takeaways: [
      "الفئة والسبب: <mark class=\"hl-exam\">Children and young adults</mark> بمناعة قوية وسببها خراج ذروي لرحى سفلية.",
      "الأشعة والعيادة: ورم صلب غير مؤلم بجلد طبيعي و <mark class=\"hl-exam\">onion-skin laminated</mark> في <mark class=\"hl-exam\">occlusal radiograph</mark>.",
      "المجهر: حواجز متوازية مرتبة <mark class=\"hl-exam\">perpendicular to cortex</mark> مبطنة بـ <mark class=\"hl-func\">active osteoblasts</mark> والتهاب قليل.",
      "العلاج: قلع أو علاج جذور + مضاد حيوي و <mark class=\"hl-exam\">NO surgical removal of bone</mark>."
    ],
    traps: [
      "المطب المجهري: قلة الالتهاب تخلي غاري يشبه <mark class=\"hl-warn\">Fibrous dysplasia</mark> تحت المجهر فيلزم ربط سريري وشعاعي.",
      "لا تقص العظم! الفك يعيد التشكيل تلقائياً خلال <mark class=\"hl-num\">6–12 months</mark>."
    ]
  },
  9: {
    title: "ملخص الصفحة 9: نخر العظم الإشعاعي والدوائي وشجرة القرار النهائية",
    simpleWay: "تأكد من الفرق الحاسم: <mark class=\"hl-exam\">ORN</mark> تاريخ إشعاع وعظم <mark class=\"hl-exam\">3H</mark> بينما <mark class=\"hl-exam\">MRONJ</mark> عظم مكشوف فوق <mark class=\"hl-num\">8 weeks</mark> عند مريض ياخذ <mark class=\"hl-cause\">bisphosphonates أو denosumab أو anti-angiogenics</mark> بدون إشعاع للفك.",
    takeaways: [
      "<mark class=\"hl-exam\">ORN</mark> انتشاره <mark class=\"hl-num\">&lt; 4%</mark> وسببه <mark class=\"hl-cause\">fibroatrophy</mark> فيصير العظم <mark class=\"hl-exam\">Hypovascular + Hypocellular + Hypoxic</mark>.",
      "ORN هو <mark class=\"hl-exam\">wound-healing defect</mark> مو عدوى أولية والعدوى تجي ثانوياً والخطر يزيد بعمليات <mark class=\"hl-num\">21 يوم قبل أو 4–12 شهر بعد</mark> الإشعاع.",
      "<mark class=\"hl-exam\">MRONJ</mark> يحدث لتثبيط <mark class=\"hl-func\">osteoclast remodeling</mark> ويضرب الـ <mark class=\"hl-exam\">mandible &gt; maxilla</mark>.",
      "تشخيص MRONJ يتطلب: عظم مكشوف <mark class=\"hl-num\">&gt; 8 weeks</mark> + أدوية + عدم وجود تاريخ إشعاع للفك."
    ],
    traps: [
      "شجرة القرار (سلايد 45): ألم يوم 2-4 ← Dry socket | قيح &lt; شهر ← Acute | قيح &gt; شهر ← Chronic | كتلة ذروية ← Focal | ألم منتشر ← Diffuse | شاب + onion-skin ← Garré | عظم مكشوف &gt; 8 أسابيع ← ORN (إشعاع) أو MRONJ (أدوية).",
      "في MRONJ قد يوجد ألم أو لا يوجد ألم (Pain may or may not be present)."
    ]
  }
};
