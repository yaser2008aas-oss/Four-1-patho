const IMG_SCLER = "/src/assets/images/focal_diffuse_sclerosing_jaw_1795942895983.jpg";
const IMG_GARRE = "/src/assets/images/garre_onion_skin_periostitis_1795942897391.jpg";
const IMG_ORN = "/src/assets/images/orn_mronj_osteonecrosis_jaw_1795942897035.jpg";
const XRAY_FOCAL = "/src/assets/images/xray_focal_condensing_osteitis_1795945776989.jpg";
const XRAY_DIFFUSE = "/src/assets/images/xray_diffuse_sclerosing_jaw_1795945778679.jpg";
const XRAY_GARRE = "/src/assets/images/xray_garre_onion_skin_occlusal_1795945780176.jpg";
const XRAY_ORN = "/src/assets/images/xray_orn_mronj_osteonecrosis_1795945779034.jpg";

export const STUDIO_SPECS_PART_2 = {
  "p6-t1": {
    topicId: "p6-t1",
    simId: "p6-focal-sclerosing",
    imageUrl: IMG_SCLER,
    supportsXray: true,
    xrayImageUrl: XRAY_FOCAL,
    imageAlt: "Mandibular first molar with deep carious pulpitis and dense focal radiopaque condensing osteitis mass at root apex",
    hudTitleAr: "التصلب البؤري (Condensing Osteitis) عند ذروة الرحى الأولى السفلية",
    xrayHudTitleAr: "أشعة التصلب البؤري: كتلة بيضاء كثيفة عند ذروة الرحى المتسوسة",
    hudBadgeEn: "Young Adults · Mandibular 1st Molar · Persists Indefinitely",
    interactiveParam: {
      labelAr: "شدة التحفيز الالتهابي المزمن من اللب:",
      minLabel: "سن سليم (Osteopetrosis)",
      maxLabel: "لب ملتهب مزمن (Condensing)",
      defaultVal: 78,
      formatReadout: (v) => {
        if (v < 35) return { text: "سن سليم = Focal Periapical Osteopetrosis", tone: "info" };
        return { text: "تسوس + التهاب لب = Condensing Osteitis ✓", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.252, y: 0.24 },
      p1: { x: 0.215, y: 0.785 },
      handleLabel: "تتبع المحفز من التاج للذروة ⇅"
    },
    xrayDragGizmo: {
      kind: "line",
      p0: { x: 0.495, y: 0.28 },
      p1: { x: 0.60, y: 0.75 },
      handleLabel: "تتبع التسوس للكتلة الذروية ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "تسوس عميق والتهاب لب مزمن",
        titleEn: "Long-Standing Pulpitis (Primary Etiology)",
        descIq: "المحفز الالتهابي الخفيف المزمن من تسوس وتهيج اللب هو السبب الأشيع للتصلب البؤري.",
        syncKeywords: ["long-standing pulpitis", "low-grade inflammatory"],
        posPct: { x: 25.2, y: 32 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "الكتلة المتصلبة عند الذروة",
        titleEn: "Condensing Osteitis (Mandibular 1st Molar)",
        descIq: "تظهر عادة عند الشباب بدون أعراض ككتلة بيضاء عند ذروة الرحى الأولى السفلية.",
        syncKeywords: ["mandibular first molars", "young adults", "asymptomatic"],
        posPct: { x: 21.5, y: 78.5 },
        color: "#2DD4BF"
      },
      {
        id: "t3",
        labelAr: "سن سليم (Osteopetrosis)",
        titleEn: "Caries-Free Tooth -> Focal Periapical Osteopetrosis",
        descIq: "إذا ظهرت الكتلة يم سن سليم غير مرمم فتسمى Focal periapical osteopetrosis.",
        syncKeywords: ["caries-free", "focal periapical osteopetrosis"],
        posPct: { x: 40, y: 58 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "بقاء الكتلة كـ Bony Scar",
        titleEn: "Persists Indefinitely (Bony Scar)",
        descIq: "الكتلة العظمية المتصلبة تبقى بالفك للأبد حتى بعد قلع السن وتسمى Bony scar.",
        syncKeywords: ["indefinitely", "bony scar"],
        posPct: { x: 15, y: 78 },
        color: "#FB7185"
      }
    ],
    xrayTargets: [
      {
        id: "t1",
        labelAr: "تسوس عميق واصل لحجرة اللب",
        titleEn: "Deep Coronal Caries -> Long-Standing Pulpitis",
        descIq: "نشوف تجويفاً أسود عميقاً في تاج الرحى الأولى السفلية وصل لحجرة اللب وأحدث التهاباً مزمناً خفيف الدرجة.",
        syncKeywords: ["long-standing pulpitis", "low-grade inflammatory"],
        posPct: { x: 49.5, y: 28 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "كتلة بيضاء متجانسة عند الذروة",
        titleEn: "Dense Radiopaque Condensing Osteitis",
        descIq: "كتلة عظمية بيضاء كثيفة ومحددة مباشرة عند ذروة الجذر الوحشي للرحى الأولى السفلية بدون هالة سوداء حولها.",
        syncKeywords: ["mandibular first molars", "young adults", "asymptomatic"],
        posPct: { x: 60, y: 75 },
        color: "#2DD4BF"
      },
      {
        id: "t3",
        labelAr: "الضاحك السليم المجاور (للمقارنة)",
        titleEn: "Caries-Free Premolar (Osteopetrosis If Here)",
        descIq: "إذا ظهرت نفس هذه الكتلة البيضاء تحت جذر هذا الضاحك السليم الخالي من التسوس نسميها Focal periapical osteopetrosis.",
        syncKeywords: ["caries-free", "focal periapical osteopetrosis"],
        posPct: { x: 32, y: 50 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "اندماج الكتلة بالعظم (Bony Scar)",
        titleEn: "Well-Marginated Sclerosis -> Bony Scar",
        descIq: "الكتلة تندمج تدريجياً مع الترابيكولا المحيطة وتبقى بالفك للأبد كـ Bony scar حتى لو قلعنا الرحى المسببة.",
        syncKeywords: ["indefinitely", "bony scar"],
        posPct: { x: 60, y: 84 },
        color: "#FB7185"
      }
    ],
    scenarios: [
      {
        id: "sc-pulp-stimulus",
        labelAr: "1. انتقال المحفز من اللب إلى الذروة",
        xrayLabelAr: "1. قراءة الأشعة الذروية: تسوس عميق + كتلة بيضاء عند الذروة",
        badgeEn: "Long-Standing Pulpitis -> Focal Sclerosis",
        xrayBadgeEn: "Periapical X-Ray · Deep Caries + Focal Radiopacity",
        duration: 8,
        focus: { cx: 0.25, cy: 0.50, scale: 1.4 },
        xrayFocus: { cx: 0.52, cy: 0.53, scale: 1.15 },
        highlightTargetId: "t2",
        defaultParam: 80,
        seeIq: "على اليسار سن رحى أولى سفلية فيها تسوس عميق نازل لحجرة اللب وعند ذروة الجذر تشوف كتلة عظمية بيضاء كثيفة.",
        xraySeeIq: "بالأشعة الذروية نشوف تسوساً أسود عميقاً في تاج الرحى الأولى السفلية وعند ذروة الجذر الوحشي كتلة بيضاء مدورة كثيفة متصلة بالذروة.",
        whyIq: "ردة فعل العظم الدفاعية تجاه محفز خفيف وطويل الأمد من اللب الملتهب تبني عظماً كثيفاً متجانساً حول الذروة وغالباً بدون أي ألم.",
        xrayWhyIq: "الالتهاب القنوي المزمن ينشط بانيات العظم حول الذروة فتزيد كثافة العظم ليظهر كظل أبيض متجانس (Radiopaque mass) بلا هالة سوداء.",
        tipIq: "ركز: الشباب (young adults) + بدون أعراض + الرحى الأولى السفلية + يبقى بالفك للأبد (bony scar) حتى بعد القلع.",
        xrayTipIq: "وصف الأشعة: Localized well-defined radiopacity at mandibular 1st molar apex below deep caries -> Condensing Osteitis.",
        tipEn: "Condensing osteitis: young adults + asymptomatic + mandibular 1st molar apex + remains indefinitely after extraction.",
        xrayTipEn: "Periapical X-ray shows deep coronal caries communicating with pulp + localized homogeneous radiopaque mass at distal apex.",
        drawCue: "pulp-down"
      },
      {
        id: "sc-caries-free",
        labelAr: "2. فرق المصطلح عند السن السليم",
        xrayLabelAr: "2. التمييز بالأشعة: سن متسوس مقابل سن سليم (Osteopetrosis)",
        badgeEn: "Caries-Free Tooth -> Focal Periapical Osteopetrosis",
        xrayBadgeEn: "X-Ray Comparison · Sound Premolar vs Carious Molar",
        duration: 8,
        focus: { cx: 0.34, cy: 0.52, scale: 1.45 },
        xrayFocus: { cx: 0.44, cy: 0.50, scale: 1.18 },
        highlightTargetId: "t3",
        defaultParam: 20,
        seeIq: "التركيز ينتقل للضاحك السليم المجاور الخالي من التسوس والحشوات لمعرفة التسمية الخاصة في حال وجود كتلة ذروية تحته.",
        xraySeeIq: "قارن بين الضاحك السليم يساراً بتاج أبيض ناصع وجذر طبيعي مع الرحى المتسوسة وسط الأشعة وكتلتها الذروية البيضاء.",
        whyIq: "بسبب إطباق غلط أو سبب مجهول قد تتكون كتلة مماثلة يم سن سليم تماماً وهنا التسمية الامتحانية تتغير.",
        xrayWhyIq: "النظر للتاج بالأشعة حاسم: وجود تسوس أو حشوة عميقة يرجح Condensing osteitis بينما تاج سليم تماماً مع كتلة بيضاء يعني Osteopetrosis.",
        tipIq: "مصيدة امتحان مؤكدة: إذا السن سليم (caries-free / sound unrestored) = Focal periapical osteopetrosis.",
        xrayTipIq: "سؤال أشعة سريع: نفس الكتلة البيضاء لو ظهرت عند ذروة الضاحك السليم = Focal Periapical Osteopetrosis.",
        tipEn: "When associated with caries-free sound unrestored teeth it is termed focal periapical osteopetrosis.",
        xrayTipEn: "Checking coronal caries/restoration on X-ray distinguishes Condensing Osteitis from Focal Periapical Osteopetrosis.",
        drawCue: "sound-tooth"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      if (st.xrayMode) {
        h2.drawFlowTrack(ctx, [toPx(0.495, 0.28), toPx(0.56, 0.54), toPx(0.60, 0.72)], t, "#FBBF24", { width: 2.5, label: "Pulpitis -> Condensing Mass" });
        h2.drawOrbitPath(ctx, toPx(0.60, 0.75).x, toPx(0.60, 0.75).y, 44, 34, t, { color: "#2DD4BF", showCursor: true });
        return;
      }
      if (st.paramVal >= 40 && st.scenario.drawCue === "pulp-down") {
        h2.drawFlowTrack(ctx, [toPx(0.252, 0.24), toPx(0.252, 0.42), toPx(0.215, 0.75)], t, "#FBBF24", { width: 2.6, label: "محفز التهاب اللب" });
        h2.drawOrbitPath(ctx, toPx(0.215, 0.785).x, toPx(0.215, 0.785).y, 38, 28, t, { color: "#2DD4BF", showCursor: true });
      } else {
        const pt = toPx(0.39, 0.68);
        h2.drawShockRings(ctx, pt.x, pt.y, t, 22, "#38BDF8");
        h2.drawCanvasPill(ctx, pt.x, pt.y + 28, "سن سليم = Osteopetrosis", "#38BDF8");
      }
    }
  },

  "p6-t2": {
    topicId: "p6-t2",
    simId: "p6-focal-histo-tx",
    imageUrl: IMG_SCLER,
    supportsXray: true,
    xrayImageUrl: XRAY_FOCAL,
    imageAlt: "Treatment focus on endodontic pulp therapy of mandibular first molar while leaving the condensing osteitis bone mass untouched",
    hudTitleAr: "علاج اللب وترك العظم المتصلب بدون إزالة جراحية",
    xrayHudTitleAr: "القرار العلاجي من الأشعة: علاج عصب الرحى وترك الكتلة الذروية بلا قص",
    hudBadgeEn: "Treat Pulp Only · No Bone Removal Required",
    interactiveParam: {
      labelAr: "اختيار الخطة العلاجية:",
      minLabel: "علاج الجذور (Endo)",
      maxLabel: "قلع السن المتهدم",
      defaultVal: 30,
      formatReadout: (v) => {
        if (v < 55) return { text: "علاج العصب / الترميم + ترك العظم ✓", tone: "ok" };
        return { text: "قلع السن + بقاء الكتلة كـ Bone Scar", tone: "info" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.252, y: 0.34 },
      p1: { x: 0.215, y: 0.66 },
      handleLabel: "تقدم علاج القناة الجذرية ⇅"
    },
    xrayDragGizmo: {
      kind: "line",
      p0: { x: 0.495, y: 0.28 },
      p1: { x: 0.58, y: 0.62 },
      handleLabel: "مسار علاج العصب بالأشعة ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "معالجة اللب الملتهب (Endo)",
        titleEn: "Addressing Underlying Pulp Cause",
        descIq: "نركز على معالجة اللب الملتهب بترميم السن أو حشوة الجذر أو القلع حسب الحالة السريرية.",
        syncKeywords: ["inflamed pulp", "endodontic", "extract"],
        posPct: { x: 25.2, y: 34 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "الكتلة العظمية: ممنوع إزالتها",
        titleEn: "No Lesion Removal Required",
        descIq: "إزالة الكتلة العظمية جراحياً غير ضرورية أبداً لأنها رد فعل فسيولوجي لمحفز معروف.",
        syncKeywords: ["No Lesion Removal", "not necessary"],
        posPct: { x: 21.5, y: 78.5 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "المجهر والتشخيص التفريقي",
        titleEn: "Dense Bone + Scanty CT + 6 DDx Entities",
        descIq: "تحت المجهر عظم متصلب ونسيج ضام قليل وخلايا التهابية ونفرقه عن 6 آفات متكلسة بالـ DDx.",
        syncKeywords: ["Scanty connective tissue", "cementoblastoma", "hypercementosis"],
        posPct: { x: 15, y: 65 },
        color: "#FBBF24"
      },
      {
        id: "t4",
        labelAr: "دواعي الخزعة النادرة",
        titleEn: "Biopsy Only If Serious DDx Suspected",
        descIq: "لا نأخذ خزعة إلا إذا احتجنا استبعاد أمراض أخطر ضمن التشخيص التفريقي.",
        syncKeywords: ["biopsy", "rule out"],
        posPct: { x: 28, y: 68 },
        color: "#38BDF8"
      }
    ],
    xrayTargets: [
      {
        id: "t1",
        labelAr: "القناة الجذرية للعلاج اللبي",
        titleEn: "Distal & Mesial Canals (Endo Focus)",
        descIq: "العلاج يوجه بالكامل نحو تنظيف وحشو هذه القنوات الجذرية وإزالة التسوس لإيقاف المحفز الالتهابي.",
        syncKeywords: ["inflamed pulp", "endodontic", "extract"],
        posPct: { x: 56, y: 52 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "الكتلة البيضاء: لا تستأصل جراحياً",
        titleEn: "Leave Condensing Bone Mass Untouched",
        descIq: "نترك هذه الكتلة العظمية البيضاء كما هي بلا جراحة أو كحت لأنها استجابة حميدة تماماً.",
        syncKeywords: ["No Lesion Removal", "not necessary"],
        posPct: { x: 60, y: 75 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "الحدود المندمجة والتشخيص التفريقي",
        titleEn: "Radiopaque Border vs 6 DDx Entities",
        descIq: "انتبه لغياب الهالة السوداء المحيطة لتفريقها شعاعياً عن cementoblastoma و complex odontoma والـ DDx الستة.",
        syncKeywords: ["Scanty connective tissue", "cementoblastoma", "hypercementosis"],
        posPct: { x: 60, y: 84 },
        color: "#FBBF24"
      },
      {
        id: "t4",
        labelAr: "علاج التاج أو قلع السن المتهدم",
        titleEn: "Coronal Seal / Biopsy Only If Atypical",
        descIq: "نرمم التاج أو نقلع السن إذا كان غير قابل للترميم ولا نلجأ للخزعة إلا عند الشك بآفة أخطر.",
        syncKeywords: ["biopsy", "rule out"],
        posPct: { x: 49.5, y: 28 },
        color: "#38BDF8"
      }
    ],
    scenarios: [
      {
        id: "sc-endo-only",
        labelAr: "1. تنظيف القناة وترك العظم بدون جراحة",
        xrayLabelAr: "1. توجيه العلاج بالأشعة: سحب العصب وترك الكتلة الذروية",
        badgeEn: "Treat Pulp · Leave Sclerotic Bone Alone",
        xrayBadgeEn: "X-Ray Treatment Plan · Endo Only · Keep Bone",
        duration: 8,
        focus: { cx: 0.24, cy: 0.54, scale: 1.42 },
        xrayFocus: { cx: 0.54, cy: 0.55, scale: 1.18 },
        highlightTargetId: "t1",
        defaultParam: 30,
        seeIq: "الأدوات العلاجية تتبع مسار القنوات الجذرية لتنظيف اللب المصاب بينما الكتلة الذروية البيضاء تبقى محمية بدون لمس جراحي.",
        xraySeeIq: "المسار الأخضر ينزل داخل القنوات الجذرية للرحى المتسوسة بينما الخط المتقطع الأحمر يحذر من قص الكتلة البيضاء بالأسفل.",
        whyIq: "بما أن الآفة استجابة فسيولوجية طبيعية للعظم تجاه تهيج العصب فإن جراحة قص العظم غير مبررة وتزيد الضرر بلا فائدة.",
        xrayWhyIq: "منظر الكتلة المندمجة مع العظم بدون هالة تدميرية يؤكد أنها غير ورمية فيكفي علاج السن المسبب (Endo أو قلع) بلا أي جراحة للعظم.",
        tipIq: "القاعدة العلاجية: No surgical removal of bone lesion + عالج السن فقط (Restore / Endo / Extract).",
        xrayTipIq: "الأشعة تقول: عالج القنوات أو اقلع السن المسبب ولا تقترب جراحياً من الكتلة الذروية البيضاء أبداً.",
        tipEn: "Treatment: No surgical removal required; focus on inflamed pulp (restore or endodontic treatment or extraction).",
        xrayTipEn: "Radiograph confirms benign reactive sclerosis: treat the pulp/tooth only; surgical bone removal is NOT necessary.",
        drawCue: "endo-clean"
      },
      {
        id: "sc-ddx",
        labelAr: "2. التشخيص التفريقي الستي ودور الخزعة",
        xrayLabelAr: "2. التفريق الشعاعي عن الآفات البيضاء الستة (6 DDx)",
        badgeEn: "6 Radiopaque DDx · Biopsy Only If Needed",
        xrayBadgeEn: "X-Ray DDx · No Radiolucent Rim Around Lesion",
        duration: 8,
        focus: { cx: 0.28, cy: 0.56, scale: 1.35 },
        xrayFocus: { cx: 0.56, cy: 0.56, scale: 1.25 },
        highlightTargetId: "t3",
        defaultParam: 65,
        seeIq: "الدائرة الفاحصة تحيط بالكتلة الذروية للتنبيه على مقارنتها مع الآفات البيضاء الستة الأخرى في أشعة الفك.",
        xraySeeIq: "التركيز ينزل على ذروة الجذر الوحشي لملاحظة التحام الكتلة البيضاء بالعظم المحيط بدون حافة سوداء فاصلة.",
        whyIq: "الآفات المتكلسة مثل cementoblastoma أو complex odontoma قد تشبه التصلب البؤري بالأشعة ولا نحتاج خزعة إلا للشك بتشخيص أخطر.",
        xrayWhyIq: "الـ cementoblastoma والـ complex odontoma يحيط بها غالباً خط أسود شفاف (radiolucent rim) بينما في Condensing osteitis تندمج الكتلة بالعظم.",
        tipIq: "احفظ قائمة الـ DDx: Periapical cemental dysplasia / Osteoma / Complex odontoma / Cementoblastoma / Osteoblastoma / Hypercementosis.",
        xrayTipIq: "تفريق الأشعة الحاسم عن 6 آفات: غياب الـ radiolucent rim + وجود تسوس/التهاب لب = Condensing osteitis.",
        tipEn: "DDx: periapical cemental dysplasia / osteoma / complex odontoma / cementoblastoma / osteoblastoma / hypercementosis.",
        xrayTipEn: "6 Radiopaque DDx on X-ray; biopsy is reserved strictly to rule out more serious entities.",
        drawCue: "ddx-ring"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      if (st.xrayMode) {
        h2.drawFlowTrack(ctx, [toPx(0.495, 0.28), toPx(0.56, 0.54)], t, "#2DD4BF", { width: 2.4 });
        h2.drawFixedGuide(ctx, toPx(0.51, 0.75), toPx(0.69, 0.75), "لا تقص العظم المتصلب", "#FB7185", true);
        return;
      }
      if (st.scenario.drawCue === "endo-clean") {
        h2.drawFlowTrack(ctx, [toPx(0.252, 0.28), toPx(0.20, 0.48), toPx(0.19, 0.65)], t, "#2DD4BF", { width: 2.4 });
        h2.drawFlowTrack(ctx, [toPx(0.252, 0.28), toPx(0.28, 0.48), toPx(0.275, 0.65)], t, "#2DD4BF", { width: 2.4 });
        h2.drawFixedGuide(ctx, toPx(0.14, 0.72), toPx(0.30, 0.72), "ممنوع قص العظم", "#FB7185", true);
      } else {
        const pt = toPx(0.215, 0.785);
        h2.drawOrbitPath(ctx, pt.x, pt.y, 44, 32, t, { color: "#FBBF24", showCursor: true });
        h2.drawFocusAperture(ctx, { x: 0.215, y: 0.77 }, 0.19, 0.36);
      }
    }
  },

  "p7-t1": {
    topicId: "p7-t1",
    simId: "p7-diffuse-clinical-xray",
    imageUrl: IMG_SCLER,
    supportsXray: true,
    xrayImageUrl: XRAY_DIFFUSE,
    imageAlt: "Right side of mandible showing chronic periodontal pockets feeding diffuse ill-defined radiopaque bone sclerosis across jaw body",
    hudTitleAr: "التصلب المنتشر: بوابة اللثة والامتداد الواسع و Scintigraphy",
    xrayHudTitleAr: "بانوراما التصلب المنتشر: بياض قطني واسع غير محدد وتثخن القشرة السفلية",
    hudBadgeEn: "Middle-Aged Black Women · Periodontal Entry · Scintigraphy",
    interactiveParam: {
      labelAr: "تقدم المراحل الشعاعية للآفة:",
      minLabel: "مرحلة مبكرة (مختلط)",
      maxLabel: "مرحلة متقدمة (بياض + سمحاق)",
      defaultVal: 75,
      formatReadout: (v) => {
        if (v < 45) return { text: "مبكر: مناطق سوداء + كتل متصلبة", tone: "info" };
        return { text: "متقدم: تصلب أبيض + تثخن سمحاقي ⚠️", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.585, y: 0.41 },
      p1: { x: 0.85, y: 0.68 },
      handleLabel: "اسحب امتداد التصلب المنتشر ↘"
    },
    xrayDragGizmo: {
      kind: "line",
      p0: { x: 0.23, y: 0.72 },
      p1: { x: 0.78, y: 0.68 },
      handleLabel: "امتداد التصلب القطني بالبانوراما ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "بوابة الدخول: أمراض اللثة",
        titleEn: "Portal of Entry: Chronic Periodontal Disease",
        descIq: "الالتهاب اللثوي المزمن هو المدخل الرئيسي للبكتيريا ضعيفة الضراوة بينما التسوس أقل دوراً.",
        syncKeywords: ["periodontal disease", "low virulence"],
        posPct: { x: 58.5, y: 41 },
        color: "#FB7185"
      },
      {
        id: "t2",
        labelAr: "التصلب المنتشر غير المحدد",
        titleEn: "Diffuse Ill-Defined Sclerosis",
        descIq: "تضرب جزءاً كبيراً من الفك السفلي أو العلوي بمسار مزمن طويل ونوبات ألم حادة.",
        syncKeywords: ["large portion", "protracted chronic", "middle aged Black women"],
        posPct: { x: 73, y: 62 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "تثخن السمحاق المتقدم",
        titleEn: "Advanced Stage Periosteal Thickening",
        descIq: "بالمراحل المتقدمة يطغى التصلب الأبيض مع تثخن السمحاق القشري.",
        syncKeywords: ["advanced stages", "periosteal thickening"],
        posPct: { x: 77, y: 76 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "الامتداد بالـ Scintigraphy",
        titleEn: "Scintigraphy for Full Anatomical Extent",
        descIq: "الفحص بالوميض العظمي Scintigraphy مفيد بشكل خاص لرؤية كامل الامتداد التشريحي بالفك والرأد.",
        syncKeywords: ["Scintigraphy", "anatomical extent"],
        posPct: { x: 89, y: 36 },
        color: "#2DD4BF"
      }
    ],
    xrayTargets: [
      {
        id: "t1",
        labelAr: "بوابة اللثة وفقدان العظم السنخي",
        titleEn: "Chronic Periodontal Crest Entry",
        descIq: "يلاحظ تآكل الحواف السنخية حول الأرحاء السفلية كمدخل مزمن للبكتيريا ضعيفة الضراوة نحو الجسم الفكي.",
        syncKeywords: ["periodontal disease", "low virulence"],
        posPct: { x: 32, y: 59 },
        color: "#FB7185"
      },
      {
        id: "t2",
        labelAr: "تصلب قطني منتشر غير محدد الحدود",
        titleEn: "Diffuse Cotton-Wool Ill-Defined Sclerosis",
        descIq: "كتل بيضاء قطنية متفرقة ومتداخلة بلا حدود واضحة تنتشر عبر قطاع كبير من جسم الفك السفلي.",
        syncKeywords: ["large portion", "protracted chronic", "middle aged Black women"],
        posPct: { x: 23, y: 72 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "تثخن القشرة السفلية والسمحاق",
        titleEn: "Inferior Cortex Periosteal Thickening",
        descIq: "في المراحل المتقدمة يطغى التصلب الأبيض الكثيف مع زيادة سماكة الحافة القشرية السفلية والسمحاق.",
        syncKeywords: ["advanced stages", "periosteal thickening"],
        posPct: { x: 28, y: 87 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "امتداد الآفة للرأد (Scintigraphy)",
        titleEn: "Wide Extent Requiring Scintigraphy",
        descIq: "لأن الآفة تمتد بالجهة المقابلة وتصل نحو الرأد يصبح مسح Scintigraphy ضرورياً لتحديد كامل الامتداد.",
        syncKeywords: ["Scintigraphy", "anatomical extent"],
        posPct: { x: 86, y: 55 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-perio-entry",
        labelAr: "1. دخول البكتيريا من الجيوب اللثوية",
        xrayLabelAr: "1. قراءة البانوراما: بوابة اللثة والتصلب القطني المنتشر",
        badgeEn: "Chronic Periodontitis -> Diffuse Jaw Sclerosis",
        xrayBadgeEn: "Panoramic X-Ray · Diffuse Cotton-Wool Sclerosis",
        duration: 8,
        focus: { cx: 0.72, cy: 0.54, scale: 1.32 },
        xrayFocus: { cx: 0.44, cy: 0.66, scale: 1.05 },
        highlightTargetId: "t2",
        defaultParam: 65,
        seeIq: "على اليمين نشوف جيوباً لثوية حمراء ملتهبة تنزل منها المسارات نحو جسم الفك المتصلب المنتشر.",
        xraySeeIq: "البانوراما تكشف غيوماً وبقعاً بيضاء متصلبة مشوشة الحواف تنتشر على طول الفك السفلي من الخلف للأمام تحت الجيوب اللثوية.",
        whyIq: "عكس التصلب البؤري اللي سببه التهاب لب سن واحد هنا بكتيريا ضعيفة الضراوة تدخل عبر الجيوب اللثوية المزمنة وتسوي تصلباً واسعاً.",
        xrayWhyIq: "المراحل المبكرة تظهر خليطاً من السواد والتصلب ثم في المراحل المتقدمة يطغى البياض القطني المنتشر مع تثخن القشرة السفلية.",
        tipIq: "أشيع ديموغرافية: Middle-aged Black women + مدخل البكتيريا: Chronic periodontal disease.",
        xrayTipIq: "وصف البانوراما: Large diffuse ill-defined radiopaque sclerosis + thickened inferior cortex.",
        tipEn: "Demographics: Middle-aged Black women; Portal of entry: Chronic periodontal disease (low-virulence bacteria).",
        xrayTipEn: "Panoramic shows early mixed radiolucent/sclerotic foci progressing to diffuse ill-defined sclerosis & periosteal thickening.",
        drawCue: "perio-spread"
      },
      {
        id: "sc-scintigraphy",
        labelAr: "2. تقييم الامتداد الكامل بـ Scintigraphy",
        xrayLabelAr: "2. تجاوز حدود البانوراما والحاجة لفحص Scintigraphy",
        badgeEn: "Radiographic Progression + Scintigraphy",
        xrayBadgeEn: "Panoramic Extent -> Confirm Full Activity via Scintigraphy",
        duration: 8,
        focus: { cx: 0.78, cy: 0.50, scale: 1.25 },
        xrayFocus: { cx: 0.52, cy: 0.64, scale: 1.02 },
        highlightTargetId: "t4",
        defaultParam: 90,
        seeIq: "المسح يغطي كامل جسم الفك السفلي صعوداً إلى زاوية الفك والرأد لتحديد الحدود الحقيقية للآفة.",
        xraySeeIq: "ملاحظة امتداد البقع التصلبية من الفك الأيمن عبر الذقن إلى الرأد الأيسر بصورة البانوراما الكاملة.",
        whyIq: "لأن حدود الآفة مشوشة وتنتشر بمساحة واسعة من الفك فإن Scintigraphy يكشف النشاط العظمي الحقيقي والامتداد التشريحي الكامل.",
        xrayWhyIq: "على البانوراما قد تختبئ الحدود الفعلية للنشاط الالتهابي داخل التصلب الكثيف لذا يُستعان بالـ Scintigraphy لقياس النشاط الفسيولوجي الكامل.",
        tipIq: "للامتحان: الأداة التشخيصية لتقييم المدى التشريحي الكامل في Diffuse Sclerosing هي Scintigraphy.",
        xrayTipIq: "للمراجعة: إذا ذُكر فحص يحدد المدى التشريحي الكامل بالـ Diffuse Sclerosing اختر Scintigraphy فوراً.",
        tipEn: "Imaging tool: Scintigraphy is particularly useful for assessing the full anatomical extent of diffuse sclerosing osteomyelitis.",
        xrayTipEn: "Scintigraphy supplements diffuse ill-defined panoramic findings to map the entire active mandibular & ramus involvement.",
        drawCue: "scint-scan"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      if (st.xrayMode) {
        h2.drawFlowTrack(ctx, [toPx(0.18, 0.66), toPx(0.50, 0.79), toPx(0.84, 0.64)], t, "#2DD4BF", { width: 2.6, label: "تصلب منتشر واسع بالفك" });
        h2.drawShockRings(ctx, toPx(0.23, 0.72).x, toPx(0.23, 0.72).y, t, 28, "#FBBF24");
        return;
      }
      if (st.scenario.drawCue === "perio-spread") {
        h2.drawFlowTrack(ctx, [toPx(0.585, 0.41), toPx(0.68, 0.56), toPx(0.77, 0.67)], t, "#FB7185", { width: 2.6, label: "دخول من اللثة" });
        h2.drawFlowTrack(ctx, [toPx(0.65, 0.40), toPx(0.74, 0.59)], (t + 0.35) % 1, "#FBBF24", { width: 2.3 });
      } else {
        h2.drawFlowTrack(ctx, [toPx(0.60, 0.68), toPx(0.80, 0.62), toPx(0.89, 0.36)], t, "#2DD4BF", { width: 2.8, label: "مسح Scintigraphy الكامل" });
        h2.drawShockRings(ctx, toPx(0.73, 0.62).x, toPx(0.73, 0.62).y, t, 32, "#2DD4BF");
      }
    }
  },

  "p7-t2": {
    topicId: "p7-t2",
    simId: "p7-diffuse-histo-mgmt",
    imageUrl: IMG_SCLER,
    supportsXray: true,
    xrayImageUrl: XRAY_DIFFUSE,
    imageAlt: "Side-by-side comparison of Focal Condensing Osteitis on left versus avascular Diffuse Sclerosing Osteomyelitis on right",
    hudTitleAr: "العظم اللاوعائي وخطوط الانعكاس وعلاج التصلب المنتشر",
    xrayHudTitleAr: "تفسير البانوراما: لماذا نمتنع عن الاستئصال ونفصل Florid Dysplasia",
    hudBadgeEn: "Reversal Lines · No Resection · Antibiotics / Steroids / Pamidronate / HBO",
    interactiveParam: {
      labelAr: "التركيز العلاجي للآفة المنتشرة:",
      minLabel: "إزالة السبب + مضادات",
      maxLabel: "بروتوكول متقدم (HBO + Pamidronate)",
      defaultVal: 60,
      formatReadout: (v) => {
        if (v < 40) return { text: "1. إزالة مصدر اللثة + مضادات للنوبة", tone: "ok" };
        if (v < 75) return { text: "2. ستيرويدات خفيفة + Decortication", tone: "info" };
        return { text: "3. Pamidronate + Hyperbaric Oxygen ✓", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.215, y: 0.74 },
      p1: { x: 0.73, y: 0.62 },
      handleLabel: "قارن البؤري بالمنتشر ↔"
    },
    xrayDragGizmo: {
      kind: "line",
      p0: { x: 0.23, y: 0.72 },
      p1: { x: 0.76, y: 0.70 },
      handleLabel: "قارن انتشار التصلب بالجهتين ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الفرق مع Florid Osseous Dysplasia",
        titleEn: "DDx: Inflammatory vs Dysplastic Process",
        descIq: "يتشابه مع Florid osseous dysplasia لكن التصلب المنتشر عملية التهابية بينما الفلوريد خلل تنسج عظمي.",
        syncKeywords: ["florid osseous dysplasia", "dysplastic"],
        posPct: { x: 72, y: 58 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "خطوط الانعكاس ونسيج ليفي",
        titleEn: "Prominent Reversal Lines & Fibrous Marrow",
        descIq: "المجهر يبين نخاعاً ليفياً قليل الالتهاب وحواجز بـ osteoblasts وخطوط انعكاس بارزة وكثيرة.",
        syncKeywords: ["reversal lines", "Scanty marrow", "osteoblasts"],
        posPct: { x: 79, y: 64 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "لماذا نمتنع عن الجراحة الجذرية؟",
        titleEn: "Avascular Tissue & Large Size (No Resection)",
        descIq: "الاستئصال الجراحي غير مناسب عموماً بسبب طبيعة العظم عديم الأوعية وكبر حجم الآفة.",
        syncKeywords: ["avascular", "large size", "inappropriate"],
        posPct: { x: 66, y: 69 },
        color: "#FB7185"
      },
      {
        id: "t4",
        labelAr: "مقارنة مع التصلب البؤري وعلاجه",
        titleEn: "Focal vs Diffuse & Systemic Protocol (HBO/Pamidronate)",
        descIq: "عكس البؤري البسيط يساراً يعالج المنتشر بمضادات وقت الألم وستيرويدات خفيفة و decortication و pamidronate و HBO.",
        syncKeywords: ["corticosteroids", "pamidronate", "hyperbaric oxygen"],
        posPct: { x: 21.5, y: 78.5 },
        color: "#2DD4BF"
      }
    ],
    xrayTargets: [
      {
        id: "t1",
        labelAr: "تشابه Florid Osseous Dysplasia",
        titleEn: "Radiographic Overlap With Florid Dysplasia",
        descIq: "هذا المنظر القطني الثنائي يشبه Florid osseous dysplasia شعاعياً لذا نميز التصلب المنتشر بكونه عملية التهابية تسبب الألم.",
        syncKeywords: ["florid osseous dysplasia", "dysplastic"],
        posPct: { x: 76, y: 70 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "اندماج الكتل البيضاء وقلة الأوعية",
        titleEn: "Confluent Avascular Bone (Reversal Lines)",
        descIq: "الكثافة البيضاء العالية تعكس عظماً متصلباً قليل النخاع والأوعية ذا خطوط انعكاس كثيرة تحت المجهر.",
        syncKeywords: ["reversal lines", "Scanty marrow", "osteoblasts"],
        posPct: { x: 50, y: 79 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "ممنوع الاستئصال (الحجم وقلة التروية)",
        titleEn: "Large Diffuse Extent -> Surgery Inappropriate",
        descIq: "مساحة التصلب ضخمة وتشمل كامل جسم الفك مع نقص تروية شديد لذلك فالاستئصال الجراحي غير مناسب إطلاقاً.",
        syncKeywords: ["avascular", "large size", "inappropriate"],
        posPct: { x: 23, y: 72 },
        color: "#FB7185"
      },
      {
        id: "t4",
        labelAr: "العلاج الدوائي والـ HBO بالرأد",
        titleEn: "Ramus Spread: Steroids, Pamidronate, HBO",
        descIq: "نركز على إزالة سبب اللثة + مضادات للنوبات الحادة + ستيرويدات منخفضة الجرعة و pamidronate والأوكسجين عالي الضغط.",
        syncKeywords: ["corticosteroids", "pamidronate", "hyperbaric oxygen"],
        posPct: { x: 15, y: 56 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-avascular",
        labelAr: "1. العظم اللاوعائي وخطوط الانعكاس",
        xrayLabelAr: "1. دلالة الأشعة: لماذا الاستئصال غير مناسب بالمنتشر؟",
        badgeEn: "Avascular Bone · Prominent Reversal Lines",
        xrayBadgeEn: "Panoramic X-Ray · Too Large & Avascular for Resection",
        duration: 8,
        focus: { cx: 0.52, cy: 0.65, scale: 1.25 },
        xrayFocus: { cx: 0.50, cy: 0.66, scale: 1.05 },
        highlightTargetId: "t3",
        defaultParam: 55,
        seeIq: "التركيز على الكتل المصلبة الكثيفة بالفك الأيمن الخالية تقريباً من الفراغات الوعائية السليمة.",
        xraySeeIq: "شاهد بالبانوراما كيف يغطي التصلب الأبيض الكثيف كامل الفك تقريباً بلا حدود واضحة مما يجعل أي قص جراحي غير عملي وخطيراً.",
        whyIq: "لأن العظم المتصلب قليل التروية جداً وممتد بمساحة كبيرة فإن قصه جراحياً يعرض المريض لنخر ومضاعفات خطيرة بدون شفاء.",
        xrayWhyIq: "حجم الآفة الكبير بالبانوراما مع طبيعتها عديمة الأوعية يفرض الامتناع عن الاستئصال وتفضيل العلاجات الدوائية والأوكسجين عالي الضغط.",
        tipIq: "الفرق مع Florid Osseous Dysplasia: المنتشر = Inflammatory/Infectious؛ الفلوريد = Bony dysplastic process.",
        xrayTipIq: "تحذير الأشعة: كبر الحجم + قلة الأوعية بالمنتشر = Surgical removal is generally inappropriate.",
        tipEn: "Separate Diffuse Sclerosing (inflammatory/infectious) from Florid Osseous Dysplasia (bony dysplastic process).",
        xrayTipEn: "Panoramic demonstrates massive avascular extent explaining why radical surgical removal is generally inappropriate.",
        drawCue: "avascular"
      },
      {
        id: "sc-compare-two",
        labelAr: "2. المقارنة المباشرة: البؤري مقابل المنتشر",
        xrayLabelAr: "2. التفريق عن Florid Dysplasia وخطة العلاج التحفظي",
        badgeEn: "Focal (Left) vs Diffuse (Right)",
        xrayBadgeEn: "Panoramic DDx vs Florid · Conservative Protocol",
        duration: 8,
        focus: { cx: 0.50, cy: 0.52, scale: 1 },
        xrayFocus: { cx: 0.50, cy: 0.68, scale: 1.05 },
        highlightTargetId: "t1",
        defaultParam: 85,
        seeIq: "نظرة شاملة تقارن التصلب البؤري الصغير يم ذروة الرحى الأولى يساراً مع التصلب المنتشر الواسع يميناً.",
        xraySeeIq: "مقارنة الكتل القطنية الموزعة بالجهتين على البانوراما والتي تتشابه بصرياً مع خلل التنسج العظمي المزهر (Florid).",
        whyIq: "البؤري يعالج فقط بعصب أو قلع السن المسبب بينما المنتشر يحتاج إزالة مصدر اللثة + مضادات + ستيرويدات + pamidronate + hyperbaric oxygen.",
        xrayWhyIq: "رغم التشابه الشعاعي فإن التصلب المنتشر يسبب نوبات ألم حادة ونز نزيف/التهاب لثوي ويستجيب للستيرويدات و pamidronate و HBO.",
        tipIq: "علاجات المنتشر من سلايد 34: Antibiotics + Decortication + Low-dose corticosteroids + Pamidronate + Hyperbaric oxygen.",
        xrayTipIq: "تفريق الامتحان: Diffuse (التهابي مؤلم) مقابل Florid osseous dysplasia (خلل تنسج لا التهابي غالباً صامت).",
        tipEn: "Diffuse management: eliminate cause + antibiotics + low-dose steroids + decortication + pamidronate + hyperbaric oxygen.",
        xrayTipEn: "Despite overlapping cotton-wool appearance, Diffuse Sclerosing is an inflammatory process treated conservatively with antibiotics/steroids/pamidronate/HBO.",
        drawCue: "compare-lr"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      if (st.xrayMode) {
        h2.drawFixedGuide(ctx, toPx(0.18, 0.70), toPx(0.82, 0.70), "Diffuse Cotton-Wool Sclerosis", "#FBBF24", true);
        return;
      }
      if (st.scenario.drawCue === "avascular") {
        h2.drawFixedGuide(ctx, toPx(0.60, 0.58), toPx(0.86, 0.58), "عظم Avascular (لا تستأصل)", "#FB7185", true);
        h2.drawShockRings(ctx, toPx(0.73, 0.62).x, toPx(0.73, 0.62).y, t, 28, "#FBBF24");
      } else {
        h2.drawFixedGuide(ctx, toPx(0.215, 0.785), toPx(0.73, 0.62), "Focal (بؤري) ↔ Diffuse (منتشر)", "#2DD4BF", true);
        h2.drawOrbitPath(ctx, toPx(0.215, 0.785).x, toPx(0.215, 0.785).y, 32, 24, t, { color: "#2DD4BF" });
        h2.drawOrbitPath(ctx, toPx(0.73, 0.62).x, toPx(0.73, 0.62).y, 58, 34, (t + 0.5) % 1, { color: "#FB7185" });
      }
    }
  },

  "p8-t1": {
    topicId: "p8-t1",
    simId: "p8-garre-clinical-xray",
    imageUrl: IMG_GARRE,
    supportsXray: true,
    xrayImageUrl: XRAY_GARRE,
    imageAlt: "Occlusal axial cross-section of mandible showing periapical abscess of posterior molar triggering concentric onion-skin laminated cortical bone layers",
    hudTitleAr: "مرض غاري ومظهر قشر البصل (Onion-Skin) بأشعة الإطباق",
    xrayHudTitleAr: "أشعة الإطباق (Occlusal): طبقات قشر البصل الموازية للقشرة عند الرحى المتسوسة",
    hudBadgeEn: "Children & Young Adults · Occlusal X-Ray · Onion-Skin",
    interactiveParam: {
      labelAr: "عدد طبقات قشر البصل السمحاقية:",
      minLabel: "بداية التهيج",
      maxLabel: "توسع طبقي كامل",
      defaultVal: 85,
      formatReadout: (v) => {
        const layers = Math.max(1, Math.round(1 + (v / 100) * 6));
        return { text: `${layers} طبقات متوازية (Onion-Skin) ✓`, tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.42, y: 0.59 },
      p1: { x: 0.255, y: 0.56 },
      handleLabel: "اسحب توسع قشر البصل ←"
    },
    xrayDragGizmo: {
      kind: "line",
      p0: { x: 0.28, y: 0.52 },
      p1: { x: 0.115, y: 0.58 },
      handleLabel: "اسحب توسع طبقات قشر البصل ←"
    },
    targets: [
      {
        id: "t1",
        labelAr: "خراج ذروي برحى سفلية",
        titleEn: "Periapical Abscess (Primary Cause)",
        descIq: "السبب الأشيع لمرض غاري هو خراج ذروي مزمن خفيف الدرجة في رحى سفلية عند طفل أو شاب.",
        syncKeywords: ["periapical abscess", "mandibular molar"],
        posPct: { x: 42, y: 59 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "طبقات قشر البصل المتوازية",
        titleEn: "Concentric Onion-Skin Laminated Layers",
        descIq: "تشاهد بأفضل شكل في أشعة الإطباق Occlusal radiograph كطبقات متحدة المركز متوازية من العظم الجديد.",
        syncKeywords: ["onion-skin", "occlusal", "laminated"],
        posPct: { x: 32, y: 58 },
        color: "#2DD4BF"
      },
      {
        id: "t3",
        labelAr: "تورم صلب غير مؤلم بجلد سليم",
        titleEn: "Hard Non-Tender Unilateral Swelling",
        descIq: "تظهر سريرياً كورم عظمي صلب غير مؤلم بجهة واحدة من الفك السفلي الخلفي بجلد ومخاطية طبيعية.",
        syncKeywords: ["hard", "non-tender", "normal skin"],
        posPct: { x: 25.5, y: 56 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "الجانب المقابل السليم المتوازن",
        titleEn: "Normal Contralateral Mandible",
        descIq: "التضخم يكون في جهة واحدة فقط (unilateral) مقارنةً بالعظم الطبيعي الخالي من التوسع في الجهة الأخرى.",
        syncKeywords: ["children and young adults", "one side"],
        posPct: { x: 61, y: 65 },
        color: "#FB7185"
      }
    ],
    xrayTargets: [
      {
        id: "t1",
        labelAr: "الرحى الأولى المتسوسة (المصدر)",
        titleEn: "Carious 1st Mandibular Molar (Source)",
        descIq: "تظهر الرحى الأولى على اليسار بتسوس تاجي عميق أسود يغذي التهيج الخفيف المزمن نحو القشرة الخدية.",
        syncKeywords: ["periapical abscess", "mandibular molar"],
        posPct: { x: 28, y: 52 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "طبقات قشر البصل (Onion-Skin)",
        titleEn: "Concentric Onion-Skin Laminated Layers",
        descIq: "علامة أشعة الإطباق الذهبية: أقواس بيضاء رفيعة متعاقبة تفصلها خطوط داكنة موازية للقشرة الخدية.",
        syncKeywords: ["onion-skin", "occlusal", "laminated"],
        posPct: { x: 16, y: 56 },
        color: "#2DD4BF"
      },
      {
        id: "t3",
        labelAr: "الحافة الخدية المنتفخة والصلبة",
        titleEn: "Smooth Unilateral Cortical Expansion",
        descIq: "هذه القشرة الخارجية المنتفخة بسلاسة تفسر التورم العظمي الصلب غير المؤلم أحادي الجانب بالعيادة.",
        syncKeywords: ["hard", "non-tender", "normal skin"],
        posPct: { x: 11.5, y: 59 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "القشرة الخدية السليمة بالجهة المقابلة",
        titleEn: "Normal Unexpanded Contralateral Cortex",
        descIq: "على الجهة المقابلة (يمين أشعة الإطباق) نرى القشرة العظمية رفيعة ومستقيمة تماماً بدون أي طبقات أو تورم.",
        syncKeywords: ["children and young adults", "one side"],
        posPct: { x: 80, y: 54 },
        color: "#FB7185"
      }
    ],
    scenarios: [
      {
        id: "sc-onion-layers",
        labelAr: "1. تكوّن طبقات قشر البصل تحت السمحاق",
        xrayLabelAr: "1. قراءة أشعة الـ Occlusal: تمييز طبقات قشر البصل",
        badgeEn: "Low-Grade Infection -> Onion-Skin Expansion",
        xrayBadgeEn: "Mandibular Occlusal X-Ray · Onion-Skin Lamination",
        duration: 8,
        focus: { cx: 0.36, cy: 0.54, scale: 1.38 },
        xrayFocus: { cx: 0.46, cy: 0.54, scale: 1.18 },
        highlightTargetId: "t2",
        defaultParam: 85,
        seeIq: "مقطع إطباقي أفقي يبين رحى سفلية ذات خراج ذروي يدفع طبقات متتالية متحدة المركز من العظم القشري الجديد نحو الخد.",
        xraySeeIq: "بأشعة الإطباق الحقيقية نشوف الرحى المتسوسة وقشرتها الخدية المنتفخة للخارج بطبقات بيضاء متعددة متوازية تشبه تماماً قشور البصل.",
        whyIq: "الأطفال والشباب يمتلكون سمحاقاً نشطاً ومناعة قوية تستجيب للتهيج الخفيف ببناء طبقات متوازية من العظم الحي بدل التنخر.",
        xrayWhyIq: "التصوير الإطباقي (Occlusal film) عمودي على التمدد الخدي لذا يكشف التراصف الطبقي تحت السمحاق بوضوح لا يظهر في الأشعة العادية.",
        tipIq: "أفضل أشعة لتشخيص غاري: Occlusal radiograph وتظهر مظهر onion-skin (laminated) appearance.",
        xrayTipIq: "علامة أشعة Occlusal الكلاسيكية: Concentric laminated onion-skin appearance buccal to carious 1st molar.",
        tipEn: "Garré's: children/young adults + hard non-tender unilateral swelling + occlusal radiograph onion-skin appearance.",
        xrayTipEn: "Occlusal radiograph is diagnostic: concentric laminated radiopaque layers ('onion-skin') adjacent to a carious molar.",
        drawCue: "onion"
      },
      {
        id: "sc-unilateral",
        labelAr: "2. التضخم أحادي الجانب مقارنة بالجهة السليمة",
        xrayLabelAr: "2. مقارنة القوس الكامل: جهة Onion-Skin مقابل جهة سليمة",
        badgeEn: "Hard Non-Tender · Normal Skin & Mucosa",
        xrayBadgeEn: "Occlusal Arch Symmetry · Unilateral Expansion",
        duration: 8,
        focus: { cx: 0.50, cy: 0.50, scale: 1 },
        xrayFocus: { cx: 0.50, cy: 0.50, scale: 1 },
        highlightTargetId: "t4",
        defaultParam: 70,
        seeIq: "مقارنة الفك كامل تبرز انتفاخ القشرة الخارجية بالجهة اليسرى للصورة مقابل رقة القشرة الطبيعية على اليمين.",
        xraySeeIq: "النظرة الكاملة لقوس الفك بالأشعة تقارن الكتلة الخدية المطبقة يساراً مع القشرة الرقيقة المستوية تماماً يميناً.",
        whyIq: "عدم وجود ألم أو احمرار بالجلد قد يخدع الفاحص لو لم يأخذ أشعة إطباق ويفحص الرحى المسببة.",
        xrayWhyIq: "عدم التناظر الواضح في أشعة الإطباق يحسم أن التورم ناتج عن رد فعل سمحاقي موضعي لسن واحد وليس مرضاً جهازياً معمماً.",
        tipIq: "تذكر: Garré's هو تفاعل سمحاقي فريد (periosteal reaction) وليس مرضاً مستقلاً بحد ذاته.",
        xrayTipIq: "بالأشعة الإطباقية: الانتفاخ Unilateral ملاصق للرحى المصابة بينما الجانب المقابل طبيعي تماماً.",
        tipEn: "Garré's is a unique periosteal reaction to a low-grade chronic infection rather than a distinct disease.",
        xrayTipEn: "Unilateral buccal periosteal layering contrasts sharply against the thin normal cortex on the healthy contralateral side.",
        drawCue: "compare-sides"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      if (st.xrayMode) {
        h2.drawFlowTrack(ctx, [toPx(0.28, 0.52), toPx(0.16, 0.56), toPx(0.115, 0.58)], t, "#2DD4BF", { width: 2.5, label: "طبقات Onion-Skin بالـ Occlusal" });
        h2.drawFixedGuide(ctx, toPx(0.10, 0.58), toPx(0.21, 0.58), "توسع السمحاق الطبقي", "#FBBF24", true);
        return;
      }
      const apex = toPx(0.42, 0.59);
      if (st.scenario.drawCue === "onion") {
        h2.drawFlowTrack(ctx, [apex, toPx(0.35, 0.58), toPx(0.255, 0.56)], t, "#2DD4BF", { width: 2.5, label: "تمدد طبقي تحت السمحاق" });
        h2.drawOrbitPath(ctx, apex.x - 28, apex.y, 48, 42, t, { color: "#FBBF24", showCursor: true });
      } else {
        h2.drawFixedGuide(ctx, toPx(0.255, 0.56), toPx(0.42, 0.59), "توسع أحادي الجانب", "#38BDF8", false);
        h2.drawShockRings(ctx, toPx(0.32, 0.58).x, toPx(0.32, 0.58).y, t, 26, "#2DD4BF");
      }
    }
  },

  "p8-t2": {
    topicId: "p8-t2",
    simId: "p8-garre-histo-table",
    imageUrl: IMG_GARRE,
    supportsXray: true,
    xrayImageUrl: XRAY_GARRE,
    imageAlt: "Garré osteomyelitis showing perpendicular trabeculae lined by active osteoblasts and physiological remodeling after tooth treatment",
    hudTitleAr: "الحواجز العمودية وإعادة التشكيل الفسيولوجي خلال 6-12 شهراً",
    xrayHudTitleAr: "متابعة أشعة الإطباق: علاج الرحى وتراجع الانتفاخ ذاتياً خلال 6-12 شهراً",
    hudBadgeEn: "Perpendicular Trabeculae · NO Bone Surgery · 6-12 Months",
    interactiveParam: {
      labelAr: "مراحل الشفاء بعد علاج أو قلع السن (أشهر):",
      minLabel: "الشهر 0 (قبل العلاج)",
      maxLabel: "الشهر 12 (عودة الشكل الطبيعي)",
      defaultVal: 65,
      formatReadout: (v) => {
        const months = Math.round((v / 100) * 12);
        if (months < 3) return { text: `شهر ${months}: إزالة مصدر العدوى + مضادات`, tone: "info" };
        if (months < 9) return { text: `شهر ${months}: إعادة تشكيل تدريجية للفك ✓`, tone: "ok" };
        return { text: `شهر ${months}: شفاء ممتاز وعودة الكفاف الطبيعي ✓`, tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.255, y: 0.56 },
      p1: { x: 0.38, y: 0.57 },
      handleLabel: "اسحب تراجع العظم للشكل الطبيعي →"
    },
    xrayDragGizmo: {
      kind: "line",
      p0: { x: 0.115, y: 0.57 },
      p1: { x: 0.22, y: 0.55 },
      handleLabel: "تراجع الطبقات بعد العلاج →"
    },
    targets: [
      {
        id: "t1",
        labelAr: "حواجز عمودية على القشرة 90°",
        titleEn: "Trabeculae Perpendicular to Cortex",
        descIq: "تحت المجهر تكون الحواجز العظمية الجديدة عمودية على سطح القشرة الأصلي ومبطنة بـ active osteoblasts.",
        syncKeywords: ["perpendicular", "active osteoblasts"],
        posPct: { x: 35, y: 50 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "مطب تقليد Fibrous Dysplasia",
        titleEn: "Pitfall: Mimics Fibrous Dysplasia",
        descIq: "لأن الالتهاب قليل جداً (لمفاويات وبلازما قليلة) يشبه نسيج غاري آفة Fibrous dysplasia لذا يلزم الربط الشعاعي.",
        syncKeywords: ["minimal", "fibrous dysplasia", "pitfall"],
        posPct: { x: 34, y: 69 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "علاج/قلع السن بدون قص العظم",
        titleEn: "Eliminate Source (Endo / Extract) · NO Bone Surgery",
        descIq: "لا نزيل العظم المتضخم جراحياً؛ نزيل مصدر العدوى بالعصب أو القلع مع مضادات حيوية.",
        syncKeywords: ["No surgical removal", "extracting", "endodontic"],
        posPct: { x: 49, y: 38 },
        color: "#FBBF24"
      },
      {
        id: "t4",
        labelAr: "إعادة التشكيل خلال 6-12 شهراً",
        titleEn: "Remodels Naturally Over 6-12 Months",
        descIq: "بعد زوال العدوى يعيد الفك السفلي تشكيل نفسه فسيولوجياً للوضع الطبيعي خلال 6 إلى 12 شهراً بمآل ممتاز.",
        syncKeywords: ["6 to 12 months", "excellent"],
        posPct: { x: 25.5, y: 56 },
        color: "#38BDF8"
      }
    ],
    xrayTargets: [
      {
        id: "t1",
        labelAr: "طبقات العظم المتوازية الموازية للقشرة",
        titleEn: "Laminated Reactive Bone Layers",
        descIq: "الطبقات الشعاعية الموازية هنا تمثل صفوفاً من العظم التفاعلي الجديد المبطن بباني العظم النشيط.",
        syncKeywords: ["perpendicular", "active osteoblasts"],
        posPct: { x: 17.5, y: 55 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "الربط الشعاعي لمنع خطأ Fibrous Dysplasia",
        titleEn: "Radiographic Correlation Rules Out Fibrous Dysplasia",
        descIq: "وجود هذه القشرة المطبقة المحيطة بسن متسوس بالأشعة ينفي Fibrous dysplasia الذي يأخذ مظهر ground-glass بلا طبقات سمحاقية.",
        syncKeywords: ["minimal", "fibrous dysplasia", "pitfall"],
        posPct: { x: 14, y: 64 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "علاج/قلع هذه الرحى فقط",
        titleEn: "Treat or Extract Offending Molar Only",
        descIq: "الهدف الوحيد بالتدخل هو هذه الرحى المتسوسة (سحب عصب أو قلع + مضاد حيوي) بدون قص العظم المتوسع.",
        syncKeywords: ["No surgical removal", "extracting", "endodontic"],
        posPct: { x: 28, y: 52 },
        color: "#FBBF24"
      },
      {
        id: "t4",
        labelAr: "التراجع التدريجي خلال 6-12 شهراً",
        titleEn: "Spontaneous Remodeling Over 6-12 Months",
        descIq: "تذوب هذه الطبقات الخدية الزائدة فسيولوجياً على الأشعة وتعود القشرة طبيعية خلال 6-12 شهراً بمآل ممتاز.",
        syncKeywords: ["6 to 12 months", "excellent"],
        posPct: { x: 11.5, y: 56 },
        color: "#38BDF8"
      }
    ],
    scenarios: [
      {
        id: "sc-perpendicular",
        labelAr: "1. الزاوية العمودية للحواجز ومطب التشخيص",
        xrayLabelAr: "1. أهمية أشعة الإطباق لتفريق غاري عن Fibrous Dysplasia",
        badgeEn: "90° Perpendicular Trabeculae · Minimal Inflammation",
        xrayBadgeEn: "Occlusal X-Ray · Rules Out Fibrous Dysplasia Pitfall",
        duration: 8,
        focus: { cx: 0.36, cy: 0.56, scale: 1.45 },
        xrayFocus: { cx: 0.21, cy: 0.55, scale: 1.35 },
        highlightTargetId: "t2",
        defaultParam: 30,
        seeIq: "الخطوط المرجعية تثبت تعامد الحواجز العظمية الجديدة بزاوية 90 درجة على القشرة الأصلية للسن المصاب.",
        xraySeeIq: "تقريب أشعة الإطباق يبين الطبقات السمحاقية المنفصلة بوضوح والمجاور تماماً للتسوس في الرحى الأولى.",
        whyIq: "قلة الالتهاب الشديدة مع النسيج الليفي بين الحواجز تجعل الفاحص يشتبه بـ Fibrous dysplasia لو نظر تحت المجهر وحده بدون أشعة.",
        xrayWhyIq: "الخزعة وحدها قد تغلط بين غاري و Fibrous dysplasia بينما أشعة الإطباق بطبقاتها الخدية والسن المسبب تحسم التشخيص فوراً.",
        tipIq: "مجهرياً: Perpendicular trabeculae + active osteoblasts + minimal inflammation (مطب: قد يشبه Fibrous dysplasia!).",
        xrayTipIq: "لماذا الأشعة أساسية؟ لأن الخزعة قد تشبه Fibrous dysplasia والـ Occlusal X-ray يكشف onion-skin + سن متسوس!",
        tipEn: "Histology: perpendicular trabeculae + active osteoblasts + mild chronic infiltrate (pitfall: mimics fibrous dysplasia).",
        xrayTipEn: "Histologic-radiographic correlation is crucial: occlusal onion-skin + offending tooth prevents misdiagnosing Fibrous Dysplasia.",
        drawCue: "angle90"
      },
      {
        id: "sc-remodel",
        labelAr: "2. التراجع الطبيعي للعظم خلال 6-12 شهراً",
        xrayLabelAr: "2. المتابعة بالأشعة: علاج الرحى وتلاشي التورم خلال 6-12 شهراً",
        badgeEn: "NO Bone Removal · 6-12 Months Remodeling",
        xrayBadgeEn: "X-Ray Follow-Up · Remodels in 6-12 Months",
        duration: 8,
        focus: { cx: 0.39, cy: 0.50, scale: 1.3 },
        xrayFocus: { cx: 0.22, cy: 0.54, scale: 1.32 },
        highlightTargetId: "t4",
        defaultParam: 85,
        seeIq: "بعد معالجة مصدر العدوى في الرحى تتراجع الطبقات المتوسعة من الخارج نحو الداخل بمرور الأشهر.",
        xraySeeIq: "السهم الأزرق يشير لاتجاه تلاشي وارتشاف الطبقات السمحاقية الخارجية وعودتها لمستوى القشرة الأصلية بعد علاج الرحى.",
        whyIq: "إزالة العظم جراحياً غير ضرورية لأن زوال المحفز البكتيري يسمح بإعادة الامتصاص والتشكيل الفسيولوجي الكامل.",
        xrayWhyIq: "متابعة أشعة الإطباق بعد 6-12 شهراً من سحب العصب أو القلع تثبت عودة محيط الفك طبيعياً بدون لمس العظم بمشرط.",
        tipIq: "قاعدة قاطعة: NO surgical removal of bone -> Endo/Extraction + Antibiotics -> Remodels in 6-12 months.",
        xrayTipIq: "قرار الأشعة: عالج أو اقلع الرحى المتسوسة + مضاد حيوي ولا تقص الطبقات العظمية فهي تتلاشى خلال 6-12 شهراً.",
        tipEn: "Treatment: Eliminate tooth infection + antibiotics; NO surgical removal of enlarged bone; remodels over 6-12 months.",
        xrayTipEn: "Endo or extraction of the carious molar resolves inflammation; onion-skin layers remodel completely on X-ray within 6-12 months.",
        drawCue: "remodel"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      if (st.xrayMode) {
        h2.drawFlowTrack(ctx, [toPx(0.115, 0.56), toPx(0.22, 0.54)], t, "#38BDF8", { width: 2.4, label: "تراجع خلال 6-12 شهراً" });
        h2.drawShockRings(ctx, toPx(0.28, 0.52).x, toPx(0.28, 0.52).y, t, 22, "#2DD4BF");
        return;
      }
      if (st.scenario.drawCue === "angle90") {
        const vx = toPx(0.37, 0.55);
        h2.drawFixedGuide(ctx, toPx(0.37, 0.42), toPx(0.37, 0.68), "سطح القشرة", "#38BDF8", false);
        h2.drawFixedGuide(ctx, vx, toPx(0.27, 0.55), "حواجز 90°", "#2DD4BF", false);
        h2.drawFixedAngleArc(ctx, vx, Math.PI * 0.5, Math.PI, 24, "90°", "#FBBF24");
      } else {
        h2.drawFlowTrack(ctx, [toPx(0.255, 0.56), toPx(0.34, 0.56), toPx(0.41, 0.58)], t, "#38BDF8", { width: 2.6, label: "إعادة تشكيل 6-12 شهراً" });
        h2.drawShockRings(ctx, toPx(0.49, 0.38).x, toPx(0.49, 0.38).y, t, 20, "#2DD4BF");
      }
    }
  },

  "p9-t1": {
    topicId: "p9-t1",
    simId: "p9-orn-3h",
    imageUrl: IMG_ORN,
    supportsXray: true,
    xrayImageUrl: XRAY_ORN,
    imageAlt: "Osteoradionecrosis of mandible with exposed necrotic bone and left histologic inset showing radiation-induced hypovascular hypocellular hypoxic bone",
    hudTitleAr: "النخر العظمي الإشعاعي (ORN) ومفهوم ثلاثية الـ 3H",
    xrayHudTitleAr: "أشعة النخر الإشعاعي (ORN): سنخ غير ملتئم وتآكل قشري مبقع",
    hudBadgeEn: "< 4% Prevalence · 3H Triad · 21d Before / 4-12m After",
    interactiveParam: {
      labelAr: "شدة الضمور التليفي الإشعاعي (Fibroatrophy):",
      minLabel: "تروية طبيعية",
      maxLabel: "نخر 3H كامل (<4%)",
      defaultVal: 82,
      formatReadout: (v) => {
        if (v < 40) return { text: "نسيج عظمي قبل الإشعاع (سليم)", tone: "ok" };
        return { text: "Hypovascular + Hypocellular + Hypoxic ⚠️", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.253, y: 0.68 },
      p1: { x: 0.52, y: 0.57 },
      handleLabel: "تتبع تضرر العظم الإشعاعي ↗"
    },
    xrayDragGizmo: {
      kind: "line",
      p0: { x: 0.38, y: 0.55 },
      p1: { x: 0.62, y: 0.72 },
      handleLabel: "تتبع النخر وتآكل القشرة ↘"
    },
    targets: [
      {
        id: "t1",
        labelAr: "ثلاثية الـ 3H (المربع الأيسر)",
        titleEn: "3H Concept: Hypovascular / Hypocellular / Hypoxic",
        descIq: "التليف الإشعاعي Fibroatrophy يجعل العظم قليل الأوعية وقليل الخلايا الحية وقليل الأوكسجين.",
        syncKeywords: ["fibroatrophy", "hypovascular", "hypocellular", "hypoxic"],
        posPct: { x: 25.3, y: 68 },
        color: "#FB7185"
      },
      {
        id: "t2",
        labelAr: "العظم الميت غير القابل للالتئام",
        titleEn: "Wound-Healing Defect (Not Primary Infection)",
        descIq: "الـ ORN بالأساس خلل في التئام الجروح بعظم ميت غير ملتئم والعدوى تجي ثانوياً لاحقاً.",
        syncKeywords: ["wound-healing", "secondary event", "non-healing"],
        posPct: { x: 52, y: 57 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "تلوث بكتيري ثانوي باللثة",
        titleEn: "Secondary Bacterial Contamination",
        descIq: "العدوى البكتيرية غالباً ما تكون حدثاً ثانوياً يعقد حالة العظم النخري المكشوف.",
        syncKeywords: ["secondary event", "complicates"],
        posPct: { x: 52, y: 49 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "فترة الخطر الجراحي الحرجة",
        titleEn: "High-Risk Window: 21 Days Before / 4-12 Months After",
        descIq: "العمليات الجراحية خلال 21 يوماً قبل الإشعاع أو 4 إلى 12 شهراً بعده ترفع خطر ORN بشدة (انتشاره أقل من 4%).",
        syncKeywords: ["21 days", "4–12 months", "4%"],
        posPct: { x: 48, y: 72 },
        color: "#2DD4BF"
      }
    ],
    xrayTargets: [
      {
        id: "t1",
        labelAr: "نخر مبقع مختلط (عظم 3H متلف)",
        titleEn: "Mottled Osteolytic & Sclerotic 3H Bone",
        descIq: "بقع سوداء وبيضاء مختلطة غير محددة تعكس العظم قليل الأوعية والخلايا والأوكسجين بعد الإشعاع.",
        syncKeywords: ["fibroatrophy", "hypovascular", "hypocellular", "hypoxic"],
        posPct: { x: 38, y: 55 },
        color: "#FB7185"
      },
      {
        id: "t2",
        labelAr: "حفرة السنخ غير الملتئمة بالعرف",
        titleEn: "Non-Healing Exposed Alveolar Defect",
        descIq: "حفرة قلع منخورة ومفتوحة الحواف في الحافة السنخية تفشل بالالتئام بسبب خلل التئام الجروح (Wound-healing defect).",
        syncKeywords: ["wound-healing", "non-healing"],
        posPct: { x: 51, y: 41 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "نفق انحلال عميق بتلوث ثانوي",
        titleEn: "Deep Osteolytic Tunnel (Secondary Sepsis)",
        descIq: "توسع السواد النخري بالعمق يشير لمضاعفة حالة الـ ORN بعدوى بكتيرية ثانوية لاحقة.",
        syncKeywords: ["secondary event", "complicates"],
        posPct: { x: 63, y: 71 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "تآكل القشرة السفلية وخطر الكسر",
        titleEn: "Inferior Cortical Erosion / Fracture Risk",
        descIq: "ضعف وتآكل القشرة السفلية للفك ينذر بكسر مرضي خصوصاً مع رض القلع ضمن نافذة 21 يوم قبل / 4-12 شهر بعد الإشعاع.",
        syncKeywords: ["21 days", "4–12 months", "4%"],
        posPct: { x: 52, y: 86 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-3h-inset",
        labelAr: "1. آلية الـ 3H داخل العظم المتضرر بالإشعاع",
        xrayLabelAr: "1. قراءة الأشعة: النخر المبقع لعظم 3H بعد الإشعاع",
        badgeEn: "Fibroatrophy -> 3H -> Dead Non-Healing Bone",
        xrayBadgeEn: "Panoramic Detail · Mottled Lytic/Sclerotic 3H Bone",
        duration: 8,
        focus: { cx: 0.36, cy: 0.62, scale: 1.45 },
        xrayFocus: { cx: 0.48, cy: 0.56, scale: 1.05 },
        highlightTargetId: "t1",
        defaultParam: 85,
        seeIq: "المربع التكبيري الأيسر يوضح تضاؤل الأوعية الدموية الحمراء وفراغ الفجوات العظمية وتوقف التغذية الأوكسجينية.",
        xraySeeIq: "نشوف بالأشعة فجوة قلع منخورة بالعُرف السنخي وتحتها نخر مبقع غير منتظم من بقع سوداء وبيضاء يمتد نحو القشرة السفلية.",
        whyIq: "الإشعاع يدمر الأوعية والخلايا المولدة فيتحول العظم إلى نسيج عاجز عن الشفاء حتى بعد أبسط رض أو قلع.",
        xrayWhyIq: "التبقع بالأشعة يعكس فشل التجدد العظمي نتيجة الضمور التليفي الإشعاعي وفقدان الأوعية والخلايا والأوكسجين (3H).",
        tipIq: "ثلاثية الـ 3H: Hypovascular + Hypocellular + Hypoxic؛ وانتشاره الحالي < 4%.",
        xrayTipIq: "وصف الأشعة: Mottled osteolytic/sclerotic bone + non-healing socket + inferior cortical thinning (تاريخ إشعاع).",
        tipEn: "ORN (< 4% prevalence): radiation-induced fibroatrophy -> hypovascular, hypocellular, hypoxic bone.",
        xrayTipEn: "Radiograph reveals irregular mottled lytic/sclerotic destruction beneath an unhealed alveolar defect in irradiated bone.",
        drawCue: "3h"
      },
      {
        id: "sc-wound-defect",
        labelAr: "2. خلل التئام الجروح والنافذة الجراحية الحرجة",
        xrayLabelAr: "2. تآكل القشرة السفلية وخطر القلع ضمن نافذة الإشعاع",
        badgeEn: "Wound-Healing Defect · 21d Before / 4-12m After",
        xrayBadgeEn: "X-Ray · Non-Healing Socket + Cortical Erosion",
        duration: 8,
        focus: { cx: 0.50, cy: 0.54, scale: 1.28 },
        xrayFocus: { cx: 0.56, cy: 0.62, scale: 1.12 },
        highlightTargetId: "t4",
        defaultParam: 90,
        seeIq: "اللثة تنحسر وتكشف عظم الفك الأصفر الميت على السطح السنخي نتيجة فشل إغلاق الجرح.",
        xraySeeIq: "نلاحظ أن الحفرة السنخية بقيت مفتوحة ومتآكلة وتحتها نفق أسود يصل لقشرة الفك السفلية المتضررة.",
        whyIq: "من الخطأ اعتبار ORN عدوى بكتيرية أولية؛ المشكلة هي موت العظم وعدم التئامه ثم تجي البكتيريا كحدث ثانوي يلوثه.",
        xrayWhyIq: "القلع أو الجراحة ضمن 21 يوماً قبل الإشعاع أو 4-12 شهراً بعده تترك سنخاً عاجزاً عن الالتئام ينهار تدريجياً حتى الحافة السفلية.",
        tipIq: "أرقام الامتحان: عمليات ضمن 21 days before أو 4-12 months after الإشعاع ترفع خطر الـ ORN بقوة.",
        xrayTipIq: "الأشعة تثبت: ORN خلل التئام مع نخر قشري وليس مجرد التهاب لبي والوقاية بتجنب القلع بـ 21 يوم قبل أو 4-12 شهر بعد.",
        tipEn: "ORN is a wound-healing defect NOT a primary infection. Risk rises within 21 days before or 4-12 months after radiation.",
        xrayTipEn: "Extraction during high-risk window (21d before / 4-12m after RT) precipitates progressive alveolar & inferior cortical osteolysis.",
        drawCue: "healing"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      if (st.xrayMode) {
        h2.drawOrbitPath(ctx, toPx(0.51, 0.55).x, toPx(0.51, 0.55).y, 82, 52, t, { color: "#FB7185", showCursor: true });
        h2.drawFixedGuide(ctx, toPx(0.36, 0.86), toPx(0.70, 0.86), "تآكل القشرة السفلية ونخر إشعاعي", "#FBBF24", true);
        return;
      }
      if (st.scenario.drawCue === "3h") {
        const inset = toPx(0.253, 0.68);
        h2.drawShockRings(ctx, inset.x, inset.y, t, 30, "#FB7185");
        h2.drawFlowTrack(ctx, [inset, toPx(0.46, 0.57)], t, "#FBBF24", { width: 2.5, label: "3H -> نخر العظم" });
      } else {
        const ridge = toPx(0.52, 0.57);
        h2.drawFixedGuide(ctx, toPx(0.42, 0.50), toPx(0.62, 0.50), "عظم ميت غير ملتئم", "#FBBF24", true);
        h2.drawShockRings(ctx, ridge.x, ridge.y, t, 28, "#FB7185");
      }
    }
  },

  "p9-t2": {
    topicId: "p9-t2",
    simId: "p9-mronj-flowchart",
    imageUrl: IMG_ORN,
    supportsXray: true,
    xrayImageUrl: XRAY_ORN,
    imageAlt: "MRONJ exposed necrotic mandibular bone over 8 weeks with right inset illustrating suppressed osteoclast remodeling cycle",
    hudTitleAr: "نخر الفك الدوائي (MRONJ) وتثبيط الأوستيوكلاست",
    xrayHudTitleAr: "أشعة MRONJ: سنخ غير ملتئم > 8 أسابيع وتصلب النخاع في مريض بلا إشعاع",
    hudBadgeEn: "> 8 Weeks Exposed Bone · No Jaw Radiation · Mandible > Maxilla",
    interactiveParam: {
      labelAr: "مدة بقاء العظم المكشوف (أسابيع):",
      minLabel: "أسبوع 2 (مراقبة)",
      maxLabel: "أسبوع 12 (> 8 أسابيع MRONJ)",
      defaultVal: 78,
      formatReadout: (v) => {
        const wks = Math.round(2 + (v / 100) * 10);
        if (wks <= 8) return { text: `الأسبوع ${wks} (تحت المراقبة حتى 8 أسابيع)`, tone: "info" };
        return { text: `الأسبوع ${wks} (> 8 أسابيع = تشخيص MRONJ) ⚠️`, tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.69, y: 0.75 },
      p1: { x: 0.54, y: 0.56 },
      handleLabel: "اسحب من تثبيط الخلايا للانكشاف ↖"
    },
    xrayDragGizmo: {
      kind: "line",
      p0: { x: 0.51, y: 0.41 },
      p1: { x: 0.65, y: 0.76 },
      handleLabel: "عمق النخر الدوائي بالأشعة ↘"
    },
    targets: [
      {
        id: "t1",
        labelAr: "تثبيط الأوستيوكلاست (المربع الأيمن)",
        titleEn: "Suppressed Osteoclast Remodeling",
        descIq: "البيسفوسفونات (zoledronic acid / alendronate) و denosumab و anti-angiogenics توقف دورة ترميم العظم.",
        syncKeywords: ["bisphosphonates", "denosumab", "osteoclast"],
        posPct: { x: 69, y: 75 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "عظم مكشوف > 8 أسابيع",
        titleEn: "Exposed Necrotic Bone > 8 Weeks",
        descIq: "الشرط التشخيصي: عظم فك نخري مكشوف لأكثر من 8 أسابيع مع أخذ الأدوية وبدون تاريخ إشعاع للفك.",
        syncKeywords: ["8 weeks", "without a history of jaw radiation"],
        posPct: { x: 54, y: 56 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "إصابة الفك السفلي أكثر من العلوي",
        titleEn: "Mandible > Maxilla (Dense & Tenuous Blood)",
        descIq: "الفك السفلي أكثر إصابة من العلوي بسبب كثافة عظمه الأعلى وضعف ترويته الدموية.",
        syncKeywords: ["mandible is more commonly", "denser bone", "tenuous blood supply"],
        posPct: { x: 48, y: 76 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "التشخيص التفريقي (Slide 45)",
        titleEn: "Differential Flowchart: ORN vs MRONJ",
        descIq: "عظم مكشوف > 8 أسابيع: تاريخ إشعاع = ORN؛ تاريخ مضادات ارتشاف بدون إشعاع = MRONJ (قد يوجد ألم أو لا يوجد).",
        syncKeywords: ["Pain may or may not", "spontaneously"],
        posPct: { x: 69, y: 48 },
        color: "#2DD4BF"
      }
    ],
    xrayTargets: [
      {
        id: "t1",
        labelAr: "تصلب النخاع بتثبيط الأوستيوكلاست",
        titleEn: "Sclerotic Remodeling-Blocked Trabeculae",
        descIq: "مناطق الكثافة العظمية المتصلبة غير المتجانسة ناتجة عن توقف إعادة التشكيل بـ bisphosphonates أو denosumab.",
        syncKeywords: ["bisphosphonates", "denosumab", "osteoclast"],
        posPct: { x: 39, y: 58 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "سنخ غير ملتئم > 8 أسابيع",
        titleEn: "Persistent Unhealed Socket > 8 Weeks",
        descIq: "تجويف القلع يظهر مفتوحاً وبلا ترميم عظمي لأكثر من 8 أسابيع بعد الإجراء الجراحي أو تلقائياً.",
        syncKeywords: ["8 weeks", "without a history of jaw radiation"],
        posPct: { x: 51, y: 41 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "نخر الفك السفلي (Mandible > Maxilla)",
        titleEn: "Mandibular Predominance (Dense + Tenuous Blood)",
        descIq: "تركز الآفة المتعمقة بالفك السفلي نتيجة كثافة عظمه العالية وضعف ترويته الدموية مقارنة بالفك العلوي.",
        syncKeywords: ["mandible is more commonly", "denser bone", "tenuous blood supply"],
        posPct: { x: 64, y: 72 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "الفاصل التشخيصي (تاريخ الإشعاع أم الأدوية)",
        titleEn: "Rule Out Radiation History -> MRONJ",
        descIq: "تشابه الصورة الشعاعية مع ORN يُحسم بالتاريخ المرضي: أدوية + عدم وجود إشعاع للفك = MRONJ.",
        syncKeywords: ["Pain may or may not", "spontaneously"],
        posPct: { x: 74, y: 88 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-osteoclast-stop",
        labelAr: "1. توقف دورة إعادة تشكيل العظم (Osteoclast Inhibition)",
        xrayLabelAr: "1. مظهر الأشعة في MRONJ: سنخ غير ملتئم + عظم متصلب ونخري",
        badgeEn: "Bisphosphonates / Denosumab -> Remodeling Block",
        xrayBadgeEn: "X-Ray · Unhealed Socket + Sclerotic/Lytic Bone",
        duration: 8,
        focus: { cx: 0.66, cy: 0.64, scale: 1.45 },
        xrayFocus: { cx: 0.50, cy: 0.56, scale: 1.05 },
        highlightTargetId: "t1",
        defaultParam: 80,
        seeIq: "المربع التكبيري الأيمن يبين كاسرات العظم Osteoclasts المثبطة التي توقف عملية تجديد العظم وإصلاح الرضوض الدقيقة.",
        xraySeeIq: "نشوف بالأشعة سنخاً غير ملتئم في الفك السفلي مع تصلب مبقع وتآكل نخري عميق مشابه لـ ORN لكنه في مريض لم يتلقَ إشعاعاً.",
        whyIq: "لما تتوقف كاسرات العظم عن إزالة العظم القديم يتراكم عظم متعب ولا يستطيع الفك الالتئام بعد القلع أو الجراحة أو حتى تلقائياً.",
        xrayWhyIq: "الأدوية المثبطة للارتشاف تمنع امتصاص العظم المتضرر وتبديله فينغلق التجدد ويبقى السنخ مفتوحاً مع انحلال متدرج بالعظم.",
        tipIq: "الأدوية: Bisphosphonates (zoledronic acid و alendronate) + RANKL inhibitor (denosumab) + anti-angiogenic cancer drugs.",
        xrayTipIq: "أشعة MRONJ تشبه ORN (سنخ مفتوح + نخر + تصلب) والفاصل الأساسي هو عدم وجود تاريخ إشعاع للفك!",
        tipEn: "MRONJ agents: bisphosphonates (zoledronic acid or alendronate) & RANKL inhibitors (denosumab) & anti-angiogenic drugs.",
        xrayTipEn: "Radiographically shows persistent extraction socket + mixed sclerotic/osteolytic bone; absence of radiation history confirms MRONJ.",
        drawCue: "cycle-stop"
      },
      {
        id: "sc-8weeks-rule",
        labelAr: "2. قاعدة الـ 8 أسابيع وشجرة القرار النهائية",
        xrayLabelAr: "2. حسم شجرة القرار النهائية بالأشعة والتاريخ المرضي",
        badgeEn: "> 8 Weeks + No Radiation = MRONJ",
        xrayBadgeEn: "Mandible > Maxilla · > 8 Weeks + Meds + No Radiation",
        duration: 8,
        focus: { cx: 0.54, cy: 0.58, scale: 1.25 },
        xrayFocus: { cx: 0.56, cy: 0.62, scale: 1.1 },
        highlightTargetId: "t2",
        defaultParam: 90,
        seeIq: "الفك السفلي يظهر منطقة العظم المكشوف الصفراء المتقدمة التي استمرت أكثر من ثمانية أسابيع.",
        xraySeeIq: "السنخ المفتوح على الحافة العلوية والانحلال الواصل لقشرة الفك السفلي يلخصان شروط التشخيص بعد مرور 8 أسابيع.",
        whyIq: "استبعاد العلاج الإشعاعي للفك هو الخط الفاصل بين MRONJ و ORN؛ كما أن الألم قد يكون موجوداً أو غائباً تماماً.",
        xrayWhyIq: "إذا ظهرت هذه الصورة في الفك السفلي عند مريض ياخذ مضادات ارتشاف لأكثر من 8 أسابيع بدون إشعاع: التشخيص MRONJ حتى بدون ألم.",
        tipIq: "الشرط الكامل: عظم مكشوف > 8 weeks + مضادات ارتشاف/أوعية + NO jaw radiation history؛ والـ Mandible > Maxilla.",
        xrayTipIq: "شجرة القرار النهائية: عظم مكشوف > 8 أسابيع + أشعة نخر: إشعاع = ORN | أدوية بلا إشعاع = MRONJ.",
        tipEn: "Exposed necrotic bone > 8 weeks + antiresorptives/antiangiogenics + NO radiation history; Mandible > Maxilla.",
        xrayTipEn: "Diagnostic triad: > 8 weeks exposed bone + antiresorptive/antiangiogenic drugs + NO jaw radiation (Mandible > Maxilla).",
        drawCue: "rule8"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      if (st.xrayMode) {
        h2.drawShockRings(ctx, toPx(0.51, 0.41).x, toPx(0.51, 0.41).y, t, 28, "#FB7185");
        h2.drawFixedGuide(ctx, toPx(0.39, 0.41), toPx(0.63, 0.41), "سنخ غير ملتئم > 8 أسابيع", "#38BDF8", true);
        return;
      }
      if (st.scenario.drawCue === "cycle-stop") {
        const box = toPx(0.69, 0.75);
        h2.drawOrbitPath(ctx, box.x, box.y, 34, 34, t, { color: "#FBBF24", showCursor: true });
        h2.drawFlowTrack(ctx, [box, toPx(0.56, 0.56)], t, "#FB7185", { width: 2.5, label: "تثبيط الترميم" });
      } else {
        const expPt = toPx(0.54, 0.56);
        h2.drawShockRings(ctx, expPt.x, expPt.y, t, 30, "#FB7185");
        h2.drawFixedGuide(ctx, toPx(0.42, 0.78), toPx(0.60, 0.78), "Mandible > Maxilla", "#38BDF8", true);
      }
    }
  }
};
