export const resources = {
  en: {
    translation: {
      wordmark: { lead: "A", rest: "UDIO CONVERTER" },
      lang: { label: "Language switch" },
      status: {
        chooseFile: "CHOOSE A FILE",
        chooseFormat: "NOW CHOOSE THE DESIRED FORMAT",
      },
      dropzone: {
        drag: "Drag & drop your audio file here, or click to browse.",
        release: "Release to load audio file",
        tap: "Tap to select a file",
        hint: "Supported: aac, mp3, ogg, wav • Max file size: 10 MB",
        hintShort: "aac, mp3, ogg, wav • Max 10 MB",
      },
      file: {
        change: "Change",
        remove: "Remove selected file",
        locked: "Locked during conversion",
        maxSize: "Max file size: 10 MB",
        meta: "{{size}} • {{format}} audio",
      },
      format: { legend: "Target audio format", current: "Current file format" },
      button: { convert: "Convert", converting: "Converting…" },
      success: { message: "Conversion complete — your download has started." },
      error: {
        title: "ERROR",
        unsupported: "The file you chose is not supported.",
        notReal: "It seemed the file is not real audio file",
        tooLarge: "The file size is larger than the allowed size.",
        conversionFailed: "Conversion failed. Please try again.",
        serverProblem:
          "There is a problem connecting to the server. Please try again later.",
        supported: "Supported formats: aac, mp3, ogg, wav (max 10 MB).",
        close: "Close",
      },
      footer: { github: "Github page of the owner of this project" },
    },
  },
  ar: {
    translation: {
      wordmark: { lead: "محوّل", rest: "الصوت" },
      lang: { label: "تبديل اللغة" },
      status: {
        chooseFile: "اختر ملفًا",
        chooseFormat: "الآن اختر الصيغة المطلوبة",
      },
      dropzone: {
        drag: "اسحب ملف الصوت وأفلته هنا، أو انقر للتصفح",
        release: "أفلت الملف لتحميله",
        tap: "اضغط لاختيار ملف",
        hint: "الصيغ المدعومة: aac, mp3, ogg, wav • الحد الأقصى: 10 MB",
        hintShort: "aac, mp3, ogg, wav • الحد الأقصى: 10 MB",
      },
      file: {
        change: "تغيير",
        remove: "إزالة الملف المحدد",
        locked: "مقفل أثناء التحويل",
        maxSize: "الحد الأقصى لحجم الملف: 10 MB",
        meta: "{{size}} • صوت {{format}}",
      },
      format: { legend: "صيغة الصوت المطلوبة", current: "صيغة الملف الحالية" },
      button: { convert: "تحويل", converting: "جارٍ التحويل…" },
      success: { message: "اكتمل التحويل — بدأ التنزيل" },
      error: {
        title: "خطأ",
        unsupported: "الملف الذي اخترته غير مدعوم.",
        notReal: "يبدو أن الملف ليس ملفًا صوتيًا حقيقيًا",
        tooLarge: "حجم الملف أكبر من الحجم المسموح.",
        conversionFailed: "فشل التحويل. حاول مرة أخرى.",
        serverProblem: "هناك مشكلة في الاتصال بالخادم. يرجى المحاولة لاحقًا.",
        supported: "الصيغ المدعومة: aac, mp3, ogg, wav (بحد أقصى 10 MB).",
        close: "إغلاق",
      },
      footer: { github: "صفحة Github لمالك هذا المشروع" },
    },
  },
} as const;
