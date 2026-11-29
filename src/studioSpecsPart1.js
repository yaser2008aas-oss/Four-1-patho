const IMG_BONE = "/src/assets/images/jaw_bone_layers_histology_1795942893849.jpg";
const IMG_DRY = "/src/assets/images/dry_socket_alveolar_osteitis_1795942894978.jpg";
const IMG_SUPP = "/src/assets/images/suppurative_osteomyelitis_mandible_1795942895435.jpg";
const XRAY_DRY = "/src/assets/images/xray_dry_socket_empty_alveolus_1795945777518.jpg";
const XRAY_SUPP = "/src/assets/images/xray_suppurative_osteomyelitis_mandible_1795945777624.jpg";

export const STUDIO_SPECS_PART_1 = {
  "p1-t1": {
    topicId: "p1-t1",
    simId: "p1-bone-layers",
    imageUrl: IMG_BONE,
    supportsXray: false,
    imageAlt: "Anatomical cross-section of mandibular molar showing periosteum, compact cortical bone with osteon and Haversian canal, and cancellous medullary trabeculae with blood vessels",
    hudTitleAr: "طبقات العظم الثلاث وبنية العظم الكثيف والإسفنجي",
    hudBadgeEn: "Periosteum · Cortical Osteon · Medullary Marrow",
    interactiveParam: {
      labelAr: "عمق اختراق الالتهاب عبر طبقات العظم:",
      minLabel: "السمحاق الخارجي",
      maxLabel: "النخاع الداخلي",
      defaultVal: 55,
      formatReadout: (v) => {
        if (v < 30) return { text: "التهاب محصور بالسمحاق (Periostitis)", tone: "info" };
        if (v < 68) return { text: "بؤرة بالقشرة العظمية (Osteitis)", tone: "ok" };
        return { text: "انتشار للقشرة والنخاع (Osteomyelitis)", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.30, y: 0.62 },
      p1: { x: 0.50, y: 0.72 },
      handleLabel: "اسحب عمق الالتهاب ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "السمحاق الخارجي",
        titleEn: "PERIOSTEUM (Outer Layer)",
        descIq: "الغشاء الخارجي المغلف للعظم ومن ينصاب لوحده نسمي الحالة Infectious Periostitis.",
        syncKeywords: ["PERIOSTEUM", "Periostitis"],
        posPct: { x: 31, y: 62 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "العظم القشري والـ Osteon",
        titleEn: "Compact Bone (Osteon & Haversian Canal)",
        descIq: "الدرع الأوسط الكثيف المكون من وحدات Osteon وقناة Haversian canal وطبقات Lamellae الدائرية.",
        syncKeywords: ["Compact bone", "Osteon", "Haversian"],
        posPct: { x: 75.5, y: 39 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "الدرع القشري الأوسط",
        titleEn: "CORTICAL BONE (Middle Shield)",
        descIq: "العظم القشري المحيط بالسنخ ومن ينحصر بيه الالتهاب موضعياً نسميه Infectious Osteitis.",
        syncKeywords: ["CORTICAL BONE", "Infectious Osteitis"],
        posPct: { x: 64.8, y: 44 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "النخاع الإسفنجي والأوعية",
        titleEn: "Cancellous Medullary Marrow (Trabeculae)",
        descIq: "اللب الداخلي المكون من حواجز Trabeculae وأوعية دموية ومن يوصلله الالتهاب مع القشرة يصير Osteomyelitis.",
        syncKeywords: ["Cancellous bone", "Trabeculae", "MEDULLARY MARROW"],
        posPct: { x: 50, y: 74 },
        color: "#FB7185"
      }
    ],
    scenarios: [
      {
        id: "sc-layers",
        labelAr: "1. تتبع الطبقات من الخارج إلى النخاع",
        badgeEn: "Periosteum -> Cortex -> Medulla",
        duration: 8,
        focus: { cx: 0.52, cy: 0.55, scale: 1 },
        highlightTargetId: "t4",
        defaultParam: 75,
        seeIq: "نشوف مقطع طولي بالسن وعظم الفك يبدأ بغشاء السمحاق الخارجي ثم الدرع القشري الكثيف وبداخلها الحواجز العظمية الحمراء والأوعية الدموية للنخاع.",
        whyIq: "معرفة الطبقة المصابة هي مفتاح التشخيص بالعيادة لأن التهاب السمحاق لوحده يختلف تماماً عن انتشار العدوى داخل فراغات النخاع الغنية بالدم.",
        tipIq: "الـ Osteomyelitis تشمل طبقتين معاً: القشرة والنخاع (Cortex + Medulla) بينما العظم الكثيف يحتوي Osteons والإسفنجي يحتوي Trabeculae.",
        tipEn: "Osteomyelitis involves Cortex + Medulla; Compact bone = Osteon/Haversian canal/Lamellae; Cancellous = Trabeculae + Blood vessels.",
        drawCue: "layer-flow"
      },
      {
        id: "sc-osteon",
        labelAr: "2. تكبير وحدة الـ Osteon وقناة هافرس",
        badgeEn: "Compact Bone Micro-Architecture",
        duration: 8,
        focus: { cx: 0.54, cy: 0.53, scale: 1.38 },
        highlightTargetId: "t2",
        defaultParam: 45,
        seeIq: "العدسة تقرب على الدائرتين المكبرتين باليمين لتشوف الحلقات الصفائحية المتداخلة Lamellae وبنصها الأوعية داخل قناة Haversian canal.",
        whyIq: "تنظيم العظم القشري بشكل Osteons يعطيه صلابة عالية لكن بنفس الوقت يخلي أي انسداد وعائي فيه يهدد تغذية الخلايا العظمية.",
        tipIq: "حافظ على هذا التمييز بالامتحان: Haversian canal + Osteon + Lamellae تخص Compact bone فقط.",
        tipEn: "Compact bone features Haversian canals surrounded by concentric lamellae forming Osteons.",
        drawCue: "osteon-orbit"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      if (st.scenario.drawCue === "osteon-orbit") {
        const c1 = toPx(0.753, 0.39);
        const c2 = toPx(0.673, 0.585);
        h2.drawOrbitPath(ctx, c1.x, c1.y, 26, 26, t, { color: "#FBBF24", showCursor: true });
        h2.drawOrbitPath(ctx, c2.x, c2.y, 22, 22, (t + 0.5) % 1, { color: "#2DD4BF", showCursor: true });
        h2.drawFocusAperture(ctx, { x: 0.71, y: 0.48 }, 0.22, 0.36);
      } else {
        const pOuter = toPx(0.31, 0.62);
        const pCortex = toPx(0.35, 0.65);
        const pMarrow = toPx(0.50, 0.72);
        h2.drawFlowTrack(ctx, [pOuter, pCortex, pMarrow], t, "#38BDF8", { width: 2.6, label: "مسار اختراق العدوى" });
        const depthNorm = st.paramVal / 100;
        const targetPt = {
          x: pOuter.x + (pMarrow.x - pOuter.x) * depthNorm,
          y: pOuter.y + (pMarrow.y - pOuter.y) * depthNorm
        };
        h2.drawShockRings(ctx, targetPt.x, targetPt.y, t, 24, st.paramVal > 68 ? "#FB7185" : "#2DD4BF");
      }
    }
  },

  "p1-t2": {
    topicId: "p1-t2",
    simId: "p1-inflammation-spectrum",
    imageUrl: IMG_BONE,
    supportsXray: false,
    imageAlt: "Mandibular alveolar socket and surrounding bone spectrum showing localized defect versus medullary spread versus periosteum",
    hudTitleAr: "طيف أمراض العظم الالتهابية حسب الموقع والانتشار",
    hudBadgeEn: "Osteitis vs Osteomyelitis vs Periostitis",
    interactiveParam: {
      labelAr: "نسبة الانتشار النخاعي للالتهاب:",
      minLabel: "موضعي 0% (Osteitis)",
      maxLabel: "منتشر 100% (Osteomyelitis)",
      defaultVal: 25,
      formatReadout: (v) => {
        if (v < 35) return { text: "التهاب موضعي محصور (Osteitis)", tone: "ok" };
        if (v < 70) return { text: "بداية امتداد للسمحاق والنخاع", tone: "info" };
        return { text: "انتشار نخاعي واسع (Osteomyelitis)", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.50, y: 0.55 },
      p1: { x: 0.50, y: 0.83 },
      handleLabel: "اسحب مدى الانتشار ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "السنخ الموضعي (Osteitis)",
        titleEn: "Osteitis (The Localized Socket Defect)",
        descIq: "التهاب محصور بمكان القلع أو جدار السنخ مثل Dry socket بدون انتشار مهم عبر فراغات النخاع.",
        syncKeywords: ["Osteitis", "extraction site"],
        posPct: { x: 43, y: 55 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "التجويف النخاعي (Osteomyelitis)",
        titleEn: "Osteomyelitis (The Medullary Spread)",
        descIq: "التهاب واسع يصيب التجويف النخاعي الداخلي وينتشر عبر فراغات النخاع.",
        syncKeywords: ["Osteomyelitis", "medullary cavity", "marrow spaces"],
        posPct: { x: 50, y: 78 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "السمحاق الخارجي (Periostitis)",
        titleEn: "Periostitis (The Outer Layer)",
        descIq: "التهاب يضرب السمحاق الخارجي بالأساس وغالباً يرافق التهاب النخاع تحته.",
        syncKeywords: ["Periostitis", "periosteum"],
        posPct: { x: 29, y: 66 },
        color: "#FBBF24"
      },
      {
        id: "t4",
        labelAr: "الحزمة الوعائية السفلية",
        titleEn: "Medullary Blood Supply",
        descIq: "الشبكة الوعائية بالنخاع اللي تساعد بانتشار الالتهاب أو تأثره عند حدوث جلطة أو ضغط.",
        syncKeywords: ["spectrum", "marrow spaces"],
        posPct: { x: 38, y: 82 },
        color: "#38BDF8"
      }
    ],
    scenarios: [
      {
        id: "sc-localized",
        labelAr: "1. الالتهاب الموضعي (Osteitis)",
        badgeEn: "Localized Defect · No Medullary Spread",
        duration: 8,
        focus: { cx: 0.48, cy: 0.52, scale: 1.3 },
        highlightTargetId: "t1",
        defaultParam: 20,
        seeIq: "الموجات المحدودة متركزة حول جدار السنخ نفسه وما عابرة للعمق النخاعي السفلي.",
        whyIq: "بالجيب الجاف يبقى الالتهاب محصوراً بجدار السنخ المكشوف بدون ما يخترق النخاع العظمي العميق.",
        tipIq: "المثال الكلاسيكي لـ Osteitis هو Alveolar Osteitis (Dry Socket) المحصور بموقع القلع.",
        tipEn: "Osteitis = inflammation localized to bone without significant medullary spread (e.g. Dry Socket).",
        drawCue: "localized"
      },
      {
        id: "sc-medullary",
        labelAr: "2. الانتشار النخاعي (Osteomyelitis)",
        badgeEn: "Medullary Marrow Spread + Periostitis",
        duration: 8,
        focus: { cx: 0.46, cy: 0.72, scale: 1.3 },
        highlightTargetId: "t2",
        defaultParam: 85,
        seeIq: "الأسهم المضيئة تنزل من السنخ وتمتد يميناً ويساراً عبر فراغات النخاع وتوصل للغلاف الخارجي.",
        whyIq: "من تنهار الحواجز الدفاعية يتبع الالتهاب الأوعية وفراغات النخاع وينتشر عرضياً وقد يثير السمحاق فيصير Periostitis مرافقة.",
        tipIq: "تذكر: أمراض العظم الالتهابية تمشي على طيف Spectrum والـ Periostitis غالباً تجي ويا underlying osteomyelitis.",
        tipEn: "Osteomyelitis spreads through marrow spaces; Periostitis often occurs in conjunction with underlying osteomyelitis.",
        drawCue: "medullary"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      if (st.scenario.drawCue === "localized" && st.paramVal < 50) {
        const c = toPx(0.50, 0.52);
        h2.drawShockRings(ctx, c.x, c.y, t, 26, "#2DD4BF");
        h2.drawFixedGuide(ctx, toPx(0.42, 0.62), toPx(0.58, 0.62), "حد التوقف الموضعي", "#2DD4BF", true);
      } else {
        h2.drawFlowTrack(ctx, [toPx(0.50, 0.54), toPx(0.50, 0.74), toPx(0.32, 0.82)], t, "#FB7185", { width: 2.8, label: "انتشار نخاعي يسار" });
        h2.drawFlowTrack(ctx, [toPx(0.50, 0.54), toPx(0.50, 0.74), toPx(0.65, 0.82)], t, "#FB7185", { width: 2.8, label: "انتشار نخاعي يمين" });
        h2.drawShockRings(ctx, toPx(0.29, 0.66).x, toPx(0.29, 0.66).y, t, 20, "#FBBF24");
      }
    }
  },

  "p2-t1": {
    topicId: "p2-t1",
    simId: "p2-dry-socket-patho",
    imageUrl: IMG_DRY,
    supportsXray: false,
    imageAlt: "Split clinical comparison of healthy blood clot filled socket on left versus exposed dry socket with irritated nerve endings on right",
    hudTitleAr: "الآلية المرضية لتحلل الخثرة وانكشاف العصب في Dry Socket",
    hudBadgeEn: "Plasminogen -> Plasmin · Kinins · 2-4 Days",
    interactiveParam: {
      labelAr: "درجة تحلل الخثرة الدموية (Fibrinolysis):",
      minLabel: "خثرة سليمة 0%",
      maxLabel: "انحلال كامل 100%",
      defaultVal: 82,
      formatReadout: (v) => {
        if (v < 30) return { text: "خثرة مستقرة تحمي العظم ✓", tone: "ok" };
        if (v < 65) return { text: "بداية تحول Plasminogen -> Plasmin", tone: "info" };
        return { text: "جيب جاف وعصب مكشوف (Kinins) ⚠️", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.24, y: 0.50 },
      p1: { x: 0.71, y: 0.50 },
      handleLabel: "قارن الجيب الصحي بالجاف ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الخثرة الدموية السليمة",
        titleEn: "Healthy Blood Clot (Scaffold)",
        descIq: "الخثرة الطبيعية تغطي العظم والنهايات العصبية وتشتغل كسقالة لالتئام الجرح بدون ألم.",
        syncKeywords: ["blood clot", "scaffold"],
        posPct: { x: 24.5, y: 52 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "العظم السنخي المكشوف",
        titleEn: "Dry Socket Exposed Bone",
        descIq: "بعد ذوبان الخثرة ينكشف جدار العظم وتنشأ رائحة كريهة وطعم سيء وجرح فارغ.",
        syncKeywords: ["empty socket", "exposed bone", "foul odor"],
        posPct: { x: 72.5, y: 50 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "النهايات العصبية المهيجة",
        titleEn: "Exposed Nerve Endings & Kinins",
        descIq: "انكشاف النهايات العصبية مع تحرر الـ Kinins يسبب ألماً نابضاً شديداً يضرب للأذن والصدغ والرقبة.",
        syncKeywords: ["nerve endings", "kinins", "ear"],
        posPct: { x: 72, y: 65 },
        color: "#FB7185"
      },
      {
        id: "t4",
        labelAr: "العصب السنخي السفلي",
        titleEn: "Inferior Alveolar Nerve Pathway",
        descIq: "نسبة الإصابة ترتفع إلى 30% في أضراس العقل السفلية المطمورة القريبة من القناة.",
        syncKeywords: ["30%", "third molars"],
        posPct: { x: 69, y: 76 },
        color: "#38BDF8"
      }
    ],
    scenarios: [
      {
        id: "sc-clot-vs-dry",
        labelAr: "1. مقارنة الخثرة السليمة مع انكشاف العصب",
        badgeEn: "Healthy Clot vs Exposed Nerve Endings",
        duration: 8,
        focus: { cx: 0.5, cy: 0.52, scale: 1 },
        highlightTargetId: "t3",
        defaultParam: 85,
        seeIq: "على اليسار سنخ طبيعي ممتلئ بخثرة دموية حمراء عميقة بينما على اليمين سنخ فارغ يظهر منه العظم الأصفر والأعصاب المهيجة بالقاعدة.",
        whyIq: "من التدخين أو الإستروجين أو الرض الجراحي وسموم البكتيريا يتحول Plasminogen إلى Plasmin ويذوب الخثرة فتنكشف الأعصاب وتتحرر الـ Kinins.",
        tipIq: "الـ Dry socket يصير في 1-5% عموماً ويرتفع إلى 30% في impacted mandibular 3rd molars ويبدأ بأيام 2-4 بعد القلع.",
        tipEn: "Incidence: 1-5% overall up to 30% in impacted lower 3rd molars. Onsets 2-4 days post-op via localized fibrinolysis.",
        drawCue: "cascade"
      },
      {
        id: "sc-radiating-pain",
        labelAr: "2. مسار الألم النابض المحوّل",
        badgeEn: "Kinins -> Radiating Pain (2-4 Days)",
        duration: 8,
        focus: { cx: 0.50, cy: 0.62, scale: 1.28 },
        highlightTargetId: "t3",
        defaultParam: 92,
        seeIq: "الكاميرا تركز على قاع الجيب الجاف حيث تخرج موجات التهيج من النهايات العصبية نحو العصب السفلي بالأسفل.",
        whyIq: "تحرر وسائط الألم Kinins على العصب المكشوف يفسر ليش المريض يحس بألم نابض يمتد للأذن والصدغ والرقبة وما يستجيب للمسكن البسيط بسهولة.",
        tipIq: "عوامل الخطورة الأربعة: Smoking (نيكوتين + سحب) و Oral contraceptives (إستروجين) و Surgical trauma و Poor oral hygiene.",
        tipEn: "Risk factors: Smoking (nicotine + suction) + OCPs (estrogen enhances fibrinolysis) + surgical trauma + poor oral hygiene.",
        drawCue: "nerve-pain"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      if (st.scenario.drawCue === "nerve-pain") {
        const nerveBase = toPx(0.72, 0.66);
        h2.drawShockRings(ctx, nerveBase.x, nerveBase.y, t, 30, "#FB7185");
        h2.drawFlowTrack(ctx, [nerveBase, toPx(0.69, 0.76), toPx(0.92, 0.84)], t, "#FB7185", { width: 2.5, label: "ألم يضرب للأذن والصدغ" });
      } else {
        h2.drawFlowTrack(ctx, [toPx(0.245, 0.52), toPx(0.49, 0.51)], t, "#FBBF24", { width: 2.2, label: "Plasminogen -> Plasmin" });
        const nervePt = toPx(0.72, 0.65);
        h2.drawShockRings(ctx, nervePt.x, nervePt.y, t, 24, "#FB7185");
      }
    }
  },

  "p2-t2": {
    topicId: "p2-t2",
    simId: "p2-dry-socket-mgmt",
    imageUrl: IMG_DRY,
    supportsXray: true,
    xrayImageUrl: XRAY_DRY,
    imageAlt: "Gentle curved irrigation syringe over dry socket for warm saline or chlorhexidine lavage and soothing medicated dressing placement",
    hudTitleAr: "بروتوكول غسل وتضميد الجيب الجاف ومنع التجريف",
    xrayHudTitleAr: "أشعة الجيب الجاف: سنخ فارغ سليم الصفيحة وخالٍ من بقايا الجذور",
    hudBadgeEn: "X-Ray First · Gentle Irrigation · ZOE / Alvogyl",
    interactiveParam: {
      labelAr: "ضغط الغسل والعلاج بالسرنجة:",
      minLabel: "فحص بالأشعة أولاً",
      maxLabel: "غسل لطيف + ضمادة",
      defaultVal: 70,
      formatReadout: (v) => {
        if (v < 35) return { text: "1. أشعة لاستبعاد بقايا الجذور", tone: "info" };
        if (v < 75) return { text: "2. غسل لطيف بمحلول دافئ / CHX ✓", tone: "ok" };
        return { text: "3. ضمادة ZOE أو Alvogyl + NSAIDs", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.732, y: 0.375 },
      p1: { x: 0.725, y: 0.56 },
      handleLabel: "اسحب مسار الغسل للجيب الجاف ⇅"
    },
    xrayDragGizmo: {
      kind: "line",
      p0: { x: 0.48, y: 0.34 },
      p1: { x: 0.48, y: 0.565 },
      handleLabel: "فحص عمق السنخ والصفيحة الجافية ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "رأس سرنجة الغسل فوق الجيب الجاف",
        titleEn: "Gentle Irrigation Syringe Over Dry Socket",
        descIq: "نوجه رأس السرنجة المنحنية بلطف نحو تجويف الجيب الجاف لضخ محلول ملحي دافئ أو كلورهيكسيدين 0.12% أو 0.2% وإزالة البقايا.",
        syncKeywords: ["irrigate", "warm saline", "syringe"],
        posPct: { x: 73.2, y: 37.5 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "تجويف الجيب لضمادة ZOE / Alvogyl",
        titleEn: "Dry Socket Cavity (ZOE / Alvogyl Dressing)",
        descIq: "نضع الضمادة المهدئة (Iodoform + Eugenol أو ZOE) داخل الجيب الجاف لتغليف العظم المكشوف وتسكين الألم.",
        syncKeywords: ["Alvogyl", "iodoform", "zinc oxide-eugenol"],
        posPct: { x: 72.5, y: 51 },
        color: "#2DD4BF"
      },
      {
        id: "t3",
        labelAr: "قاع الجيب: ممنوع تجريفه!",
        titleEn: "Socket Walls: NO Curettage Contraindication",
        descIq: "ممنوع إدخال أداة الكوريت لتجريف قاع وجدران الجيب الجاف لأن التجريف يضاعف الرض والألم.",
        syncKeywords: ["curettage", "trauma"],
        posPct: { x: 72, y: 64 },
        color: "#FB7185"
      },
      {
        id: "t4",
        labelAr: "قاع السنخ للفحص بالأشعة",
        titleEn: "Socket Apex Check (Rule Out Root Fragments)",
        descIq: "نأخذ أشعة للسنخ قبل الغسل للتأكد من خلو القاع من جذور مكسورة أو شظايا عظمية متبقية.",
        syncKeywords: ["radiograph", "root fragments"],
        posPct: { x: 72, y: 71 },
        color: "#FBBF24"
      }
    ],
    xrayTargets: [
      {
        id: "t1",
        labelAr: "السنخ الفارغ المظلم بالأشعة",
        titleEn: "Radiolucent Empty Extraction Socket",
        descIq: "يظهر مكان القلع باللون الأسود الفارغ (Radiolucent) بدون امتلاء نسيجي كثيف مما يطابق تشخيص الجيب الجاف.",
        syncKeywords: ["radiograph", "irrigate"],
        posPct: { x: 48, y: 38 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "قاع السنخ خالٍ من بقايا الجذور",
        titleEn: "No Retained Root Fragment Confirmed",
        descIq: "بؤرة السنخ نظيفة تماماً ولا توجد أي بقايا جذر مكسور أو شظية عظمية تسبب الألم لذا ننتقل للغسل اللطيف.",
        syncKeywords: ["radiograph", "root fragments"],
        posPct: { x: 48, y: 49 },
        color: "#2DD4BF"
      },
      {
        id: "t3",
        labelAr: "سلامة الـ Lamina Dura (ممنوع التجريف)",
        titleEn: "Intact White Lamina Dura Cup (No Curettage)",
        descIq: "الخط الأبيض المحدد للسنخ سليم ومستمر تماماً بدون خراج أو تآكل فلا حاجة لأي تجريف جراحي أو مضاد حيوي.",
        syncKeywords: ["curettage", "trauma"],
        posPct: { x: 48.5, y: 56.5 },
        color: "#FB7185"
      },
      {
        id: "t4",
        labelAr: "عظم إسفنجي سليم أسفل السنخ",
        titleEn: "Normal Trabecular Bone Beneath Socket",
        descIq: "الحواجز الإسفنجية أسفل قاع السنخ والضرس السليم يساراً والضاحك السليم يميناً كلها طبيعية تماماً.",
        syncKeywords: ["radiograph", "spreading infection"],
        posPct: { x: 44, y: 67 },
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-irrigation",
        labelAr: "1. الغسل اللطيف ووضع الضمادة",
        xrayLabelAr: "1. قراءة الأشعة: استبعاد بقايا الجذور قبل الغسل",
        badgeEn: "Gentle Saline/CHX Wash + ZOE/Alvogyl",
        xrayBadgeEn: "Periapical X-Ray · Empty Socket · Intact Lamina Dura",
        duration: 8,
        focus: { cx: 0.72, cy: 0.44, scale: 1.4 },
        xrayFocus: { cx: 0.48, cy: 0.46, scale: 1.18 },
        highlightTargetId: "t1",
        defaultParam: 70,
        seeIq: "رأس السرنجة المنحني يضخ رذاذ المحلول الملحي الدافئ بلطف مباشرة فوق تجويف الجيب الجاف بين الضرس والضاحك لإزالة بقايا الأكل وتهيئة مكان الضمادة.",
        xraySeeIq: "نشوف بالأشعة الذروية تجويفاً سنخياً أسود فارغاً تماماً بين الرحى السليمة يساراً والضاحك السليم يميناً محاطاً بخط أبيض مستمر هو الـ Lamina Dura بدون أي جذر مكسور.",
        whyIq: "التنظيف اللطيف بالـ warm saline أو CHX يزيل المهيجات بدون أذية العظم ثم الضمادة تغلف النهايات العصبية المكشوفة وتوقف الألم فوراً.",
        xrayWhyIq: "الخطوة الأولى قبل ما تمد إيدك وتغسل السنخ هي أخذ أشعة للتأكد من أن سبب الألم ليس جذراً مكسوراً أو جسم غريب مدفون داخل السنخ.",
        tipIq: "الخطوات بالترتيب: 1- أشعة 2- غسل لطيف 3- ضمادة ZOE أو Alvogyl 4- NSAIDs 5- سرنجة للبيت (و PRF/LLLT للمتقدم).",
        xrayTipIq: "قاعدة الأشعة في Dry Socket: خلو السنخ من retained root + سلامة Lamina dura + عدم وجود تآكل نخاعي = التشخيص جيب جاف موضعي وليس عدوى.",
        tipEn: "Protocol: Radiograph -> Gentle warm saline/CHX wash -> ZOE or Alvogyl (iodoform + eugenol) -> NSAIDs -> Home syringe.",
        xrayTipEn: "Initial Radiograph: Confirms clean empty alveolus with intact lamina dura and NO retained root tips before gentle irrigation.",
        drawCue: "spray"
      },
      {
        id: "sc-no-curettage",
        labelAr: "2. محظورات العيادة (ممنوع التجريف والمضاد)",
        xrayLabelAr: "2. القرار العلاجي من الأشعة: ممنوع التجريف والمضاد الجهازي",
        badgeEn: "NO Curettage · NO Routine Antibiotics",
        xrayBadgeEn: "Intact Bone Wall -> NO Curettage · NO Routine Antibiotics",
        duration: 8,
        focus: { cx: 0.72, cy: 0.58, scale: 1.45 },
        xrayFocus: { cx: 0.48, cy: 0.54, scale: 1.32 },
        highlightTargetId: "t3",
        defaultParam: 88,
        seeIq: "منطقة الخطر محددة على جدران العظم وقاع الجيب الجاف للتذكير بعدم إدخال أداة تجريف معدنية داخل السنخ.",
        xraySeeIq: "تركيز الأشعة على الخط الأبيض الواضح لجدار السنخ (Lamina Dura) والترابيكولا السليمة تحته بدون أي سواد التهابي منتشر.",
        whyIq: "تجريف السنخ الجاف لا يولد خثرة صحية بل يضاعف الرض الجراحي والألم والعدوى كما لا نصرف مضاداً حيوياً جهازياً بدون انتشار واضح للعدوى.",
        xrayWhyIq: "بما أن الأشعة تثبت سلامة العظم المجاور وعدم وجود خراج ذروي أو انتشار نخاعي فإن التجريف ممنوع ولا يوجد مبرر لإعطاء مضاد حيوي جهازي.",
        tipIq: "سؤال امتحان ثابت: تجنب socket curettage وامنع systemic antibiotics إلا إذا اكو signs of spreading infection.",
        xrayTipIq: "من الأشعة للعيادة: Lamina dura سليمة = لا تجريف ولا مضاد حيوي جهازي فقط غسل لطيف + ضمادة مهدئة.",
        tipEn: "Contraindications: Avoid socket curettage (extra trauma/pain) & avoid systemic antibiotics unless spreading infection.",
        xrayTipEn: "Intact lamina dura & normal surrounding trabeculae confirm localized fibrinolysis: avoid curettage and avoid routine antibiotics.",
        drawCue: "forbid"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      if (st.xrayMode) {
        const sockPt = toPx(0.48, 0.48);
        h2.drawOrbitPath(ctx, sockPt.x, sockPt.y, 44, 34, t, { color: "#2DD4BF", showCursor: true });
        h2.drawFixedGuide(ctx, toPx(0.39, 0.57), toPx(0.57, 0.57), "Lamina Dura نظيفة بلا بقايا جذر", "#38BDF8", true);
        return;
      }
      const tip = toPx(0.732, 0.375);
      if (st.scenario.drawCue === "spray") {
        h2.drawSprayStream(ctx, tip, Math.PI * 0.53, 0.34, 72, t, "#38BDF8");
        h2.drawFixedGuide(ctx, toPx(0.67, 0.54), toPx(0.78, 0.54), "طبقة Alvogyl / ZOE", "#2DD4BF", true);
      } else {
        h2.drawFocusAperture(ctx, { x: 0.72, y: 0.55 }, 0.16, 0.40);
        const wallPt = toPx(0.72, 0.56);
        h2.drawShockRings(ctx, wallPt.x, wallPt.y, t, 26, "#FB7185");
        h2.drawCanvasPill(ctx, wallPt.x, wallPt.y - 30, "NO CURETTAGE!", "#FB7185");
      }
    }
  },

  "p3-t1": {
    topicId: "p3-t1",
    simId: "p3-osteo-classification",
    imageUrl: IMG_SUPP,
    supportsXray: false,
    imageAlt: "Sagittal mandibular cross-section showing suppurative marrow cavity with pus pockets and central sequestrum versus cortical thickening",
    hudTitleAr: "التفريق بين النمط القيحي (Suppurative) والمزمن اللاقيحي (Non-Suppurative)",
    hudBadgeEn: "Pus + Sequestra vs Sclerosis + Pain",
    interactiveParam: {
      labelAr: "المؤشر المرضي (قيحي أم متصلب لاقيحي):",
      minLabel: "قيحي Suppurative",
      maxLabel: "متصلب Non-Suppurative",
      defaultVal: 25,
      formatReadout: (v) => {
        if (v < 50) return { text: "قيحي: بكتيريا + قيح Pus + شظايا Sequestra", tone: "warn" };
        return { text: "لاقيحي: تصلب Sclerosis + ألم بدون قيح", tone: "info" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.40, y: 0.54 },
      p1: { x: 0.63, y: 0.54 },
      handleLabel: "بدّل النمط التشريحي ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "جيوب القيح (Suppuration)",
        titleEn: "Pus Formation (Suppurative)",
        descIq: "النمط القيحي سببه عدوى بكتيرية مباشرة ويتميز بتكون القيح داخل النخاع.",
        syncKeywords: ["Suppurative", "pus"],
        posPct: { x: 39, y: 57 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "شظية العظم الميت (Sequestra)",
        titleEn: "Dead Bone Fragments (Sequestra)",
        descIq: "العلامة الثانية للنمط القيحي وجود قطع عظم ميت منفصلة بينما تغيب تماماً بالنمط اللاقيحي.",
        syncKeywords: ["sequestra", "without pus"],
        posPct: { x: 50, y: 54 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "جدار التصلب القشري",
        titleEn: "Bone Sclerosis (Non-Suppurative)",
        descIq: "في النمط المزمن الأولي اللاقيحي يغلب تصلب العظم والألم مع غياب القيح والـ sequestra.",
        syncKeywords: ["sclerosis", "Primary Chronic"],
        posPct: { x: 51, y: 39.5 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "مدخل الشريان المغذي",
        titleEn: "Medullary Marrow Entry",
        descIq: "النخاع (Myel-) هو مركز الالتهاب في كلا التصنيفين القيحي واللاقيحي.",
        syncKeywords: ["Myel-", "bone marrow"],
        posPct: { x: 20, y: 50.5 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-suppurative",
        labelAr: "1. النمط القيحي (بكتيريا + قيح + Sequestra)",
        badgeEn: "A. Suppurative: Pus + Sequestra",
        duration: 8,
        focus: { cx: 0.48, cy: 0.54, scale: 1.3 },
        highlightTargetId: "t1",
        defaultParam: 20,
        seeIq: "داخل نخاع الفك السفلي نشوف بؤر قيح صفراء واضحة تحيط بقطعة عظم ميت مفصولة Sequestrum بالمركز.",
        whyIq: "الالتهاب القيحي هو عدوى بكتيرية حقيقية تنخر النخاع وتولد قيحاً وتفصل شظايا عظم ميت وينقسم لطور حاد ومزمن.",
        tipIq: "القاعدة: Suppurative = Direct bacterial infection -> Pus + Sequestra (وينقسم Acute و Chronic).",
        tipEn: "Suppurative Osteomyelitis: Direct bacterial infection; hallmarks = pus (suppuration) and sequestra.",
        drawCue: "pus-zone"
      },
      {
        id: "sc-nonsupp",
        labelAr: "2. المزمن الأولي اللاقيحي (تصلب بدون قيح)",
        badgeEn: "B. Primary Chronic: Sclerosis Only",
        duration: 8,
        focus: { cx: 0.52, cy: 0.44, scale: 1.3 },
        highlightTargetId: "t3",
        defaultParam: 80,
        seeIq: "هنا الانتباه يتركز على الجدار العظمي المتصلب الأبيض المحيط بالنخاع مع غياب تام لأي تجمعات قيحية أو شظايا منفصلة.",
        whyIq: "النمط المزمن الأولي يُعتقد أنه تفاعل التهابي مجهول السبب idiopathic وليس عدوى بكتيرية أولية فيظهر بشكل تصلب عظمي وألم فقط.",
        tipIq: "يشمل 3 أمراض: Focal sclerosing و Diffuse sclerosing و Garré's osteomyelitis وجميعها بدون قيح ولا sequestra.",
        tipEn: "Primary Chronic Non-Suppurative: Idiopathic inflammatory reaction; bone sclerosis + pain WITHOUT pus or sequestra.",
        drawCue: "sclerosis-zone"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      if (st.paramVal < 50) {
        h2.drawShockRings(ctx, toPx(0.39, 0.57).x, toPx(0.39, 0.57).y, t, 22, "#FBBF24");
        h2.drawShockRings(ctx, toPx(0.62, 0.47).x, toPx(0.62, 0.47).y, (t + 0.4) % 1, 20, "#FBBF24");
        h2.drawOrbitPath(ctx, toPx(0.50, 0.54).x, toPx(0.50, 0.54).y, 38, 22, t, { color: "#FB7185" });
      } else {
        h2.drawFixedGuide(ctx, toPx(0.36, 0.40), toPx(0.66, 0.40), "تصلب عظمي بدون قيح", "#38BDF8", false);
        h2.drawFlowTrack(ctx, [toPx(0.36, 0.40), toPx(0.51, 0.395), toPx(0.66, 0.40)], t, "#2DD4BF", { width: 2.5 });
      }
    }
  },

  "p3-t2": {
    topicId: "p3-t2",
    simId: "p3-predisposing-factors",
    imageUrl: IMG_SUPP,
    supportsXray: false,
    imageAlt: "Mandibular cross-section showing arterial blood supply and medullary vulnerability to local systemic and medication predisposing factors",
    hudTitleAr: "العوامل المهيئة الموضعية والجهازية ونمط الحياة",
    hudBadgeEn: "Local · Systemic · Lifestyle & Iatrogenic",
    interactiveParam: {
      labelAr: "مقاومة العظم والتروية الدموية:",
      minLabel: "تروية ومناعة طبيعية",
      maxLabel: "عظم ناقص التروية + ضعف مناعة",
      defaultVal: 72,
      formatReadout: (v) => {
        if (v < 35) return { text: "دفاعات عظمية سليمة ✓", tone: "ok" };
        if (v < 70) return { text: "خطر متوسط (تدخين / سكري)", tone: "info" };
        return { text: "خطر مرتفع جداً للالتهاب النخاعي ⚠️", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.20, y: 0.505 },
      p1: { x: 0.54, y: 0.715 },
      handleLabel: "اسحب شدة نقص التروية ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "العدوى السنية وكسور الفك",
        titleEn: "Odontogenic & Jaw Fractures (Most Common)",
        descIq: "أكثر العوامل الموضعية شيوعاً لبدء التهاب نخاع العظم هي التهابات الأسنان وكسور الفك.",
        syncKeywords: ["Odontogenic", "jaw fractures"],
        posPct: { x: 52, y: 34 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "العظم قليل التروية",
        titleEn: "Hypovascularized Bone (4 Conditions)",
        descIq: "تشمل الإشعاع ومرض تعظم العظم Osteopetrosis ومرض Paget's و Florid cemento-osseous dysplasia.",
        syncKeywords: ["Hypovascularized", "osteopetrosis", "Paget"],
        posPct: { x: 20, y: 50.5 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "الأمراض الجهازية والمناعية",
        titleEn: "Systemic Conditions (DM, AIDS, Sickle Cell)",
        descIq: "تشمل نقص المناعة (AIDS والأورام) والسكري غير المسيطر عليه وفقر الدم المنجلي والملاريا وسوء التغذية.",
        syncKeywords: ["Immunocompromised", "Diabetes", "Sickle cell"],
        posPct: { x: 54, y: 71.5 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "الأدوية ونمط الحياة",
        titleEn: "Lifestyle & Iatrogenic Medications",
        descIq: "التبغ والكحول والمخدرات الوريدية وأدوية تعديل العظم (Anti-resorptives / Anti-angiogenics).",
        syncKeywords: ["Tobacco", "Anti-resorptives", "Anti-angiogenics"],
        posPct: { x: 77, y: 40 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-local",
        labelAr: "1. العوامل الموضعية ونقص التروية",
        badgeEn: "Odontogenic + Hypovascularized Bone",
        duration: 8,
        focus: { cx: 0.48, cy: 0.50, scale: 1.28 },
        highlightTargetId: "t2",
        defaultParam: 75,
        seeIq: "المسار الوعائي للشريان السنخي السفلي عند دخوله الفك يبين نقطة الضعف التي تتأثر بالعظم ناقص التروية والالتهابات السنية.",
        whyIq: "من يقل الدم الواصل للعظم بسبب الإشعاع أو باجيت أو osteopetrosis تصير أي عدوى سنية أو كسر فك قادرة تدمر النخاع بسهولة.",
        tipIq: "أشيع عامل موضعي: Odontogenic infections & jaw fractures. والعظم ناقص التروية: Radiation + Osteopetrosis + Paget's + FCOD.",
        tipEn: "Local factors: Odontogenic infections & jaw fractures (most common); Hypovascularized bone (radiation, osteopetrosis, Paget's, FCOD); ANUG/Noma.",
        drawCue: "local-entry"
      },
      {
        id: "sc-systemic",
        labelAr: "2. الأمراض الجهازية والأدوية المغيرة للعظم",
        badgeEn: "Uncontrolled DM · AIDS · Anti-resorptives",
        duration: 8,
        focus: { cx: 0.56, cy: 0.62, scale: 1.3 },
        highlightTargetId: "t3",
        defaultParam: 85,
        seeIq: "التركيز ينتقل إلى الشبكة الوعائية داخل النخاع والجسم الفكي التي تحمل خلايا المناعة والأدوية إلى العظم.",
        whyIq: "السكري غير المسيطر عليه وفقر الدم المنجلي ونقص المناعة وأدوية مثل anti-resorptives كلها تكسر قدرة العظم على الدفاع والترميم.",
        tipIq: "تذكر الفئات الثلاث: Local Factors + Systemic Conditions (AIDS / Uncontrolled DM / Sickle cell / Malaria / Malnutrition) + Lifestyle & Iatrogenic.",
        tipEn: "Systemic: AIDS/malignancy, uncontrolled DM, sickle cell/malaria, malnutrition/collagen vascular; Lifestyle: tobacco, alcohol, IV drugs, anti-resorptives.",
        drawCue: "systemic-flow"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      if (st.scenario.drawCue === "local-entry") {
        h2.drawFlowTrack(ctx, [toPx(0.52, 0.34), toPx(0.50, 0.50)], t, "#FBBF24", { width: 2.6, label: "عدوى سنية / كسر" });
        h2.drawShockRings(ctx, toPx(0.20, 0.505).x, toPx(0.20, 0.505).y, t, 24, "#FB7185");
      } else {
        h2.drawFlowTrack(ctx, [toPx(0.20, 0.505), toPx(0.42, 0.69), toPx(0.68, 0.70)], t, "#38BDF8", { width: 2.6, label: "ضعف التروية والمناعة" });
      }
    }
  },

  "p4-t1": {
    topicId: "p4-t1",
    simId: "p4-acute-osteo",
    imageUrl: IMG_SUPP,
    supportsXray: true,
    xrayImageUrl: XRAY_SUPP,
    imageAlt: "Mandibular sagittal cross-section showing acute suppurative spread through medullary spaces compressing the inferior alveolar neurovascular bundle",
    hudTitleAr: "الانتشار الحاد السريع في النخاع وضغط العصب السفلي",
    xrayHudTitleAr: "أشعة الالتهاب النخاعي الحاد: سواد غير محدد الحواف وتدمير الترابيكولا",
    hudBadgeEn: "Less Than 1 Month · Lower Lip Paresthesia",
    interactiveParam: {
      labelAr: "عمر الحالة المرضية (أيام):",
      minLabel: "اليوم 3 (حاد مبكر)",
      maxLabel: "اليوم 28 (< شهر)",
      defaultVal: 45,
      formatReadout: (v) => {
        const days = Math.round(3 + (v / 100) * 25);
        return { text: `اليوم ${days} (طور حاد < 1 month)`, tone: v > 75 ? "warn" : "info" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.34, y: 0.50 },
      p1: { x: 0.68, y: 0.54 },
      handleLabel: "اسحب سرعة الانتشار الحاد ↔"
    },
    xrayDragGizmo: {
      kind: "line",
      p0: { x: 0.16, y: 0.72 },
      p1: { x: 0.38, y: 0.78 },
      handleLabel: "امتداد السواد النخاعي بالأشعة ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الانتشار عبر فراغات النخاع",
        titleEn: "Rapid Medullary Spread (< 1 Month)",
        descIq: "العملية الالتهابية الحادة تنتشر سريعاً بالنخاع قبل ما يلحك الجسم يبني جدار دفاعي.",
        syncKeywords: ["medullary spaces", "insufficient time", "less than 1 month"],
        posPct: { x: 44, y: 52 },
        color: "#FB7185"
      },
      {
        id: "t2",
        labelAr: "خدر الشفة السفلى",
        titleEn: "Lower Lip Paresthesia (IAN Compression)",
        descIq: "ضغط الالتهاب والوذمة داخل القناة السفلية يسبب خدر الشفة السفلى أحياناً.",
        syncKeywords: ["lower lip paresthesia"],
        posPct: { x: 55, y: 71.5 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "تدمير الترابيكولا وبؤرة النخر",
        titleEn: "Acute Trabecular Destruction",
        descIq: "انحلال الترابيكولا وتجمع القيح المبكر داخل النخاع خلال الطور الحاد أقل من شهر.",
        syncKeywords: ["ill-defined radiolucency"],
        posPct: { x: 39, y: 57 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "الأعراض الجهازية والتورم",
        titleEn: "Fever, Leukocytosis & Soft Tissue Swelling",
        descIq: "يصاحبها ارتفاع حرارة وزيادة كريات الدم البيضاء وتضخم العقد اللمفاوية وألم شديد وتورم موضعي.",
        syncKeywords: ["fever", "leukocytosis", "lymphadenopathy"],
        posPct: { x: 84, y: 55 },
        color: "#2DD4BF"
      }
    ],
    xrayTargets: [
      {
        id: "t1",
        labelAr: "سواد شعاعي غير محدد الحواف",
        titleEn: "Ill-Defined Radiolucency (Left Side / Right Jaw)",
        descIq: "بالأشعة البانورامية يظهر النخر الحاد كمنطقة سوداء متقطعة غير واضحة الحدود في جسم الفك الأيمن.",
        syncKeywords: ["ill-defined radiolucency"],
        posPct: { x: 24.5, y: 76 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "ضغط القناة السفلية (خدر الشفة)",
        titleEn: "Inferior Alveolar Canal Involvement",
        descIq: "الارتشاح والوذمة يمتدان مباشرة لمسار القناة السنخية السفلية مما يسبب خدر الشفة السفلى.",
        syncKeywords: ["lower lip paresthesia"],
        posPct: { x: 19, y: 74 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "بؤرة الفقد النخاعي المبكر",
        titleEn: "Early Trabecular Rarefaction Around Roots",
        descIq: "ذوبان الحواجز العظمية حول جذور الرحى السفلية قبل ظهور الجدار الليفي العازل.",
        syncKeywords: ["medullary spaces", "insufficient time"],
        posPct: { x: 30.5, y: 70 },
        color: "#FB7185"
      },
      {
        id: "t4",
        labelAr: "الجانب المقابل السليم للمقارنة",
        titleEn: "Healthy Contralateral Trabecular Pattern",
        descIq: "مقارنة الفك الأيمن المصاب (يسار الصورة) مع الفك الأيسر السليم (يمين الصورة) توضح فقدان الكثافة والنخر.",
        syncKeywords: ["fever", "less than 1 month"],
        posPct: { x: 73, y: 72 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-rapid-spread",
        labelAr: "1. الانتشار السريع بدون جدار دفاعي",
        xrayLabelAr: "1. قراءة البانوراما: سواد غير محدد الحواف (< شهر)",
        badgeEn: "Acute Spread · No Fibrous Wall Yet",
        xrayBadgeEn: "Panoramic X-Ray · Ill-Defined Radiolucency",
        duration: 8,
        focus: { cx: 0.5, cy: 0.52, scale: 1.2 },
        xrayFocus: { cx: 0.30, cy: 0.72, scale: 1.32 },
        highlightTargetId: "t1",
        defaultParam: 35,
        seeIq: "الأسهم السريعة تتوسع بكل الاتجاهات داخل النخاع الإسفنجي بدون وجود حاجز يوقفها بعد.",
        xraySeeIq: "بأسفل يسار البانوراما (الجانب الأيمن للمريض) نشوف سواداً مشوشاً غير محدد الحدود ينخر عظم الرحى الخلفية وزاوية الفك.",
        whyIq: "المدة أقل من شهر واحد فلم يمر وقت كافٍ لتكوين نسيج حبيبي أو ندبي يعزل البؤرة لذلك تظهر أعراض حادة جهازية (حرارة و Leukocytosis).",
        xrayWhyIq: "بالبداية قد لا تظهر الأشعة تغيراً كبيراً لأن تدمير المعدن العظمي يحتاج أياماً وبعدها يظهر سواداً غير محدد الحواف لأن الجسم لم يعزله بعد.",
        tipIq: "المدة < 1 month + حرارة + leukocytosis + lymphadenopathy + ill-defined radiolucency.",
        xrayTipIq: "الأشعة بالطور الحاد (< شهر): إما تغييرات طفيفة/مخفية بالبداية أو ill-defined radiolucency.",
        tipEn: "Acute Suppurative: < 1 month, insufficient time for body wall-off; fever, leukocytosis, lymphadenopathy, ill-defined radiolucency.",
        xrayTipEn: "Acute radiographic sign: Little or no radiographic change early OR ill-defined radiolucency extending through right mandible.",
        drawCue: "spread"
      },
      {
        id: "sc-paresthesia",
        labelAr: "2. ضغط القناة وخدر الشفة السفلى",
        xrayLabelAr: "2. تضرر القناة السنخية السفلية والمقارنة البانورامية",
        badgeEn: "Inferior Alveolar Nerve -> Lip Paresthesia",
        xrayBadgeEn: "Panoramic Comparison · IAN Canal Pressure",
        duration: 8,
        focus: { cx: 0.54, cy: 0.68, scale: 1.5 },
        xrayFocus: { cx: 0.45, cy: 0.70, scale: 1.05 },
        highlightTargetId: "t2",
        defaultParam: 75,
        seeIq: "التركيز ينزل على القناة السنخية السفلية أسفل البؤرة الملتهبة حيث يتعرض العصب والأوعية للضغط المباشر.",
        xraySeeIq: "نظرة شاملة للبانوراما تقارن انحلال القناة السفلية بالجهة المصابة (يساراً) مع سلامة القناة والعظم في الجهة المقابلة (يميناً).",
        whyIq: "القناة العظمية المغلقة ما تتوسع فارتفاع الضغط الالتهابي داخلها يضغط على العصب السنخي السفلي ويجيب خدر الشفة السفلى.",
        xrayWhyIq: "المقارنة بين جهتي البانوراما تكشف فقدان جدار القناة العظمي بالجانب المصاب مما يفسر خدر الشفة السفلى الحاد سريرياً.",
        tipIq: "علامة امتحانية متكررة بالـ Acute: Lower lip paresthesia (مذكورة أيضاً بجدول سلايد 23).",
        xrayTipIq: "تذكر: تآكل محيط القناة السفلية بالـ X-Ray يرتبط مباشرة بحدوث lower lip paresthesia في التهاب النخاع الحاد.",
        tipEn: "Clinical sign: Occasional lower lip paresthesia due to acute inflammatory pressure on the inferior alveolar nerve.",
        xrayTipEn: "Loss of inferior alveolar canal cortical outline on affected side correlates with acute lower lip paresthesia.",
        drawCue: "nerve"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      if (st.xrayMode) {
        const lyticPt = toPx(0.245, 0.76);
        h2.drawShockRings(ctx, lyticPt.x, lyticPt.y, t, 28, "#38BDF8");
        h2.drawFixedGuide(ctx, toPx(0.16, 0.80), toPx(0.36, 0.80), "Ill-Defined Radiolucency", "#38BDF8", true);
        return;
      }
      if (st.scenario.drawCue === "nerve") {
        const pt = toPx(0.55, 0.715);
        h2.drawShockRings(ctx, pt.x, pt.y, t, 28, "#FBBF24");
        h2.drawFlowTrack(ctx, [toPx(0.33, 0.66), pt, toPx(0.75, 0.67)], t, "#FBBF24", { width: 2.5, label: "ضغط العصب -> خدر الشفة" });
      } else {
        const center = toPx(0.50, 0.54);
        h2.drawFlowTrack(ctx, [center, toPx(0.32, 0.45)], t, "#FB7185", { width: 2.5 });
        h2.drawFlowTrack(ctx, [center, toPx(0.68, 0.48)], t, "#FB7185", { width: 2.5 });
        h2.drawFlowTrack(ctx, [center, toPx(0.50, 0.67)], t, "#FB7185", { width: 2.5 });
      }
    }
  },

  "p4-t2": {
    topicId: "p4-t2",
    simId: "p4-sequestrum-involucrum",
    imageUrl: IMG_SUPP,
    supportsXray: false,
    imageAlt: "Mandible cross-section highlighting central pale necrotic Sequestrum surrounded by reactive new bone Involucrum",
    hudTitleAr: "الـ Sequestrum والـ Involucrum وعمل السقالة بعد التعقيم",
    hudBadgeEn: "Sequestrum vs Involucrum · Penicillin/Clindamycin + Drainage",
    interactiveParam: {
      labelAr: "استجابة التعقيم بالمضادات الحيوية:",
      minLabel: "بكتيريا نشطة + PMNs",
      maxLabel: "معقم كـ Scaffolding لبناء العظم",
      defaultVal: 60,
      formatReadout: (v) => {
        if (v < 45) return { text: "نخر نشط + فجوات فارغة + PMNs", tone: "warn" };
        return { text: "شظية معقمة تشتغل كـ Scaffolding ✓", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.46, y: 0.54 },
      p1: { x: 0.58, y: 0.40 },
      handleLabel: "اسحب من Sequestrum إلى Involucrum ↗"
    },
    targets: [
      {
        id: "t1",
        labelAr: "شظية العظم الميت (Sequestrum)",
        titleEn: "Sequestrum (Separated Necrotic Bone)",
        descIq: "قطعة عظم ميت انفصلت تماماً عن العظم الحي وفجواتها خالية من خلايا Osteocytes.",
        syncKeywords: ["Sequestrum", "lacunae devoid of osteocytes"],
        posPct: { x: 50, y: 54 },
        color: "#FB7185"
      },
      {
        id: "t2",
        labelAr: "غلاف العظم الحي الجديد (Involucrum)",
        titleEn: "Involucrum (Reactive Vital Bone Casing)",
        descIq: "عظم تفاعلي حي متكون حديثاً يغلف العظم الميت غير الحي ويحيط به.",
        syncKeywords: ["Involucrum", "newly formed reactive vital bone"],
        posPct: { x: 51, y: 39.5 },
        color: "#2DD4BF"
      },
      {
        id: "t3",
        labelAr: "تآكل محيطي وخلايا PMNs",
        titleEn: "Osteoclastic Resorption & PMN Infiltrate",
        descIq: "مجهرياً نرى حواف متآكلة بـ osteoclasts مع مستعمرات بكتيرية وتسلل PMNs.",
        syncKeywords: ["peripheral bone resorption", "PMN"],
        posPct: { x: 39, y: 57 },
        color: "#FBBF24"
      },
      {
        id: "t4",
        labelAr: "التصريف والمضادات الجهازية",
        titleEn: "Penicillin / Clindamycin / Cephalexin + Drainage",
        descIq: "نعالج بمضادات جهازية مع تصريف جراحي ونترك الـ sequestra المعقمة كسقالة للعظم الجديد.",
        syncKeywords: ["penicillin", "clindamycin", "scaffolding"],
        posPct: { x: 62, y: 48 },
        color: "#38BDF8"
      }
    ],
    scenarios: [
      {
        id: "sc-seq-inv",
        labelAr: "1. التمييز التشريحي: Sequestrum مقابل Involucrum",
        badgeEn: "Separated Dead Bone vs Reactive New Bone",
        duration: 8,
        focus: { cx: 0.50, cy: 0.49, scale: 1.45 },
        highlightTargetId: "t1",
        defaultParam: 35,
        seeIq: "بالمركز قطعة العظم الشاحبة المنفصلة Sequestrum وحواليها بالخارج الغلاف العظمي التفاعلي الحي Involucrum.",
        whyIq: "عدم التفريق بين المصطلحين خطأ شائع: القلب الميت هو Sequestrum والغلاف الحي الجديد حوله هو Involucrum.",
        tipIq: "مجهرياً (Fig. 8.5): الفجوات فارغة (empty osteocyte lacunae) + تآكل osteoclastic + مستعمرات بكتيرية + PMNs.",
        tipEn: "Sequestrum = separated necrotic bone (empty lacunae). Involucrum = necrotic bone encased by newly formed reactive vital bone.",
        drawCue: "anatomy"
      },
      {
        id: "sc-scaffolding",
        labelAr: "2. دور الشظية المعقمة كسقالة Scaffolding",
        badgeEn: "Sterilized Sequestra -> New Bone Scaffold",
        duration: 8,
        focus: { cx: 0.52, cy: 0.52, scale: 1.35 },
        highlightTargetId: "t4",
        defaultParam: 80,
        seeIq: "الحزمة العلاجية الزرقاء تغلف الشظية الميتة وتحفز أقواس بناء العظم الحي من المحيط نحو الداخل.",
        whyIq: "في الطور الحاد بعد تعقيم المنطقة بـ penicillin أو clindamycin أو cephalexin مع التصريف الجراحي تكدر الشظية الميتة تبقى كـ scaffolding لترميم العظم الجديد.",
        tipIq: "أدوية الحاد الثلاثة بالمحاضرة: Penicillin و Clindamycin و Cephalexin + Surgical drainage.",
        tipEn: "Acute treatment: Systemic antibiotics (penicillin, clindamycin, cephalexin) + surgical drainage; sterilized sequestra act as scaffolding.",
        drawCue: "scaffold"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const seqPt = toPx(0.50, 0.54);
      if (st.scenario.drawCue === "scaffold" || st.paramVal >= 55) {
        h2.drawOrbitPath(ctx, seqPt.x, seqPt.y, 44, 26, t, { color: "#2DD4BF", showCursor: true });
        h2.drawFlowTrack(ctx, [toPx(0.51, 0.395), seqPt], t, "#38BDF8", { width: 2.2, label: "ترميم فوق السقالة" });
      } else {
        h2.drawOrbitPath(ctx, seqPt.x, seqPt.y, 40, 22, t, { color: "#FB7185", showCursor: true });
        h2.drawFixedGuide(ctx, toPx(0.50, 0.54), toPx(0.51, 0.395), "Sequestrum ↔ Involucrum", "#FBBF24", true);
      }
    }
  },

  "p5-t1": {
    topicId: "p5-t1",
    simId: "p5-chronic-patho",
    imageUrl: IMG_SUPP,
    supportsXray: true,
    xrayImageUrl: XRAY_SUPP,
    imageAlt: "Chronic suppurative osteomyelitis mandible with dense fibrous scar wall, encircled dead space, sinus tract and inferior alveolar artery",
    hudTitleAr: "الجدار الليفي الكثيف والناسور وانسداد الشريان المغذي",
    xrayHudTitleAr: "أشعة الالتهاب المزمن: نخر ممضوغ (Moth-Eaten) وشظية بيضاء مركزية",
    hudBadgeEn: "> 1 Month · Encircled Dead Space · Single Artery Risk",
    interactiveParam: {
      labelAr: "سماكة الجدار الندبي الحاجز (Scar Wall):",
      minLabel: "نسيج حبيبي أولي",
      maxLabel: "ندبة كثيفة تمنع المضاد",
      defaultVal: 80,
      formatReadout: (v) => {
        if (v < 40) return { text: "نسيج حبيبي يتكون بعد شهر", tone: "info" };
        return { text: "جدار ليفي يحبس البكتيريا عن المضاد ⚠️", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.33, y: 0.52 },
      p1: { x: 0.67, y: 0.52 },
      handleLabel: "اسحب عزل المساحة الميتة ↔"
    },
    xrayDragGizmo: {
      kind: "line",
      p0: { x: 0.20, y: 0.75 },
      p1: { x: 0.38, y: 0.78 },
      handleLabel: "نطاق النخر الممضوغ والشظية ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الجدار الندبي الليفي الكثيف",
        titleEn: "Dense Wall Formation (Granulation -> Scar)",
        descIq: "بعد حوالي شهر ينتج الجسم نسيجاً حبيبياً يتحول لندبة ليفية كثيفة تعزل البؤرة المصابة.",
        syncKeywords: ["granulation tissue", "dense scar", "one month"],
        posPct: { x: 64, y: 40 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "المساحة الميتة المحاصرة",
        titleEn: "Encircled Dead Space (Bacterial Reservoir)",
        descIq: "تعمل كمخزن للبكتيريا ويصعب جداً على المضادات الحيوية الوصول إليها.",
        syncKeywords: ["encircled dead space", "reservoir"],
        posPct: { x: 50, y: 54 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "مخرج الناسور القيحي",
        titleEn: "Sinus Formation & Purulent Discharge",
        descIq: "سريرياً يسبب ألماً وتورماً وناسوراً وخروج قيح وفقدان أسنان وكسوراً مرضية.",
        syncKeywords: ["sinus formation", "purulent discharge", "pathologic fractures"],
        posPct: { x: 78, y: 39 },
        color: "#2DD4BF"
      },
      {
        id: "t4",
        labelAr: "الشريان المغذي الواحد",
        titleEn: "Vascular Vulnerability (Single Feeder Artery)",
        descIq: "انسداد شريان مغذي واحد يمكن أن يسبب تنخر ربع كامل من الفك.",
        syncKeywords: ["single feeder artery", "jaw quadrants"],
        posPct: { x: 33, y: 66 },
        color: "#38BDF8"
      }
    ],
    xrayTargets: [
      {
        id: "t1",
        labelAr: "مظهر النخر الممضوغ (Patchy Ragged)",
        titleEn: "Patchy Ragged Ill-Defined Radiolucency",
        descIq: "بالأشعة يظهر العظم المصاب بشكل بقع سوداء متآكلة ومتصلة ببعضها (مظهر ممضوغ) غير محددة الحدود.",
        syncKeywords: ["Patchy", "ragged", "ill-defined radiolucency"],
        posPct: { x: 24.5, y: 76 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "شظية عظمية بيضاء مركزية (Sequestrum)",
        titleEn: "Central Radiopaque Sequestrum Island",
        descIq: "هذه البقعة البيضاء الكثيفة وسط السواد هي شظية عظم ميت منفصلة تسبح داخل المساحة الميتة.",
        syncKeywords: ["sequestra", "central radiopaque"],
        posPct: { x: 30.5, y: 70 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "تضخم سمحاقي قشري سفلي",
        titleEn: "Osteogenic Periosteal Hyperplasia",
        descIq: "تثخن واضطراب في القشرة السفلية للفك نتيجة تكوّن عظم تفاعلي سمحاقي استجابةً للالتهاب المزمن.",
        syncKeywords: ["periosteal hyperplasia"],
        posPct: { x: 26, y: 85.5 },
        color: "#FBBF24"
      },
      {
        id: "t4",
        labelAr: "امتداد النخر النخاعي أمامياً",
        titleEn: "Anterior Medullary Spread Beyond Apex",
        descIq: "الالتهاب المزمن يستمر بالتسلل داخل الفراغات النخاعية نحو الضواحك رغم محاولات الجسم لعزله.",
        syncKeywords: ["single feeder artery", "jaw quadrants"],
        posPct: { x: 37, y: 80 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-wall-off",
        labelAr: "1. عزل المساحة الميتة وفشل المضاد الحيوي",
        xrayLabelAr: "1. قراءة الأشعة: البقع الممضوغة والشظية المركزية البيضاء",
        badgeEn: "Dense Scar Wall Blocks Antibiotics",
        xrayBadgeEn: "Panoramic X-Ray · Moth-Eaten Bone + Central Sequestrum",
        duration: 8,
        focus: { cx: 0.54, cy: 0.51, scale: 1.35 },
        xrayFocus: { cx: 0.29, cy: 0.72, scale: 1.35 },
        highlightTargetId: "t2",
        defaultParam: 85,
        seeIq: "الحلقة الكثيفة تحيط بالمساحة الميتة وشظية العظم وتصنع قناة ناسور تتجه نحو الغشاء المخاطي على اليمين.",
        xraySeeIq: "بأسفل يمين الفك (يسار البانوراما) نلاحظ نخر عظمي مرقع متآكل تتوسطه قطعة بيضاء منفصلة واضحة (Sequestrum) وتثخن بالقشرة السفلية.",
        whyIq: "هذا الجدار الندبي هو سلاح ذو حدين: يحصر العدوى لكن يمنع الدم والمضادات من الدخول فتبقى عملية مشتعلة ببطء (smoldering).",
        xrayWhyIq: "لأن العظم الميت بالمركز مقطوع عنه الدم ومحاط بجدار ندبي فإنه يظهر كجزيرة بيضاء منفصلة وسط سواد التآكل ويفشل المضاد وحده بالوصول إليه.",
        tipIq: "أشعة المزمن: Patchy ragged ill-defined radiolucency وبداخلها central radiopaque sequestra مع osteogenic periosteal hyperplasia.",
        xrayTipIq: "وصف الأشعة القياسي للـ Chronic: Patchy ragged ill-defined radiolucency + Central radiopaque sequestrum + Periosteal hyperplasia.",
        tipEn: "X-ray: Patchy ragged ill-defined radiolucency with central radiopaque sequestra & osteogenic periosteal hyperplasia.",
        xrayTipEn: "Classic radiographic triad of Chronic Suppurative Osteomyelitis: moth-eaten radiolucency + central radiopaque sequestrum + periosteal thickening.",
        drawCue: "wall"
      },
      {
        id: "sc-artery",
        labelAr: "2. انسداد الشريان المغذي وتنخر ربع الفك",
        xrayLabelAr: "2. الامتداد الوعائي الواسع وتهديد القشرة السفلية",
        badgeEn: "Single Feeder Artery Occlusion",
        xrayBadgeEn: "Panoramic X-Ray · Cortical Erosion & Quadrant Risk",
        duration: 8,
        focus: { cx: 0.55, cy: 0.54, scale: 1.32 },
        xrayFocus: { cx: 0.34, cy: 0.74, scale: 1.25 },
        highlightTargetId: "t4",
        defaultParam: 90,
        seeIq: "اللقطة تركز على الشريان السنخي السفلي الوحيد الذي يمر أسفل الفك لإمداد القشرة والنخاع بالدم.",
        xraySeeIq: "تتبع الامتداد الشعاعي للتآكل من الزاوية الخلفية إلى الأمام وتأثر القشرة السفلية مما ينذر بكسور مرضية.",
        whyIq: "الفك السفلي يعتمد على تروية نهائية ضعيفة نسبياً لذلك انسداد شريان مغذي واحد يؤدي لنخر واسع يشمل ربع الفك بأكمله.",
        xrayWhyIq: "امتداد السواد الممضوغ على طول مسار الشريان المغذي يثبت كيف أن انسداده يدمر قطاعاً كبيراً من جسم الفك.",
        tipIq: "معلومة ذهبية من سلايد 19: Blockage of a single feeder artery can cause necrosis of entire jaw quadrants.",
        xrayTipIq: "من الأشعة نحدد طول الفك المهدد بالتنخر أو الـ pathologic fracture بسبب انسداد التروية الوحيدة.",
        tipEn: "Vascular vulnerability: Blockage of a single feeder artery can cause necrosis of entire jaw quadrants.",
        xrayTipEn: "Broad unilateral mandibular destruction follows vascular compromise of the single inferior alveolar feeder artery.",
        drawCue: "artery"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      if (st.xrayMode) {
        const seqPt = toPx(0.305, 0.70);
        h2.drawOrbitPath(ctx, seqPt.x, seqPt.y, 34, 24, t, { color: "#FBBF24", showCursor: true });
        h2.drawFixedGuide(ctx, toPx(0.18, 0.78), toPx(0.39, 0.78), "Moth-Eaten Radiolucency + Sequestra", "#2DD4BF", true);
        return;
      }
      if (st.scenario.drawCue === "artery") {
        const blockPt = toPx(0.33, 0.66);
        h2.drawFlowTrack(ctx, [toPx(0.20, 0.505), blockPt], t, "#FB7185", { width: 2.8, label: "انسداد الشريان المغذي" });
        h2.drawShockRings(ctx, blockPt.x, blockPt.y, t, 26, "#FB7185");
      } else {
        h2.drawOrbitPath(ctx, toPx(0.50, 0.54).x, toPx(0.50, 0.54).y, 82, 40, t, { color: "#FBBF24", showCursor: true });
        h2.drawFlowTrack(ctx, [toPx(0.62, 0.44), toPx(0.78, 0.39)], t, "#2DD4BF", { width: 2.4, label: "مسار الناسور القيحي" });
      }
    }
  },

  "p5-t2": {
    topicId: "p5-t2",
    simId: "p5-chronic-surgery-table",
    imageUrl: IMG_SUPP,
    supportsXray: true,
    xrayImageUrl: XRAY_SUPP,
    imageAlt: "Surgical management of chronic osteomyelitis showing decortication perforation of cortical plate to induce marrow bleeding and bone regeneration",
    hudTitleAr: "التقشير القشري (Decortication) وبروتوكول الجراحة حسب الحجم",
    xrayHudTitleAr: "التخطيط الجراحي على البانوراما: إزالة الشظية وحدود الاستئصال",
    hudBadgeEn: "Mandatory Surgery · High-Dose IV Antibiotics",
    interactiveParam: {
      labelAr: "حجم الآفة والخطة الجراحية:",
      minLabel: "صغيرة (Decortication)",
      maxLabel: "عنيدة (Resection + Graft)",
      defaultVal: 48,
      formatReadout: (v) => {
        if (v < 35) return { text: "صغيرة: Curettage + Decortication", tone: "ok" };
        if (v < 72) return { text: "واسعة: Decortication + Cancellous Chips", tone: "info" };
        return { text: "مستمرة: Resection + Autologous Graft", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.35, y: 0.38 },
      p1: { x: 0.66, y: 0.38 },
      handleLabel: "اختر مدى الجراحة ↔"
    },
    xrayDragGizmo: {
      kind: "line",
      p0: { x: 0.18, y: 0.72 },
      p1: { x: 0.40, y: 0.78 },
      handleLabel: "حدود التدخل الجراحي بالأشعة ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "التقشير القشري (Decortication)",
        titleEn: "Cortical Perforation / Decortication",
        descIq: "ثقب أو إزالة العظم القشري أثناء العملية لتحفيز النزف وإطلاق الخلايا البانية للعظم من النخاع.",
        syncKeywords: ["decortication", "induce bleeding", "bone forming cells"],
        posPct: { x: 51, y: 38.5 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "جيوب الخراج والنسيج الليفي",
        titleEn: "Intertrabecular Inflammation & Abscess Pockets",
        descIq: "الفحص المجهري يظهر نسيجاً ضاماً ملتهباً بين الترابيكولا مع sequestra متناثرة وجيوب خراجات.",
        syncKeywords: ["inter-trabecular", "abscess formation"],
        posPct: { x: 39, y: 57 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "توسيع وتجريف البؤرة",
        titleEn: "Curettage & Saucerization",
        descIq: "إزالة العظم الميت وتنظيف التجويف إلزامي مع مضادات وريدية عالية الجرعة.",
        syncKeywords: ["Curretage", "saucerization", "intravenously"],
        posPct: { x: 50, y: 54 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "الاستئصال والطعم الذاتي",
        titleEn: "Resection + Autologous Graft (Persistent)",
        descIq: "في الحالات العنيدة المستمرة نستأصل العظم المريض ونعيد البناء فوراً بطعم ذاتي.",
        syncKeywords: ["Resection", "autologous graft"],
        posPct: { x: 67, y: 62 },
        color: "#FB7185"
      }
    ],
    xrayTargets: [
      {
        id: "t1",
        labelAr: "نافذة التقشير القشري (Decortication)",
        titleEn: "Cortical Window for Decortication",
        descIq: "على البانوراما نحدد القشرة فوق وتحت الآفة لثقبها وإحداث نزف نشط يجلب خلايا البناء والمضاد الوريدي.",
        syncKeywords: ["decortication", "induce bleeding"],
        posPct: { x: 22, y: 68 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "هدف إزالة الشظية الميتة",
        titleEn: "Radiopaque Sequestrum Removal Target",
        descIq: "يجب إزالة هذه الشظية البيضاء جراحياً بالكامل لأنها تؤوي البكتيريا خارج متناول الدم.",
        syncKeywords: ["Curretage", "saucerization"],
        posPct: { x: 30.5, y: 70 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "حوض التجريف وتوسيع التجويف",
        titleEn: "Saucerization & Curettage Bed",
        descIq: "ننظف كامل التجويف الأسود الممضوغ ونوسع حوافه لإزالة كل نسيج التهابي وجيوب قيح.",
        syncKeywords: ["saucerization", "inter-trabecular"],
        posPct: { x: 24.5, y: 76 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "الحد السليم للاستئصال والطعم",
        titleEn: "Anterior Resection & Autologous Graft Margin",
        descIq: "في الحالات العنيدة نحدد الحد السليم بالعظم الطبيعي لقص الجزء النخري وتعويضه فوراً بطعم ذاتي.",
        syncKeywords: ["Resection", "autologous graft"],
        posPct: { x: 39, y: 81 },
        color: "#FB7185"
      }
    ],
    scenarios: [
      {
        id: "sc-decort",
        labelAr: "1. آلية الـ Decortication وجلب خلايا النخاع",
        xrayLabelAr: "1. تخطيط التقشير وإزالة الشظية على البانوراما",
        badgeEn: "Perforate Cortex -> Marrow Bleeding -> Healing",
        xrayBadgeEn: "Panoramic Plan · Decortication + Sequestrectomy",
        duration: 8,
        focus: { cx: 0.51, cy: 0.45, scale: 1.4 },
        xrayFocus: { cx: 0.28, cy: 0.72, scale: 1.35 },
        highlightTargetId: "t1",
        defaultParam: 30,
        seeIq: "مسارات النزف والخلايا البانية تصعد من النخاع نحو السطح القشري بعد إزالة الجدار الندبي العازل.",
        xraySeeIq: "تظهر البانوراما موقع الشظية البيضاء الميتة وسط التآكل وحدود فتح العظم القشري للتجريف والتقشير.",
        whyIq: "بما أن الجدار الليفي يعزل البكتيريا عن الدم فنكسر هذا العزل بـ decortication لتدخل الخلايا البانية والمضادات الوريدية عالية الجرعة.",
        xrayWhyIq: "الخريطة الشعاعية توضح للجراح عمق الشظية ومسافة العظم المصاب لضمان إزالة كل النخر دون الإضرار بالحد السليم.",
        tipIq: "الجدول المقارن (سلايد 23): الحاد = مضادات + تصريف؛ المزمن = جراحة إلزامية (curettage/saucerization/resection) + High-dose IV Antibiotics.",
        xrayTipIq: "الأشعة تحسم الخطة: التنظيف الجراحي (Curettage + Decortication) إجباري في المزمن مع المضادات الوريدية.",
        tipEn: "Decortication: perforate/remove cortical bone to induce bleeding & release marrow bone-forming cells + High-dose IV antibiotics.",
        xrayTipEn: "Radiographic surgical mapping locates the radiopaque sequestrum and ragged osteolytic cavity requiring mandatory surgical debridement + IV antibiotics.",
        drawCue: "decort"
      },
      {
        id: "sc-resect",
        labelAr: "2. التدرج للآفات الواسعة والمستمرة",
        xrayLabelAr: "2. خطوط الاستئصال والطعم العظمي على البانوراما",
        badgeEn: "Cancellous Chips -> Resection + Autologous Graft",
        xrayBadgeEn: "Panoramic Resection Margins + Immediate Graft",
        duration: 8,
        focus: { cx: 0.52, cy: 0.53, scale: 1.25 },
        xrayFocus: { cx: 0.30, cy: 0.73, scale: 1.28 },
        highlightTargetId: "t4",
        defaultParam: 85,
        seeIq: "نطاق التدخل يتوسع ليشمل كامل التجويف العظمي المصاب مع تخطيط حدود الاستئصال الجراحي وإعادة البناء.",
        xraySeeIq: "الخطان الحمر يرسمان حدود الاستئصال من زاوية الفك حتى العظم السليم أماماً تمهيداً لوضع رقائق إسفنجية أو طعم ذاتي.",
        whyIq: "إذا فشل التجريف والتقشير أو كانت الآفة واسعة ومستمرة لازم نشيل كل العظم النخري ونعوضه برقائق إسفنجية أو طعم ذاتي فوري.",
        xrayWhyIq: "قياس طول الآفة بالأشعة يحدد هل تكفي الرقائق العظمية مع التقشير أم نلجأ لاستئصال قطاعي وطعم ذاتي فوري.",
        tipIq: "حفظ التدرج: Small (curettage + decortication) -> Extensive (+ cancellous bone chips) -> Persistent (resection + autologous graft).",
        xrayTipIq: "عند امتداد التآكل الشعاعي حتى القشرة السفلية واستمرار الأعراض: Resection + Immediate Autologous Graft.",
        tipEn: "Small: curettage + decortication; Extensive: decortication + cancellous chips; Persistent: resection + immediate autologous graft.",
        xrayTipEn: "Extent on panoramic film guides surgical scale: small/extensive lesions get decortication (+/- cancellous chips); persistent lesions need resection + autologous graft.",
        drawCue: "resect"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      if (st.xrayMode) {
        h2.drawFixedGuide(ctx, toPx(0.18, 0.62), toPx(0.18, 0.85), "حد الاستئصال الخلفي", "#FB7185", true);
        h2.drawFixedGuide(ctx, toPx(0.39, 0.64), toPx(0.39, 0.86), "حد الاستئصال الأمامي", "#FB7185", true);
        h2.drawOrbitPath(ctx, toPx(0.305, 0.70).x, toPx(0.305, 0.70).y, 34, 24, t, { color: "#2DD4BF", showCursor: true });
        return;
      }
      if (st.paramVal < 60 && st.scenario.drawCue === "decort") {
        [0.42, 0.50, 0.58].forEach((nx, i) => {
          const bot = toPx(nx, 0.52);
          const top = toPx(nx, 0.37);
          h2.drawFlowTrack(ctx, [bot, top], (t + i * 0.2) % 1, "#2DD4BF", { width: 2.3 });
        });
        h2.drawCanvasPill(ctx, toPx(0.50, 0.33).x, toPx(0.50, 0.33).y, "ثقوب Decortication", "#2DD4BF");
      } else {
        h2.drawFixedGuide(ctx, toPx(0.32, 0.36), toPx(0.32, 0.66), "حد الاستئصال", "#FB7185", true);
        h2.drawFixedGuide(ctx, toPx(0.68, 0.36), toPx(0.68, 0.66), "حد الاستئصال", "#FB7185", true);
        h2.drawFocusAperture(ctx, { x: 0.50, y: 0.52 }, 0.24, 0.35);
      }
    }
  }
};
