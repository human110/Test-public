const languages = {
  en: {
    brand: "FEEDING ROUTINE", brandSub: "KUWAIT ZOO ANIMALS", eyebrow: "ANIMAL CARE · WEEKLY PLANNER",
    pageTitle: "Feeding routine", subtitle: "Keep each day's food and portions organized in one place.",
    weeklySummary: "Weekly summary", animalEntries: "Weekly animal entries", foodItems: "Food items", weeklyRoutine: "Weekly routine", daysUnit: "days", language: "Language",
    darkMode: "Switch to dark mode", lightMode: "Switch to light mode",
    installApp: "Install app", iosInstallInstructions: "On your iPhone or iPad, tap Share in Safari, then choose Add to Home Screen.",
    browserInstallInstructions: "If no install prompt appears, open your browser menu (⋮) and choose Install app or Add to Home screen.",
    chooseInstallPlatform: "Choose your device to see the install options.", androidOption: "Android", iphoneOption: "iPhone",
    plannerTitle: "Weekly feeding plan", plannerHint: "Choose a feeding time and day to see animals and food portions", morning: "Morning", afternoon: "Afternoon", feedingTime: "Feeding time", addAnimal: "Add animal",
    daysOfWeek: "Days of the week", animals: "animals", animal: "animal", dailyLimit: "Daily limit", dailyLimitSummary: "Each animal has its own daily limit.", grams: "g",
    storageLabel: "Shared database:", syncLoading: "Connecting to shared feeding plan…", syncReady: "Live shared plan. Changes sync across devices.",
    syncOffline: "The shared database is unavailable. Showing this device's saved plan.", syncOfflineEmpty: "The shared database is unavailable and no plan is saved here. Connect online to load it.",
    syncDemo: "Firebase is not configured. Add your project settings to enable shared data and admin access.",
    syncError: "Could not connect to the shared database. Check the Firebase setup and try again.",
    syncPermissionError: "Firebase denied database access. Publish the current database rules and verify this project's sub-admin login.",
    vetNote: "Consult the responsible veterinarian before changing animal portions.",
    animalNameLabel: "Animal name", animalPlaceholder: "e.g. Lemur", dailyLimitLabel: "Daily food limit (grams)",
    limitPlaceholder: "e.g. 700", limitHint: "The total daily limit set for this animal.", addItem: "Add item",
    cancel: "Cancel", save: "Save", close: "Close", adminLogin: "Admin login",
    loginHint: "Sign in with the main admin or your project sub-admin account.", email: "Email", password: "Password",
    rememberLogin: "Keep me signed in on this device",
    showPassword: "Show password", hidePassword: "Hide password",
    signIn: "Sign in", signOut: "Sign out", edit: "Edit", delete: "Delete", noRoutine: "No routine has been added for this day yet.",
    addFood: "Add food item", foodName: "Food name", quantity: "Quantity", unit: "Unit", removeItem: "Remove item",
    pieces: "pcs", routineFor: "feeding routine", morningRoutine: "morning feeding routine", afternoonRoutine: "afternoon feeding routine", limitLabel: "Limit", emptyFood: "No food items have been added yet.",
    addTitle: "Add animal", editTitle: "Edit routine", createFor: "Create a feeding plan for", editFor: "Feeding plan for",
    deleteConfirm: "Delete the feeding routine for", saveError: "Could not save changes to the shared database.",
    invalidAnimal: "Enter an animal name and a valid daily limit.", invalidFood: "Enter a valid name and quantity for each food item.",
    saved: "Routine updated.", added: "Animal added.", deleted: "Routine deleted.", loginError: "Admin sign-in failed. Check the email and password.",
    notifications: "Notifications", noNotifications: "No recent changes.", notificationAdded: "Added", notificationUpdated: "Updated", notificationDeleted: "Deleted",
    weekdayRoutinesCopied: "existing animal routines copied into missing weekdays.",
    weekdayRoutinesMissingSource: "Some listed animals were not found in Thursday-Sunday, so they were not copied.",
    unauthorized: "This account does not have admin access.", firebaseError: "Firebase could not be initialized. Check the app configuration.",
    translationError: "Some names could not be translated. The free translation service may be unavailable or rate-limited.",
    savedTranslationWarning: "Saved, but some names could not be translated.",
    dayNames: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    dayShort: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    animalNames: {
      "red panda": "Red Panda", capuchin: "Capuchin", meerkat: "Meerkat", macaw: "Macaw",
      tortoise: "Tortoise", lemur: "Lemur", chimpanzee: "Chimpanzee", squirrel: "Squirrel",
      baboon: "Baboon", "baboon(small)": "Baboon (small)", "baboon (small)": "Baboon (small)", vervet: "Vervet"
    },
    foodNames: { "আপেল": "Apple", "নাশপাতি": "Pear", "বাঁশপাতা": "Bamboo leaves", "কলা": "Banana", "সেদ্ধ ডিম": "Boiled egg", "মিষ্টি আলু": "Sweet potato", "গাজর": "Carrot", "কুমড়ার বিচি": "Pumpkin seeds", "পেঁপে": "Papaya", "কাঠবাদাম": "Almonds", "শাকপাতা": "Leafy greens", "লেটুস পাতা": "Lettuce", "ক্যাকটাস": "Cactus", "ডিম": "Egg", "বিটরুট": "Beetroot", "পাতা": "Leaves", "আলু": "Potato", "শসা": "Cucumber", "আম": "Mango", mango: "Mango", mangoes: "Mangoes" }
  },
  bn: {
    brand: "FEEDING ROUTINE", brandSub: "KUWAIT ZOO ANIMALS", eyebrow: "প্রাণীর যত্ন · সাপ্তাহিক পরিকল্পনা",
    pageTitle: "খাবারের রুটিন", subtitle: "প্রতিদিনের খাবার ও পরিমাণ এক জায়গায় গুছিয়ে রাখুন।",
    weeklySummary: "সাপ্তাহিক সারাংশ", animalEntries: "সাপ্তাহিক প্রাণী এন্ট্রি", foodItems: "খাবারের আইটেম", weeklyRoutine: "সাপ্তাহিক রুটিন", daysUnit: "দিন", language: "ভাষা",
    darkMode: "ডার্ক মোড চালু করুন", lightMode: "লাইট মোড চালু করুন",
    installApp: "অ্যাপ ইনস্টল করুন", iosInstallInstructions: "iPhone বা iPad-এ Safari-এর Share বোতাম চাপুন, তারপর Add to Home Screen নির্বাচন করুন।",
    browserInstallInstructions: "ইনস্টল প্রম্পট না এলে, ব্রাউজারের মেনু (⋮) থেকে Install app বা Add to Home screen নির্বাচন করুন।",
    chooseInstallPlatform: "ইনস্টল অপশন দেখতে আপনার ডিভাইস নির্বাচন করুন।", androidOption: "Android", iphoneOption: "iPhone",
    plannerTitle: "সাপ্তাহিক খাবারের তালিকা", plannerHint: "খাবারের সময় ও দিন নির্বাচন করে প্রাণী ও খাবারের পরিমাণ দেখুন", morning: "সকাল", afternoon: "বিকাল", feedingTime: "খাবারের সময়", addAnimal: "প্রাণী যোগ করুন",
    daysOfWeek: "সপ্তাহের দিন", animals: "টি প্রাণী", animal: "টি প্রাণী", dailyLimit: "দৈনিক সীমা", dailyLimitSummary: "প্রতিটি প্রাণীর জন্য আলাদা দৈনিক সীমা নির্ধারিত।", grams: "গ্রাম",
    storageLabel: "শেয়ার করা ডেটাবেস:", syncLoading: "শেয়ার করা খাবারের তালিকার সাথে সংযোগ হচ্ছে…", syncReady: "লাইভ শেয়ার করা তালিকা। পরিবর্তন সব ডিভাইসে সিঙ্ক হবে।",
    syncOffline: "শেয়ার করা ডেটাবেসে সংযোগ নেই। এই ডিভাইসে সেভ থাকা তালিকা দেখানো হচ্ছে।", syncOfflineEmpty: "শেয়ার করা ডেটাবেসে সংযোগ নেই এবং এই ডিভাইসে তালিকা সেভ করা নেই। লোড করতে ইন্টারনেটে যুক্ত হন।",
    syncDemo: "Firebase সেটআপ করা নেই। শেয়ার করা ডেটা ও অ্যাডমিন অ্যাক্সেস চালু করতে প্রজেক্ট সেটিংস যোগ করুন।",
    syncError: "শেয়ার করা ডেটাবেসে সংযোগ করা যায়নি। Firebase সেটআপ পরীক্ষা করে আবার চেষ্টা করুন।",
    syncPermissionError: "Firebase ডেটাবেস অ্যাক্সেস অনুমোদন করেনি। বর্তমান database rules publish করে এই প্রজেক্টের সাব-অ্যাডমিন লগইন যাচাই করুন।",
    vetNote: "প্রাণীর খাবারের পরিমাণ পরিবর্তনের আগে দায়িত্বপ্রাপ্ত ভেটেরিনারিয়ানের পরামর্শ নিন।",
    animalNameLabel: "প্রাণীর নাম", animalPlaceholder: "যেমন: Lemur", dailyLimitLabel: "দৈনিক খাবারের সীমা (গ্রাম)",
    limitPlaceholder: "যেমন: 700", limitHint: "এটি প্রাণীটির জন্য নির্ধারিত দৈনিক মোট সীমা।", addItem: "আইটেম যোগ করুন",
    cancel: "বাতিল", save: "সেভ করুন", close: "বন্ধ করুন", adminLogin: "অ্যাডমিন লগইন",
    loginHint: "মূল অ্যাডমিন বা আপনার প্রজেক্টের সাব-অ্যাডমিন অ্যাকাউন্ট দিয়ে লগইন করুন।", email: "ইমেইল", password: "পাসওয়ার্ড",
    rememberLogin: "এই ডিভাইসে লগইন রাখা",
    showPassword: "পাসওয়ার্ড দেখান", hidePassword: "পাসওয়ার্ড লুকান",
    signIn: "লগইন", signOut: "লগআউট", edit: "সম্পাদনা", delete: "মুছুন", noRoutine: "এই দিনের জন্য এখনো কোনো রুটিন নেই।",
    addFood: "খাবারের আইটেম যোগ করুন", foodName: "খাবারের নাম", quantity: "পরিমাণ", unit: "একক", removeItem: "আইটেম মুছুন",
    pieces: "টি", routineFor: "দিনের খাবারের রুটিন", morningRoutine: "সকালের খাবারের রুটিন", afternoonRoutine: "বিকালের খাবারের রুটিন", limitLabel: "সীমা", emptyFood: "এখনো কোনো খাবারের আইটেম যোগ করা হয়নি।",
    addTitle: "প্রাণী যোগ করুন", editTitle: "রুটিন সম্পাদনা", createFor: "এই দিনের খাবারের রুটিন তৈরি করুন:", editFor: "এই দিনের খাবারের তালিকা:",
    deleteConfirm: "এর খাবারের রুটিন মুছে ফেলবেন:", saveError: "শেয়ার করা ডেটাবেসে পরিবর্তন সেভ করা যায়নি।",
    invalidAnimal: "প্রাণীর নাম ও সঠিক দৈনিক সীমা দিন।", invalidFood: "প্রতিটি খাবারের সঠিক নাম ও পরিমাণ দিন.",
    saved: "রুটিন আপডেট করা হয়েছে।", added: "নতুন প্রাণী যোগ করা হয়েছে।", deleted: "রুটিন মুছে ফেলা হয়েছে।",
    notifications: "নোটিফিকেশন", noNotifications: "সাম্প্রতিক কোনো পরিবর্তন নেই।", notificationAdded: "যোগ করা হয়েছে", notificationUpdated: "আপডেট করা হয়েছে", notificationDeleted: "মুছে ফেলা হয়েছে",
    weekdayRoutinesCopied: "টি প্রাণীর আগের রুটিন বাকি কর্মদিবসে যোগ হয়েছে।",
    weekdayRoutinesMissingSource: "কিছু প্রাণীর Thursday-Sunday রুটিন পাওয়া যায়নি, তাই সেগুলো কপি হয়নি।",
    loginError: "অ্যাডমিন লগইন হয়নি। ইমেইল ও পাসওয়ার্ড পরীক্ষা করুন।", unauthorized: "এই অ্যাকাউন্টের অ্যাডমিন অ্যাক্সেস নেই।",
    firebaseError: "Firebase চালু করা যায়নি। অ্যাপের কনফিগারেশন পরীক্ষা করুন।",
    translationError: "কিছু নাম অনুবাদ করা যায়নি। বিনামূল্যের অনুবাদ সেবা বন্ধ থাকতে পারে বা সীমা পূর্ণ হতে পারে।",
    savedTranslationWarning: "সংরক্ষণ হয়েছে, তবে কিছু নাম অনুবাদ করা যায়নি।",
    dayNames: ["সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার", "রবিবার"],
    dayShort: ["সোম", "মঙ্গল", "বুধ", "বৃহস্পতি", "শুক্র", "শনি", "রবি"],
    animalNames: {
      "red panda": "লাল পান্ডা", capuchin: "কাপুচিন বানর", meerkat: "মিরক্যাট", macaw: "ম্যাকাও",
      tortoise: "কচ্ছপ", lemur: "লেমুর", chimpanzee: "শিম্পাঞ্জি", "chimpanzee (peter)": "শিম্পাঞ্জি (পিটার)",
      "chimpanzee (male)": "শিম্পাঞ্জি (পুরুষ)", "chimpanzee (female)": "শিম্পাঞ্জি (স্ত্রী)",
      squirrel: "কাঠবিড়ালি", mona: "মোনা",
      baboon: "বেবুন", "baboon(small)": "ছোট বেবুন", "baboon (small)": "ছোট বেবুন", vervet: "ভার্ভেট বানর"
    },
    foodNames: {
      "আপেল": "আপেল", "নাশপাতি": "নাশপাতি", "বাঁশপাতা": "বাঁশপাতা", "কলা": "কলা", "সেদ্ধ ডিম": "সেদ্ধ ডিম", "মিষ্টি আলু": "মিষ্টি আলু", "গাজর": "গাজর", "কুমড়ার বিচি": "কুমড়ার বিচি", "পেঁপে": "পেঁপে", "কাঠবাদাম": "কাঠবাদাম", "শাকপাতা": "শাকপাতা", "লেটুস পাতা": "লেটুস পাতা", "ক্যাকটাস": "ক্যাকটাস", "ডিম": "ডিম", "বিটরুট": "বিটরুট", "পাতা": "পাতা", "আলু": "আলু", "শসা": "শসা",
      apple: "আপেল", pear: "নাশপাতি", "bamboo leaves": "বাঁশপাতা", banana: "কলা", "boiled egg": "সেদ্ধ ডিম",
      "sweet potato": "মিষ্টি আলু", carrot: "গাজর", carrots: "গাজর", "pumpkin seeds": "কুমড়ার বিচি",
      papaya: "পেঁপে", almonds: "কাঠবাদাম", "leafy greens": "শাকপাতা", lettuce: "লেটুস পাতা",
      cactus: "ক্যাকটাস", egg: "ডিম", eggs: "ডিম", beetroot: "বিটরুট", beetroots: "বিটরুট",
      leaf: "পাতা", leaves: "পাতা", potato: "আলু", cucumber: "শসা", kosa: "কোসা",
      "আম": "আম", mango: "আম", mangoes: "আম"
    }
  },
  ar: {
    brand: "FEEDING ROUTINE", brandSub: "KUWAIT ZOO ANIMALS", eyebrow: "رعاية الحيوانات · مخطط أسبوعي",
    pageTitle: "روتين الإطعام", subtitle: "نظّم طعام كل يوم وكمياته في مكان واحد.",
    weeklySummary: "ملخص الأسبوع", animalEntries: "سجلات الحيوانات الأسبوعية", foodItems: "أصناف الطعام", weeklyRoutine: "الروتين الأسبوعي", daysUnit: "أيام", language: "اللغة",
    darkMode: "تفعيل الوضع الداكن", lightMode: "تفعيل الوضع الفاتح",
    installApp: "تثبيت التطبيق", iosInstallInstructions: "على iPhone أو iPad، اضغط على «مشاركة» في Safari ثم اختر «إضافة إلى الشاشة الرئيسية».",
    browserInstallInstructions: "إذا لم يظهر طلب التثبيت، افتح قائمة المتصفح (⋮) واختر تثبيت التطبيق أو الإضافة إلى الشاشة الرئيسية.",
    chooseInstallPlatform: "اختر جهازك لعرض خيارات التثبيت.", androidOption: "Android", iphoneOption: "iPhone",
    plannerTitle: "خطة الإطعام الأسبوعية", plannerHint: "اختر وقت الإطعام واليوم لعرض الحيوانات وكميات الطعام", morning: "الصباح", afternoon: "بعد الظهر", feedingTime: "وقت الإطعام", addAnimal: "إضافة حيوان",
    daysOfWeek: "أيام الأسبوع", animals: "حيوانات", animal: "حيوان", dailyLimit: "الحد اليومي", dailyLimitSummary: "لكل حيوان حد يومي خاص به.", grams: "غ",
    storageLabel: "قاعدة البيانات المشتركة:", syncLoading: "جارٍ الاتصال بخطة الإطعام المشتركة…", syncReady: "الخطة المشتركة مباشرة. تتم مزامنة التغييرات بين الأجهزة.",
    syncOffline: "قاعدة البيانات المشتركة غير متاحة. يتم عرض الخطة المحفوظة على هذا الجهاز.", syncOfflineEmpty: "قاعدة البيانات المشتركة غير متاحة ولا توجد خطة محفوظة على هذا الجهاز. اتصل بالإنترنت لتحميلها.",
    syncDemo: "لم يتم إعداد Firebase. أضف إعدادات المشروع لتفعيل البيانات المشتركة ووصول المسؤول.",
    syncError: "تعذر الاتصال بقاعدة البيانات المشتركة. تحقق من إعداد Firebase وحاول مرة أخرى.",
    syncPermissionError: "رفض Firebase الوصول إلى قاعدة البيانات. انشر القواعد الحالية وتحقق من حساب المسؤول الفرعي لهذا المشروع.",
    vetNote: "استشر الطبيب البيطري المسؤول قبل تغيير حصص الطعام للحيوانات.",
    animalNameLabel: "اسم الحيوان", animalPlaceholder: "مثال: ليمور", dailyLimitLabel: "الحد اليومي للطعام (غرام)",
    limitPlaceholder: "مثال: 700", limitHint: "إجمالي الحد اليومي المحدد لهذا الحيوان.", addItem: "إضافة صنف",
    cancel: "إلغاء", save: "حفظ", close: "إغلاق", adminLogin: "دخول المسؤول",
    loginHint: "سجّل الدخول بحساب المسؤول الرئيسي أو حساب المسؤول الفرعي لمشروعك.", email: "البريد الإلكتروني", password: "كلمة المرور",
    rememberLogin: "إبقائي مسجّل الدخول على هذا الجهاز",
    showPassword: "إظهار كلمة المرور", hidePassword: "إخفاء كلمة المرور",
    signIn: "تسجيل الدخول", signOut: "تسجيل الخروج", edit: "تعديل", delete: "حذف", noRoutine: "لم تتم إضافة خطة لهذا اليوم بعد.",
    addFood: "إضافة صنف طعام", foodName: "اسم الطعام", quantity: "الكمية", unit: "الوحدة", removeItem: "حذف الصنف",
    pieces: "قطعة", routineFor: "خطة إطعام", morningRoutine: "روتين الإطعام الصباحي", afternoonRoutine: "روتين الإطعام بعد الظهر", limitLabel: "الحد", emptyFood: "لم تتم إضافة أصناف طعام بعد.",
    addTitle: "إضافة حيوان", editTitle: "تعديل الخطة", createFor: "إنشاء خطة إطعام لهذا اليوم:", editFor: "خطة الإطعام لهذا اليوم:",
    deleteConfirm: "هل تريد حذف خطة الإطعام لـ", saveError: "تعذر حفظ التغييرات في قاعدة البيانات المشتركة.",
    invalidAnimal: "أدخل اسم الحيوان والحد اليومي الصحيح.", invalidFood: "أدخل اسماً وكمية صحيحين لكل صنف طعام.",
    saved: "تم تحديث الخطة.", added: "تمت إضافة الحيوان.", deleted: "تم حذف الخطة.", loginError: "فشل دخول المسؤول. تحقق من البريد وكلمة المرور.",
    notifications: "الإشعارات", noNotifications: "لا توجد تغييرات حديثة.", notificationAdded: "تمت الإضافة", notificationUpdated: "تم التحديث", notificationDeleted: "تم الحذف",
    weekdayRoutinesCopied: "روتين حيوانات موجود نُسخ إلى أيام الأسبوع الناقصة.",
    weekdayRoutinesMissingSource: "تعذر العثور على روتين بعض الحيوانات من الخميس إلى الأحد، لذلك لم تُنسخ.",
    unauthorized: "هذا الحساب غير مخوّل كمسؤول.", firebaseError: "تعذّر تشغيل Firebase. تحقق من إعدادات التطبيق.",
    translationError: "تعذّرت ترجمة بعض الأسماء. قد تكون خدمة الترجمة المجانية غير متاحة أو تجاوزت حد الاستخدام.",
    savedTranslationWarning: "تم الحفظ، لكن تعذّرت ترجمة بعض الأسماء.",
    dayNames: ["الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد"],
    dayShort: ["اثن", "ثلا", "أرب", "خمي", "جمع", "سبت", "أحد"],
    animalNames: {
      "red panda": "الباندا الحمراء", capuchin: "قرد الكبوشي", meerkat: "ميركات", macaw: "ببغاء المكاو",
      tortoise: "سلحفاة", lemur: "ليمور", chimpanzee: "شمبانزي", squirrel: "سنجاب",
      baboon: "رباح", "baboon(small)": "رباح صغير", "baboon (small)": "رباح صغير", vervet: "قرد الفرفت"
    },
    foodNames: {
      "আপেল": "تفاح", "নাশপাতি": "كمثرى", "বাঁশপাতা": "أوراق الخيزران", "কলা": "موز", "সেদ্ধ ডিম": "بيض مسلوق", "মিষ্টি আলু": "بطاطا حلوة", "গাজর": "جزر", "কুমড়ার বিচি": "بذور اليقطين", "পেঁপে": "بابايا", "কাঠবাদাম": "لوز", "শাকপাতা": "خضروات ورقية", "লেটুস পাতা": "خس", "ক্যাকটাস": "صبار", "ডিম": "بيض", "বিটরুট": "شمندر", "পাতা": "أوراق", "আলু": "بطاطس", "শসা": "خيار",
      apple: "تفاح", pear: "كمثرى", "bamboo leaves": "أوراق الخيزران", banana: "موز", "boiled egg": "بيض مسلوق",
      "sweet potato": "بطاطا حلوة", carrot: "جزر", carrots: "جزر", "pumpkin seeds": "بذور اليقطين",
      papaya: "بابايا", almonds: "لوز", "leafy greens": "خضروات ورقية", lettuce: "خس", cactus: "صبار",
      egg: "بيض", eggs: "بيض", beetroot: "شمندر", beetroots: "شمندر", leaf: "ورقة", leaves: "أوراق",
      potato: "بطاطس", cucumber: "خيار", kosa: "كوسا", "আম": "مانجو", mango: "مانجو", mangoes: "مانجو"
    }
  },
  hi: {
    brand: "FEEDING ROUTINE", brandSub: "KUWAIT ZOO ANIMALS", eyebrow: "पशु देखभाल · साप्ताहिक योजनाकार",
    pageTitle: "भोजन दिनचर्या", subtitle: "हर दिन का भोजन और मात्रा एक ही जगह व्यवस्थित रखें।",
    weeklySummary: "साप्ताहिक सारांश", animalEntries: "साप्ताहिक पशु प्रविष्टियाँ", foodItems: "खाद्य सामग्री", weeklyRoutine: "साप्ताहिक दिनचर्या", daysUnit: "दिन", language: "भाषा",
    darkMode: "डार्क मोड चालू करें", lightMode: "लाइट मोड चालू करें",
    installApp: "ऐप इंस्टॉल करें", iosInstallInstructions: "iPhone या iPad पर Safari में Share पर टैप करें, फिर Add to Home Screen चुनें।",
    browserInstallInstructions: "इंस्टॉल प्रॉम्प्ट न दिखे, तो ब्राउज़र मेनू (⋮) खोलें और Install app या Add to Home screen चुनें।",
    chooseInstallPlatform: "इंस्टॉल विकल्प देखने के लिए अपना डिवाइस चुनें।", androidOption: "Android", iphoneOption: "iPhone",
    plannerTitle: "साप्ताहिक भोजन योजना", plannerHint: "पशु और भोजन की मात्रा देखने के लिए भोजन का समय और दिन चुनें", morning: "सुबह", afternoon: "दोपहर", feedingTime: "भोजन का समय", addAnimal: "पशु जोड़ें",
    daysOfWeek: "सप्ताह के दिन", animals: "पशु", animal: "पशु", dailyLimit: "दैनिक सीमा", dailyLimitSummary: "हर पशु की अपनी दैनिक सीमा है।", grams: "ग्रा",
    storageLabel: "साझा डेटाबेस:", syncLoading: "साझा भोजन योजना से जुड़ रहे हैं…", syncReady: "लाइव साझा योजना। बदलाव सभी डिवाइस पर सिंक होंगे।",
    syncOffline: "साझा डेटाबेस उपलब्ध नहीं है। इस डिवाइस पर सहेजी गई योजना दिखाई जा रही है।", syncOfflineEmpty: "साझा डेटाबेस उपलब्ध नहीं है और इस डिवाइस पर कोई योजना सहेजी नहीं गई। इसे लोड करने के लिए इंटरनेट से जुड़ें।",
    syncDemo: "Firebase कॉन्फ़िगर नहीं है। साझा डेटा और एडमिन पहुँच के लिए प्रोजेक्ट सेटिंग जोड़ें।",
    syncError: "साझा डेटाबेस से कनेक्ट नहीं हो सका। Firebase सेटअप जाँचें और फिर प्रयास करें।",
    syncPermissionError: "Firebase ने डेटाबेस एक्सेस अस्वीकार किया। मौजूदा नियम प्रकाशित करें और इस प्रोजेक्ट का सब-एडमिन लॉगिन जाँचें।",
    vetNote: "पशुओं की मात्रा बदलने से पहले जिम्मेदार पशु चिकित्सक से सलाह लें।",
    animalNameLabel: "पशु का नाम", animalPlaceholder: "उदा. लेमूर", dailyLimitLabel: "दैनिक भोजन सीमा (ग्राम)",
    limitPlaceholder: "उदा. 700", limitHint: "इस पशु के लिए निर्धारित कुल दैनिक सीमा।", addItem: "सामग्री जोड़ें",
    cancel: "रद्द करें", save: "सहेजें", close: "बंद करें", adminLogin: "एडमिन लॉगिन",
    loginHint: "मुख्य एडमिन या अपने प्रोजेक्ट के सब-एडमिन खाते से साइन इन करें।", email: "ईमेल", password: "पासवर्ड",
    rememberLogin: "इस डिवाइस पर मुझे साइन इन रखें",
    showPassword: "पासवर्ड दिखाएँ", hidePassword: "पासवर्ड छिपाएँ",
    signIn: "साइन इन", signOut: "साइन आउट", edit: "बदलें", delete: "हटाएँ", noRoutine: "इस दिन के लिए अभी कोई दिनचर्या नहीं है।",
    addFood: "खाद्य सामग्री जोड़ें", foodName: "खाने का नाम", quantity: "मात्रा", unit: "इकाई", removeItem: "सामग्री हटाएँ",
    pieces: "पीस", routineFor: "का भोजन", morningRoutine: "सुबह की भोजन दिनचर्या", afternoonRoutine: "दोपहर की भोजन दिनचर्या", limitLabel: "सीमा", emptyFood: "अभी कोई खाद्य सामग्री नहीं जोड़ी गई है।",
    addTitle: "पशु जोड़ें", editTitle: "दिनचर्या बदलें", createFor: "इस दिन की भोजन योजना बनाएँ:", editFor: "इस दिन की भोजन योजना:",
    deleteConfirm: "की भोजन दिनचर्या हटाएँ:", saveError: "साझा डेटाबेस में बदलाव सहेजे नहीं जा सके।",
    invalidAnimal: "पशु का नाम और सही दैनिक सीमा दर्ज करें।", invalidFood: "हर खाद्य सामग्री का सही नाम और मात्रा दर्ज करें।",
    saved: "दिनचर्या अपडेट हुई।", added: "पशु जोड़ा गया।", deleted: "दिनचर्या हटाई गई।", loginError: "एडमिन लॉगिन विफल। ईमेल और पासवर्ड जाँचें।",
    notifications: "सूचनाएँ", noNotifications: "हाल में कोई बदलाव नहीं।", notificationAdded: "जोड़ा गया", notificationUpdated: "अपडेट किया गया", notificationDeleted: "हटाया गया",
    weekdayRoutinesCopied: "मौजूदा पशु दिनचर्याएँ बाकी कार्यदिवसों में जोड़ी गईं।",
    weekdayRoutinesMissingSource: "कुछ पशुओं की गुरुवार-रविवार की दिनचर्या नहीं मिली, इसलिए वे कॉपी नहीं हुए।",
    unauthorized: "इस खाते को एडमिन की अनुमति नहीं है।", firebaseError: "Firebase शुरू नहीं हो सका। ऐप कॉन्फ़िगरेशन जाँचें।",
    translationError: "कुछ नामों का अनुवाद नहीं हो सका। मुफ़्त अनुवाद सेवा अनुपलब्ध हो सकती है या उसकी सीमा पूरी हो सकती है।",
    savedTranslationWarning: "सहेजा गया, लेकिन कुछ नामों का अनुवाद नहीं हो सका।",
    dayNames: ["सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार", "रविवार"],
    dayShort: ["सोम", "मंगल", "बुध", "गुरु", "शुक्र", "शनि", "रवि"],
    animalNames: {
      "red panda": "लाल पांडा", capuchin: "कैपुचिन बंदर", meerkat: "मीरकैट", macaw: "मकाव",
      tortoise: "कछुआ", lemur: "लीमर", chimpanzee: "चिंपैंज़ी", squirrel: "गिलहरी",
      baboon: "बबून", "baboon(small)": "छोटा बबून", "baboon (small)": "छोटा बबून", vervet: "वर्वेट बंदर"
    },
    foodNames: {
      "আপেল": "सेब", "নাশপাতি": "नाशपाती", "বাঁশপাতা": "बाँस के पत्ते", "কলা": "केला", "সেদ্ধ ডিম": "उबला अंडा", "মিষ্টি আলু": "शकरकंद", "গাজর": "गाजर", "কুমড়ার বিচি": "कद्दू के बीज", "পেঁপে": "पपीता", "কাঠবাদাম": "बादाम", "শাকপাতা": "हरी पत्तेदार सब्ज़ियाँ", "লেটুস পাতা": "सलाद पत्ता", "ক্যাকটাস": "कैक्टस", "ডিম": "अंडा", "বিটরুট": "चुकंदर", "পাতা": "पत्ते", "আলু": "आलू", "শসা": "खीरा",
      apple: "सेब", pear: "नाशपाती", "bamboo leaves": "बाँस के पत्ते", banana: "केला", "boiled egg": "उबला अंडा",
      "sweet potato": "शकरकंद", carrot: "गाजर", carrots: "गाजर", "pumpkin seeds": "कद्दू के बीज",
      papaya: "पपीता", almonds: "बादाम", "leafy greens": "हरी पत्तेदार सब्ज़ियाँ", lettuce: "सलाद पत्ता",
      cactus: "कैक्टस", egg: "अंडा", eggs: "अंडे", beetroot: "चुकंदर", beetroots: "चुकंदर",
      leaf: "पत्ता", leaves: "पत्ते", potato: "आलू", cucumber: "खीरा", kosa: "कोसा",
      "আম": "आम", mango: "आम", mangoes: "आम"
    }
  }
};

const DAY_DISPLAY_ORDER = [5, 6, 0, 1, 2, 3, 4];
const normalizeTerm = value => String(value).trim().toLowerCase().replace(/\s+/g, " ");
const WEEKDAY_COPY_ANIMALS = new Set([
  "Lemur",
  "Squirrel",
  "Baboon",
  "Baboon (small)",
  "Vervet",
  "Rhesus",
  "Mona",
  "Rhesus (Single)",
  "Chimpanzee (Peter)",
  "Chimpanzee (Male)",
  "Chimpanzee (Female)"
].map(normalizeTerm));
const sourceLanguage = value => {
  if (/[\u0980-\u09ff]/u.test(value)) return "bn";
  if (/[\u0600-\u06ff]/u.test(value)) return "ar";
  if (/[\u0900-\u097f]/u.test(value)) return "hi";
  return "en";
};
const localizedTerms = Object.fromEntries(Object.entries(languages).map(([code, messages]) => [
  code,
  Object.fromEntries(["animalNames", "foodNames"].map(group => [
    group,
    new Map(Object.entries(messages[group]).map(([source, translated]) => [normalizeTerm(source), translated]))
  ]))
]));
const projectLabels = {
  en: {
    selectProject: "Select project", mainProject: "Main project", subAdmin: "Sub-admin",
    createHeading: "Create project and sub-admin",
    projectHint: "Project data is public to view; only assigned admins can edit it.",
    projectName: "Project name", subAdminEmail: "Sub-admin email", subAdminPassword: "Sub-admin password",
    cancel: "Cancel", create: "Create project"
  },
  bn: {
    selectProject: "প্রজেক্ট নির্বাচন", mainProject: "মূল প্রজেক্ট", subAdmin: "সাব-অ্যাডমিন",
    createHeading: "প্রজেক্ট ও সাব-অ্যাডমিন তৈরি করুন",
    projectHint: "প্রজেক্টের তথ্য সবাই দেখতে পারবে; শুধু নির্ধারিত অ্যাডমিন সম্পাদনা করতে পারবেন।",
    projectName: "প্রজেক্টের নাম", subAdminEmail: "সাব-অ্যাডমিনের ইমেইল", subAdminPassword: "সাব-অ্যাডমিনের পাসওয়ার্ড",
    cancel: "বাতিল", create: "প্রজেক্ট তৈরি করুন"
  },
  ar: {
    selectProject: "اختر المشروع", mainProject: "المشروع الرئيسي", subAdmin: "مسؤول فرعي",
    createHeading: "إنشاء مشروع ومسؤول فرعي",
    projectHint: "بيانات المشروع متاحة للعرض العام؛ ويمكن للمسؤولين المعيّنين فقط تعديلها.",
    projectName: "اسم المشروع", subAdminEmail: "بريد المسؤول الفرعي", subAdminPassword: "كلمة مرور المسؤول الفرعي",
    cancel: "إلغاء", create: "إنشاء المشروع"
  },
  hi: {
    selectProject: "प्रोजेक्ट चुनें", mainProject: "मुख्य प्रोजेक्ट", subAdmin: "सब-एडमिन",
    createHeading: "प्रोजेक्ट और सब-एडमिन बनाएँ",
    projectHint: "प्रोजेक्ट डेटा सार्वजनिक रूप से देखा जा सकता है; केवल नियुक्त एडमिन इसे संपादित कर सकते हैं।",
    projectName: "प्रोजेक्ट का नाम", subAdminEmail: "सब-एडमिन ईमेल", subAdminPassword: "सब-एडमिन पासवर्ड",
    cancel: "रद्द करें", create: "प्रोजेक्ट बनाएँ"
  }
};
const projectDeleteLabels = {
  en: {
    button: "Delete project",
    deleted: "Project deleted.",
    confirm: "Permanently delete {project} and its sub-admin login? This cannot be undone.",
    error: "Could not delete this project. Check the Firebase Admin setup and try again."
  },
  bn: {
    button: "প্রজেক্ট মুছুন",
    deleted: "প্রজেক্ট মুছে ফেলা হয়েছে।",
    confirm: "{project} এবং এর সাব-অ্যাডমিন লগইন স্থায়ীভাবে মুছে ফেলবেন? এটি আর ফেরানো যাবে না।",
    error: "প্রজেক্ট মুছতে পারেনি। Firebase Admin সেটআপ পরীক্ষা করে আবার চেষ্টা করুন।"
  },
  ar: {
    button: "حذف المشروع",
    deleted: "تم حذف المشروع.",
    confirm: "هل تريد حذف {project} وحساب المسؤول الفرعي نهائيًا؟ لا يمكن التراجع عن ذلك.",
    error: "تعذر حذف المشروع. تحقق من إعداد Firebase Admin وحاول مرة أخرى."
  },
  hi: {
    button: "प्रोजेक्ट हटाएँ",
    deleted: "प्रोजेक्ट हटाया गया।",
    confirm: "{project} और उसका सब-एडमिन लॉगिन स्थायी रूप से हटाएँ? इसे वापस नहीं किया जा सकता।",
    error: "प्रोजेक्ट नहीं हट सका। Firebase Admin सेटअप जाँचकर फिर कोशिश करें।"
  }
};
const translatedNames = new Map();
const nameTranslationCache = new Map();
const translationAttempts = new Set();
const translationKey = (target, value) => `${target}\u0000${normalizeTerm(value)}`;
const translationCacheKey = (group, value) => [...new TextEncoder().encode(`${group}\u0000${normalizeTerm(value)}`)]
  .map(byte => byte.toString(16).padStart(2, "0")).join("");
const ANIMAL_EMOJI = {
  "red panda": "🐼", "capuchin": "🐒", "meerkat": "🦦",
  "macaw": "🦜", "tortoise": "🐢", "lemur": "🐵", "chimpanzee": "🐵"
};
const firebaseConfig = {
  apiKey: "AIzaSyDeeyt836jeJYlhh_PI0zFCncduSISwt5M",
  authDomain: "animal-feeding-cc359.firebaseapp.com",
  databaseURL: "https://animal-feeding-cc359-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "animal-feeding-cc359",
  appId: "1:463633206960:web:67afcce18f2dae266b7575",
  adminEmail: "jamesmr283@gmail.com"
};
const clone = value => JSON.parse(JSON.stringify(value));
const newId = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
const makeSchedule = () => Array.from({ length: 7 }, () => ({ id: newId(), animals: [] }));
const makeSchedules = () => {
  const morning = makeSchedule();
  return { morning, afternoon: clone(morning) };
};
const isValidSchedule = value => Array.isArray(value) && value.length === 7 &&
  value.every(day => day && Array.isArray(day.animals) &&
    day.animals.every(animal => animal && typeof animal.name === "string" && Array.isArray(animal.items)));
const isValidSchedules = value => isValidSchedule(value) ||
  Boolean(value && isValidSchedule(value.morning) && isValidSchedule(value.afternoon));
const normalizeSchedules = value => isValidSchedule(value)
  ? { morning: value, afternoon: clone(value) }
  : { morning: value.morning, afternoon: value.afternoon };
const DEFAULT_PROJECT_ID = "main";
const notificationReadKey = projectId => projectId === DEFAULT_PROJECT_ID
  ? "animal-feeding-notifications-read-at"
  : `animal-feeding-notifications-read-at:${projectId}`;
let selectedProjectId = DEFAULT_PROJECT_ID;
try {
  const savedProjectId = localStorage.getItem("animal-feeding-project-id");
  if (savedProjectId && /^[A-Za-z0-9_-]{1,80}$/.test(savedProjectId)) selectedProjectId = savedProjectId;
} catch (error) {
  console.error("Could not read the selected project:", error);
}
const scheduleCacheKey = projectId => projectId === DEFAULT_PROJECT_ID
  ? "animal-feeding-shared-schedule-v1"
  : `animal-feeding-shared-schedule-v1:${projectId}`;
function loadCachedSchedules(projectId) {
  try {
    const stored = localStorage.getItem(scheduleCacheKey(projectId));
    if (!stored) return null;
    const value = JSON.parse(stored);
    return isValidSchedules(value) ? normalizeSchedules(value) : null;
  } catch (error) {
    console.error("Could not read the saved offline feeding plan:", error);
    return null;
  }
}
function cacheSchedules(value, projectId = selectedProjectId) {
  try {
    localStorage.setItem(scheduleCacheKey(projectId), JSON.stringify(value));
    return true;
  } catch (error) {
    console.error("Could not save the feeding plan for offline use:", error);
    return false;
  }
}
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

let language = "en";
try {
  language = localStorage.getItem("animal-feeding-language") || "en";
} catch (error) {
  console.error("Could not read the saved language preference:", error);
}
if (!languages[language]) language = "en";
const cachedSchedules = loadCachedSchedules(selectedProjectId);
let schedules = cachedSchedules || makeSchedules();
let hasCachedSchedule = Boolean(cachedSchedules);
let selectedMeal = "morning";
let schedule = schedules[selectedMeal];
let lastSyncedSchedule = clone(schedules);
let selectedDay = (new Date().getDay() + 6) % 7;
let editingAnimalId = null;
let toastTimeout;
let isAdmin = false;
let isRootAdmin = false;
let isDeletingProject = false;
let currentUser = null;
let isSaving = false;
let hasSharedSchedule = false;
let isCopyingWeekdayRoutines = false;
let syncMessageKey = "syncDemo";
let databaseReady = false;
let scheduleRef = null;
let databaseRootRef = null;
let translationCacheRef = null;
let scheduleEventsRef = null;
let cloudUpdate = null;
let cloudPush = null;
let translationCacheReady = Promise.resolve();
let notificationEvents = [];
let knownNotificationIds = new Set();
let hasLoadedNotifications = false;
let lastNotificationTimestamp = 0;
let lastNotificationsReadAt = 0;
let auth = null;
let signIn = null;
let signOut = null;
let setAuthPersistence = null;
let localAuthPersistence = null;
let sessionAuthPersistence = null;
let temporaryAuthPersistence = null;
let createUser = null;
let deleteUser = null;
let secondaryAuth = null;
let databaseSdk = null;
let databaseInstance = null;
let projectsRef = null;
let projectListeners = [];
let projectsLoaded = false;
let projectRecords = [{ id: DEFAULT_PROJECT_ID, name: "Main project" }];

const $ = id => document.getElementById(id);
const weekStrip = $("weekStrip");
const mealSwitch = $("mealSwitch");
const animalList = $("animalList");
const dialog = $("animalDialog");
const loginDialog = $("loginDialog");
const foodRows = $("foodRows");
const animalForm = $("animalForm");
const passwordInput = $("adminPassword");
const passwordToggle = $("togglePassword");
const languageSelect = $("languageSelect");
const notificationButton = $("notificationButton");
const notificationPanel = $("notificationPanel");
const notificationList = $("notificationList");
const themeToggle = $("themeToggle");
const projectSelect = $("projectSelect");
const deleteProjectButton = $("deleteProjectButton");
const createProjectDialog = $("createProjectDialog");
const installAppButton = $("installAppButton");
const installInstructionsDialog = $("installInstructionsDialog");
const installInstructionsText = $("installInstructionsText");
const t = key => languages[language][key];
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
let themePreference = "system";
try {
  const savedTheme = localStorage.getItem("animal-feeding-theme");
  if (savedTheme === "light" || savedTheme === "dark") themePreference = savedTheme;
} catch (error) {
  console.error("Could not read the saved theme preference:", error);
}
function applyTheme() {
  const isDark = themePreference === "dark" || (themePreference === "system" && systemTheme.matches);
  const theme = isDark ? "dark" : "light";
  const label = t(isDark ? "lightMode" : "darkMode");
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute("aria-label", label);
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.title = label;
  themeToggle.querySelector('[data-theme-icon="dark"]').hidden = isDark;
  themeToggle.querySelector('[data-theme-icon="light"]').hidden = !isDark;
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#101923" : "#f4f6f1";
}
const locale = () => ({ en: "en-US", ar: "ar-u-nu-arab", bn: "bn-BD", hi: "hi-IN-u-nu-deva" })[language];
const formatNumber = number => new Intl.NumberFormat(locale()).format(number);
const currentDay = () => (new Date().getDay() + 6) % 7;
const dayName = index => languages[language].dayNames[index];
const animalCountLabel = count => count === 1 ? languages[language].animal : languages[language].animals;
const isStandalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
let deferredInstallPrompt = null;
function showInstallInstructions(key) {
  installInstructionsText.dataset.i18n = key;
  installInstructionsText.textContent = t(key);
  installInstructionsText.hidden = false;
}
function setInstallButtonVisible(visible) {
  installAppButton.hidden = !visible;
  $("appTopbar").classList.toggle("install-available", visible);
}
setInstallButtonVisible(!isStandalone);
window.addEventListener("beforeinstallprompt", event => {
  if (isStandalone) return;
  event.preventDefault();
  deferredInstallPrompt = event;
  setInstallButtonVisible(true);
});
window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  setInstallButtonVisible(false);
});
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("./service-worker.js").catch(error => {
    console.error("Could not register the app service worker:", error);
  });
}
try {
  lastNotificationsReadAt = Number(localStorage.getItem(notificationReadKey(selectedProjectId))) || 0;
} catch (error) {
  console.error("Could not read the notification read state:", error);
}
const localizedTerm = (group, value, translations = {}) =>
  localizedTerms[language][group].get(normalizeTerm(value)) || translations?.[language] ||
  nameTranslationCache.get(translationCacheKey(group, value))?.translations?.[language] ||
  translatedNames.get(translationKey(language, value)) || value;

function loadNameTranslationCache(value) {
  nameTranslationCache.clear();
  if (!value || typeof value !== "object") return;
  for (const [key, entry] of Object.entries(value)) {
    if (!entry || !["animalNames", "foodNames"].includes(entry.group) ||
        typeof entry.source !== "string" || !entry.translations || typeof entry.translations !== "object") continue;
    const translations = Object.fromEntries(Object.entries(entry.translations).filter(([target, translation]) =>
      languages[target] && typeof translation === "string" && translation.trim()));
    nameTranslationCache.set(key, { ...entry, translations });
    for (const [target, translation] of Object.entries(translations)) {
      translatedNames.set(translationKey(target, entry.source), translation);
    }
  }
}

function renderNotifications() {
  const unreadCount = notificationEvents.filter(event => event.createdAt > lastNotificationsReadAt).length;
  const badge = $("notificationBadge");
  badge.hidden = unreadCount === 0;
  badge.textContent = unreadCount > 99 ? "99+" : String(unreadCount);
  notificationButton.setAttribute("aria-expanded", String(!notificationPanel.hidden));
  const recentEvents = [...notificationEvents].sort((left, right) => right.createdAt - left.createdAt).slice(0, 50);
  if (!recentEvents.length) {
    notificationList.innerHTML = `<p class="notification-empty">${t("noNotifications")}</p>`;
    return;
  }
  notificationList.innerHTML = `<div class="notification-list">${recentEvents.map(event => {
    const action = t(`notification${event.type[0].toUpperCase()}${event.type.slice(1)}`);
    const animalName = localizedTerm("animalNames", event.name);
    const message = `${action}: ${animalName} · ${dayName(event.day)} · ${t(event.meal)}`;
    const timestamp = new Intl.DateTimeFormat(locale(), { dateStyle: "short", timeStyle: "short" }).format(event.createdAt);
    return `<article class="notification-item${event.createdAt > lastNotificationsReadAt ? " unread" : ""}">
      <p class="notification-message">${escapeHtml(message)}</p>
      <time class="notification-time" datetime="${new Date(event.createdAt).toISOString()}">${escapeHtml(timestamp)}</time>
    </article>`;
  }).join("")}</div>`;
}

function markNotificationsRead() {
  lastNotificationsReadAt = Math.max(lastNotificationsReadAt, ...notificationEvents.map(event => event.createdAt), 0);
  try {
    localStorage.setItem(notificationReadKey(selectedProjectId), String(lastNotificationsReadAt));
  } catch (error) {
    console.error("Could not save the notification read state:", error);
  }
  renderNotifications();
}

function updateEditorName(input, group) {
  const sourceName = input.dataset.sourceName || "";
  const previousDisplay = input.dataset.displayName ?? sourceName;
  if (input.value !== previousDisplay) return;
  const displayName = localizedTerm(group, sourceName, JSON.parse(input.dataset.translations || "{}"));
  input.value = displayName;
  input.dataset.displayName = displayName;
}

function refreshEditorNames() {
  if (!dialog.open) return;
  updateEditorName($("animalName"), "animalNames");
  foodRows.querySelectorAll(".food-name").forEach(input => updateEditorName(input, "foodNames"));
}

function editorNameValue(input) {
  return input.value === input.dataset.displayName ? input.dataset.sourceName : input.value.trim();
}

function editorNameTranslations(input) {
  return input.value === input.dataset.displayName ? JSON.parse(input.dataset.translations || "{}") : {};
}

function setPasswordVisibility(isVisible) {
  passwordInput.type = isVisible ? "text" : "password";
  passwordToggle.setAttribute("aria-label", t(isVisible ? "hidePassword" : "showPassword"));
  passwordToggle.querySelector(".eye-open").hidden = isVisible;
  passwordToggle.querySelector(".eye-closed").hidden = !isVisible;
}

async function offerBrowserPasswordSave() {
  if (!("PasswordCredential" in window) || !navigator.credentials?.store) return;
  try {
    await navigator.credentials.store(new window.PasswordCredential($("loginForm")));
  } catch (error) {
    console.warn("The browser could not offer to save this sign-in:", error);
  }
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2800);
}

function setSyncMessage(key, isError = false) {
  syncMessageKey = key;
  const note = $("syncNote");
  note.classList.toggle("sync-status", true);
  note.classList.toggle("error", isError);
  note.classList.toggle("connected", key === "syncReady");
  $("syncMessage").textContent = t(key);
}

function updatePermissions() {
  $("addAnimalButton").hidden = !isAdmin;
  $("addAnimalMobile").hidden = !isAdmin;
  $("authButton").textContent = currentUser ? t("signOut") : t("adminLogin");
  $("authButton").disabled = !databaseReady || isDeletingProject;
  projectSelect.disabled = isDeletingProject;
  $("createProjectButton").hidden = !isRootAdmin || selectedProjectId !== DEFAULT_PROJECT_ID;
  deleteProjectButton.hidden = !isAdmin || isRootAdmin || selectedProjectId === DEFAULT_PROJECT_ID;
  deleteProjectButton.disabled = isDeletingProject;
  render();
}

function projectPath(path = "") {
  const prefix = selectedProjectId === DEFAULT_PROJECT_ID ? "" : `projects/${selectedProjectId}/`;
  return `${prefix}${path}`;
}

function renderProjectOptions() {
  const options = [{ id: DEFAULT_PROJECT_ID, name: projectLabels[language].mainProject }, ...projectRecords
    .filter(project => project.id !== DEFAULT_PROJECT_ID)];
  if (!projectsLoaded && selectedProjectId !== DEFAULT_PROJECT_ID) {
    options.push({ id: selectedProjectId, name: "Saved project" });
  }
  projectSelect.replaceChildren(...options.map(project => {
    const option = document.createElement("option");
    option.value = project.id;
    option.textContent = project.name;
    return option;
  }));
  if (!projectsLoaded) {
    projectSelect.value = selectedProjectId;
    return;
  }
  if (!options.some(project => project.id === selectedProjectId)) {
    selectProject(DEFAULT_PROJECT_ID);
    return;
  }
  projectSelect.value = selectedProjectId;
}

function selectProject(projectId) {
  const isMainProject = projectId === DEFAULT_PROJECT_ID;
  const isKnownProject = projectRecords.some(project => project.id === projectId);
  if (projectId === selectedProjectId || (!isMainProject && !isKnownProject)) return;
  selectedProjectId = projectId;
  isAdmin = false;
  updatePermissions();
  try {
    localStorage.setItem("animal-feeding-project-id", projectId);
  } catch (error) {
    console.error("Could not save the selected project:", error);
  }
  const localSchedules = loadCachedSchedules(projectId);
  schedules = localSchedules || makeSchedules();
  schedule = schedules[selectedMeal];
  hasCachedSchedule = Boolean(localSchedules);
  hasSharedSchedule = false;
  lastSyncedSchedule = clone(schedules);
  notificationEvents = [];
  knownNotificationIds = new Set();
  hasLoadedNotifications = false;
  lastNotificationTimestamp = 0;
  try {
    lastNotificationsReadAt = Number(localStorage.getItem(notificationReadKey(projectId))) || 0;
  } catch (error) {
    lastNotificationsReadAt = 0;
    console.error("Could not read the notification read state:", error);
  }
  setSyncMessage("syncLoading");
  render();
  renderProjectOptions();
  bindProjectData();
}

projectSelect.addEventListener("change", event => {
  if (isSaving || isCopyingWeekdayRoutines || isDeletingProject) {
    projectSelect.value = selectedProjectId;
    return;
  }
  selectProject(event.target.value);
});
$("createProjectButton").addEventListener("click", () => {
  if (isRootAdmin) createProjectDialog.showModal();
});
deleteProjectButton.addEventListener("click", async () => {
  if (!isAdmin || isRootAdmin || selectedProjectId === DEFAULT_PROJECT_ID || isDeletingProject || !currentUser) return;
  const projectId = selectedProjectId;
  const projectName = projectRecords.find(project => project.id === projectId)?.name || projectId;
  const projectDeleteCopy = projectDeleteLabels[language] || projectDeleteLabels.en;
  if (!window.confirm(projectDeleteCopy.confirm.replace("{project}", projectName))) return;

  isDeletingProject = true;
  updatePermissions();
  try {
    const idToken = await currentUser.getIdToken();
    const response = await fetch("/api/delete-project", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${idToken}`
      },
      body: JSON.stringify({ projectId })
    });
    const result = await response.json();
    if (!response.ok || result.deleted !== true) {
      throw new Error(result.error || `Project deletion returned ${response.status}`);
    }
    projectRecords = projectRecords.filter(project => project.id !== projectId);
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Could not sign out the deleted sub-admin account:", error);
    }
    selectProject(DEFAULT_PROJECT_ID);
    showToast(projectDeleteCopy.deleted);
  } catch (error) {
    console.error("Could not delete the selected project:", error);
    showToast(projectDeleteCopy.error);
  } finally {
    isDeletingProject = false;
    updatePermissions();
  }
});

function setLanguage(nextLanguage) {
  if (!languages[nextLanguage]) return;
  language = nextLanguage;
  const projectCopy = projectLabels[language];
  const projectDeleteCopy = projectDeleteLabels[language] || projectDeleteLabels.en;
  projectSelect.setAttribute("aria-label", projectCopy.selectProject);
  $("createProjectButton").textContent = `+ ${projectCopy.subAdmin}`;
  deleteProjectButton.textContent = projectDeleteCopy.button;
  $("createProjectTitle").textContent = projectCopy.createHeading;
  $("createProjectDescription").textContent = projectCopy.projectHint;
  $("newProjectNameLabel").textContent = projectCopy.projectName;
  $("newSubadminEmailLabel").textContent = projectCopy.subAdminEmail;
  $("newSubadminPasswordLabel").textContent = projectCopy.subAdminPassword;
  $("cancelCreateProjectButton").textContent = projectCopy.cancel;
  $("saveCreateProjectButton").textContent = projectCopy.create;
  renderProjectOptions();
  try {
    localStorage.setItem("animal-feeding-language", language);
  } catch (error) {
    console.error("Could not save the language preference:", error);
  }
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  languageSelect.value = language;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(element => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  $("weekStat").textContent = `${formatNumber(7)} ${t("daysUnit")}`;
  $("dateLabel").textContent = new Intl.DateTimeFormat(locale(), { day: "numeric", month: "long", year: "numeric" }).format(new Date());
  document.title = `${t("brand")} - ${t("brandSub")}`;
  $("languageSelect").setAttribute("aria-label", t("language"));
  if (dialog.open) {
    const animal = editingAnimalId && schedule[selectedDay].animals.find(item => item.id === editingAnimalId);
    $("dialogTitle").textContent = animal ? t("editTitle") : t("addTitle");
    $("dialogSubtitle").textContent = `${animal ? t("editFor") : t("createFor")} ${dayName(selectedDay)}`;
    refreshEditorNames();
    foodRows.querySelectorAll(".food-row").forEach(row => {
      const name = row.querySelector(".food-name");
      const quantity = row.querySelector(".food-qty-input");
      name.placeholder = t("foodName");
      name.setAttribute("aria-label", t("foodName"));
      quantity.placeholder = t("quantity");
      quantity.setAttribute("aria-label", t("quantity"));
      row.querySelector(".food-unit").setAttribute("aria-label", t("unit"));
      row.querySelector(".food-unit").options[0].textContent = t("grams");
      row.querySelector(".food-unit").options[1].textContent = t("pieces");
      row.querySelector(".food-remove").setAttribute("aria-label", t("removeItem"));
    });
  }
  $("closeDialogButton").setAttribute("aria-label", t("close"));
  $("closeLoginButton").setAttribute("aria-label", t("close"));
  passwordToggle.setAttribute("aria-label", t(passwordInput.type === "password" ? "showPassword" : "hidePassword"));
  updatePermissions();
  setSyncMessage(syncMessageKey, !["syncReady", "syncLoading"].includes(syncMessageKey));
  applyTheme();
  renderNotifications();
}

function render() {
  const messages = languages[language];
  void requestNameTranslations();
  mealSwitch.querySelectorAll("[data-meal]").forEach(button => {
    const active = button.dataset.meal === selectedMeal;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  weekStrip.innerHTML = DAY_DISPLAY_ORDER.map(dayIndex => {
    const isToday = dayIndex === currentDay();
    return `<button class="day-button${dayIndex === selectedDay ? " active" : ""}${isToday ? " today" : ""}" type="button" role="tab" aria-selected="${dayIndex === selectedDay}" data-day="${dayIndex}">
      <span class="day-short">${messages.dayShort[dayIndex]}</span><span class="day-count">${formatNumber(schedule[dayIndex].animals.length)} ${animalCountLabel(schedule[dayIndex].animals.length)}</span>
    </button>`;
  }).join("");

  const allAnimals = schedule.flatMap(day => day.animals);
  const allFoods = new Set(allAnimals.flatMap(animal => animal.items.map(item => item.name.trim().toLocaleLowerCase()).filter(Boolean)));
  $("animalStat").textContent = formatNumber(allAnimals.length);
  $("foodStat").textContent = formatNumber(allFoods.size);

  const animals = schedule[selectedDay].animals;
  $("selectedDayTitle").textContent = `${dayName(selectedDay)} · ${formatNumber(animals.length)} ${animalCountLabel(animals.length)}`;
  $("dayTotal").textContent = animals.length ? messages.dailyLimitSummary : "";
  if (!animals.length) {
    animalList.innerHTML = `<div class="empty-state"><span aria-hidden="true">🪹</span><p>${t("noRoutine")}</p>${isAdmin ? `<button class="button primary" type="button" data-action="add">＋ ${t("addAnimal")}</button>` : ""}</div>`;
    return;
  }
  animalList.innerHTML = animals.map(animal => {
    const emoji = ANIMAL_EMOJI[animal.name.toLocaleLowerCase()] || "🐾";
    const foods = animal.items.length
      ? `<div class="food-list">${animal.items.map(item => {
          const foodName = localizedTerm("foodNames", item.name, item.translations);
          return `<span class="food-chip"><span class="food-name">${escapeHtml(foodName)}</span><span class="food-qty">${formatNumber(item.qty)} ${item.unit === "g" ? messages.grams : messages.pieces}</span></span>`;
        }).join("")}</div>`
      : `<div class="empty-food">${t("emptyFood")}</div>`;
    return `<article class="animal-card">
      <div class="animal-top">
        <div class="animal-name-wrap"><div class="animal-avatar" aria-hidden="true">${emoji}</div>
          <div><h4 class="animal-name">${escapeHtml(localizedTerm("animalNames", animal.name, animal.translations))}</h4><div class="animal-meta">${dayName(selectedDay)} ${t(`${selectedMeal}Routine`)}</div></div>
        </div>
        <div class="animal-name-wrap"><span class="animal-limit">${t("limitLabel")} ${formatNumber(animal.limit)} ${messages.grams}</span>
          ${isAdmin ? `<div class="card-actions">
            <button class="icon-button" type="button" data-action="edit" data-id="${escapeHtml(animal.id)}" aria-label="${escapeHtml(animal.name)} — ${t("edit")}">✎</button>
            <button class="icon-button delete" type="button" data-action="delete" data-id="${escapeHtml(animal.id)}" aria-label="${escapeHtml(animal.name)} — ${t("delete")}">×</button>
          </div>` : ""}
        </div>
      </div>${foods}</article>`;
  }).join("");
}

async function requestNameTranslations() {
  const target = language;
  if (databaseReady) await translationCacheReady;
  const missingByKey = new Map();
  const groups = localizedTerms[target];
  const addMissing = (group, name, translations) => {
    const cleanName = name.trim();
    if (!cleanName || translations?.[target] || sourceLanguage(cleanName) === target ||
        groups[group].has(normalizeTerm(cleanName)) ||
        nameTranslationCache.get(translationCacheKey(group, cleanName))?.translations?.[target]) return;
    const attemptKey = `${target}\u0000${translationCacheKey(group, cleanName)}`;
    if (translatedNames.has(translationKey(target, cleanName)) || translationAttempts.has(attemptKey)) return;
    translationAttempts.add(attemptKey);
    missingByKey.set(translationCacheKey(group, cleanName), { group, name: cleanName });
  };
  for (const day of schedule) {
    for (const animal of day.animals) {
      addMissing("animalNames", animal.name || "", animal.translations);
      for (const item of animal.items) {
        addMissing("foodNames", item.name || "", item.translations);
      }
    }
  }
  if (!missingByKey.size) return;

  try {
    const missing = [...missingByKey.values()];
    const names = [...new Set(missing.map(entry => entry.name))];
    const translatedByName = new Map();
    for (let offset = 0; offset < names.length; offset += 5) {
      const texts = names.slice(offset, offset + 5);
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target, texts })
      });
      if (!response.ok) throw new Error(`Translation API returned ${response.status}`);
      const result = await response.json();
      if (!Array.isArray(result.translations) || result.translations.length !== texts.length ||
          result.translations.some(text => typeof text !== "string" || !text.trim())) {
        throw new Error("Translation API returned an invalid response");
      }
      texts.forEach((text, index) => {
        translatedNames.set(translationKey(target, text), result.translations[index]);
        translatedByName.set(text, result.translations[index]);
      });
    }
    const cacheUpdates = {};
    for (const [key, entry] of missingByKey) {
      const previous = nameTranslationCache.get(key);
      const translations = { ...previous?.translations, [target]: translatedByName.get(entry.name) };
      nameTranslationCache.set(key, { source: entry.name, group: entry.group, translations });
      cacheUpdates[key] = { source: entry.name, group: entry.group, translations };
    }
    if (isAdmin && translationCacheRef && cloudUpdate) {
      await cloudUpdate(translationCacheRef, cacheUpdates);
    }
    refreshEditorNames();
    if (language === target) render();
  } catch (error) {
    for (const entry of missingByKey.values()) {
      translationAttempts.delete(`${target}\u0000${translationCacheKey(entry.group, entry.name)}`);
    }
    console.error("Could not translate animal and food names:", error);
    showToast(languages[target].translationError);
  }
}

async function translateNamesForStorage(entries) {
  if (databaseReady) await translationCacheReady;
  const targets = Object.keys(languages);
  const results = entries.map(entry => ({ translations: { ...entry.translations } }));
  const pending = [];
  const missingTargets = new Set();

  entries.forEach((entry, index) => {
    const name = entry.name.trim();
    const cached = nameTranslationCache.get(translationCacheKey(entry.group, name))?.translations || {};
    for (const target of targets) {
      const known = localizedTerms[target][entry.group].get(normalizeTerm(name));
      if (known) {
        results[index].translations[target] = known;
        continue;
      }
      if (typeof results[index].translations[target] === "string" && results[index].translations[target].trim()) continue;
      if (sourceLanguage(name) === target) {
        results[index].translations[target] = name;
        continue;
      }
      const cachedTranslation = cached[target] || translatedNames.get(translationKey(target, name));
      if (cachedTranslation) {
        results[index].translations[target] = cachedTranslation;
        continue;
      }
      pending.push({ index, target, name });
      missingTargets.add(target);
    }
  });

  let translationFailed = false;
  if (pending.length) {
    const names = [...new Set(pending.map(entry => entry.name))];
    const translationsByName = new Map(names.map(name => [name, {}]));
    try {
      for (let offset = 0; offset < names.length; offset += 5) {
        const texts = names.slice(offset, offset + 5);
        const response = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ targets: [...missingTargets], texts })
        });
        if (!response.ok) throw new Error(`Translation API returned ${response.status}`);
        const result = await response.json();
        for (const target of missingTargets) {
          const translations = result.translationsByTarget?.[target];
          if (!Array.isArray(translations) || translations.length !== texts.length ||
              translations.some(text => typeof text !== "string" || !text.trim())) {
            throw new Error(`Translation API returned invalid ${target} translations`);
          }
          texts.forEach((name, index) => {
            translationsByName.get(name)[target] = translations[index];
          });
        }
      }
      for (const entry of pending) {
        results[entry.index].translations[entry.target] = translationsByName.get(entry.name)[entry.target];
      }
    } catch (error) {
      translationFailed = true;
      console.error("Could not translate all names before saving:", error);
    }
  }

  const cacheUpdates = {};
  entries.forEach((entry, index) => {
    const name = entry.name.trim();
    const key = translationCacheKey(entry.group, name);
    const translations = results[index].translations;
    nameTranslationCache.set(key, { source: name, group: entry.group, translations });
    cacheUpdates[key] = { source: name, group: entry.group, translations };
    for (const [target, translation] of Object.entries(translations)) {
      translatedNames.set(translationKey(target, name), translation);
    }
  });
  if (databaseReady && translationCacheRef && cloudUpdate && Object.keys(cacheUpdates).length) {
    try {
      await cloudUpdate(translationCacheRef, cacheUpdates);
    } catch (error) {
      console.error("Could not save the name translation cache:", error);
    }
  }
  return {
    translations: results.map(result => result.translations),
    incomplete: translationFailed || pending.some(({ index, target }) =>
      !results[index].translations[target])
  };
}

function addFoodRow(item = {}) {
  const row = document.createElement("div");
  row.className = "food-row";
  row.innerHTML = `<input class="input food-name" maxlength="60" placeholder="${t("foodName")}" aria-label="${t("foodName")}" value="${escapeHtml(item.name || "")}">
    <input class="input food-qty-input" type="number" min="0.01" max="100000" step="any" placeholder="${t("quantity")}" aria-label="${t("quantity")}" value="${item.qty ?? ""}">
    <select class="input food-unit" aria-label="${t("unit")}"><option value="g">${t("grams")}</option><option value="pcs">${t("pieces")}</option></select>
    <button class="food-remove" type="button" aria-label="${t("removeItem")}">×</button>`;
  const foodName = row.querySelector(".food-name");
  foodName.dataset.sourceName = item.name || "";
  foodName.dataset.displayName = item.name || "";
  foodName.dataset.translations = JSON.stringify(item.translations || {});
  updateEditorName(foodName, "foodNames");
  row.querySelector(".food-unit").value = item.unit === "pcs" ? "pcs" : "g";
  foodRows.append(row);
}

function openEditor(animal = null) {
  if (!isAdmin) return;
  editingAnimalId = animal?.id || null;
  $("dialogTitle").textContent = animal ? t("editTitle") : t("addTitle");
  $("dialogSubtitle").textContent = `${animal ? t("editFor") : t("createFor")} ${dayName(selectedDay)}`;
  const animalName = $("animalName");
  animalName.dataset.sourceName = animal?.name || "";
  animalName.dataset.displayName = animal?.name || "";
  animalName.dataset.translations = JSON.stringify(animal?.translations || {});
  animalName.value = animal?.name || "";
  updateEditorName(animalName, "animalNames");
  $("dailyLimit").value = animal?.limit ?? "";
  foodRows.replaceChildren();
  (animal?.items?.length ? animal.items : [{}]).forEach(addFoodRow);
  dialog.showModal();
  $("animalName").focus();
}

async function saveSchedule(message, change) {
  if (!isAdmin || !scheduleRef || !databaseRootRef || !scheduleEventsRef || !cloudUpdate || !cloudPush) return;
  const projectId = selectedProjectId;
  const basePath = projectPath();
  try {
    schedules[selectedMeal] = schedule;
    const eventRef = cloudPush(scheduleEventsRef);
    const event = {
      type: change.type,
      name: change.name,
      day: change.day,
      meal: change.meal,
      createdAt: Date.now()
    };
    const updates = {
      [`${basePath}feedingSchedule`]: schedules,
      [`${basePath}scheduleEvents/${eventRef.key}`]: event
    };
    const nextEvents = [...notificationEvents, { id: eventRef.key, ...event }]
      .sort((left, right) => left.createdAt - right.createdAt);
    nextEvents.slice(0, -50).forEach(oldEvent => {
      updates[`${basePath}scheduleEvents/${oldEvent.id}`] = null;
    });
    await cloudUpdate(databaseRootRef, updates);
    lastSyncedSchedule = clone(schedules);
    hasCachedSchedule = cacheSchedules(schedules, projectId) || hasCachedSchedule;
    render();
    showToast(message);
  } catch (error) {
    console.error("Could not save the shared feeding plan:", error);
    schedules = clone(lastSyncedSchedule);
    schedule = schedules[selectedMeal];
    render();
    showToast(t("saveError"));
  }
}

async function copyMissingWeekdayRoutines() {
  if (!isAdmin || !databaseReady || !hasSharedSchedule || isSaving || isCopyingWeekdayRoutines ||
      !databaseRootRef || !scheduleEventsRef || !cloudUpdate || !cloudPush) return;

  isCopyingWeekdayRoutines = true;
  projectSelect.disabled = true;
  const projectId = selectedProjectId;
  const basePath = projectPath();
  try {
    const updatedSchedules = clone(schedules);
    const copiedByDayMeal = new Map();
    const missingSources = new Set();
    let copiedCount = 0;

    for (const meal of ["morning", "afternoon"]) {
      const days = updatedSchedules[meal];
      if (!Array.isArray(days) || days.length !== 7) continue;

      const templates = new Map();
      days.slice(3).flatMap(day => day.animals).forEach(animal => {
        const key = normalizeTerm(animal.name);
        if (WEEKDAY_COPY_ANIMALS.has(key) && !templates.has(key)) templates.set(key, animal);
      });

      for (let dayIndex = 0; dayIndex < 3; dayIndex += 1) {
        const targetDay = days[dayIndex];
        const existingNames = new Set(targetDay.animals.map(animal => normalizeTerm(animal.name)));
        for (const animalName of WEEKDAY_COPY_ANIMALS) {
          if (existingNames.has(animalName)) continue;
          const template = templates.get(animalName);
          if (!template) {
            missingSources.add(animalName);
            continue;
          }

          const copiedAnimal = clone(template);
          copiedAnimal.id = newId();
          copiedAnimal.items = copiedAnimal.items.map(item => ({ ...item, id: newId() }));
          targetDay.animals.push(copiedAnimal);
          existingNames.add(animalName);
          copiedCount += 1;
          const key = `${meal}|${dayIndex}`;
          copiedByDayMeal.set(key, (copiedByDayMeal.get(key) || 0) + 1);
        }
      }
    }

    if (missingSources.size) {
      console.warn("No Thursday-Sunday routine was found for:", [...missingSources]);
    }
    if (!copiedCount) {
      if (missingSources.size) showToast(t("weekdayRoutinesMissingSource"));
      return;
    }

    const updates = { [`${basePath}feedingSchedule`]: updatedSchedules };
    const newEvents = [];
    for (const [key, count] of copiedByDayMeal) {
      const [meal, day] = key.split("|");
      const eventRef = cloudPush(scheduleEventsRef);
      const event = {
        type: "added",
        name: `${count} animal routines`,
        day: Number(day),
        meal,
        createdAt: Date.now()
      };
      updates[`${basePath}scheduleEvents/${eventRef.key}`] = event;
      newEvents.push({ id: eventRef.key, ...event });
    }
    const nextEvents = [...notificationEvents, ...newEvents]
      .sort((left, right) => left.createdAt - right.createdAt);
    nextEvents.slice(0, -50).forEach(oldEvent => {
      updates[`${basePath}scheduleEvents/${oldEvent.id}`] = null;
    });

    schedules = updatedSchedules;
    schedule = schedules[selectedMeal];
    await cloudUpdate(databaseRootRef, updates);
    lastSyncedSchedule = clone(schedules);
    hasCachedSchedule = cacheSchedules(schedules, projectId) || hasCachedSchedule;
    render();
    showToast(missingSources.size
      ? t("weekdayRoutinesMissingSource")
      : `${formatNumber(copiedCount)} ${t("weekdayRoutinesCopied")}`);
  } catch (error) {
    console.error("Could not copy existing routines into missing weekdays:", error);
    schedules = clone(lastSyncedSchedule);
    schedule = schedules[selectedMeal];
    render();
    showToast(t("saveError"));
  } finally {
    isCopyingWeekdayRoutines = false;
    projectSelect.disabled = false;
  }
}

mealSwitch.addEventListener("click", event => {
  const button = event.target.closest("[data-meal]");
  if (!button || !schedules[button.dataset.meal]) return;
  selectedMeal = button.dataset.meal;
  schedule = schedules[selectedMeal];
  render();
});
weekStrip.addEventListener("click", event => {
  const button = event.target.closest("[data-day]");
  if (!button) return;
  selectedDay = Number(button.dataset.day);
  render();
});
languageSelect.addEventListener("change", event => setLanguage(event.target.value));
themeToggle.addEventListener("click", () => {
  themePreference = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("animal-feeding-theme", themePreference);
  } catch (error) {
    console.error("Could not save the theme preference:", error);
  }
  applyTheme();
});
const updateThemeFromSystem = () => {
  if (themePreference === "system") applyTheme();
};
if (typeof systemTheme.addEventListener === "function") {
  systemTheme.addEventListener("change", updateThemeFromSystem);
} else {
  systemTheme.addListener(updateThemeFromSystem);
}
installAppButton.addEventListener("click", async () => {
  if (!isStandalone) installInstructionsDialog.showModal();
});
$("installAndroidButton").addEventListener("click", async () => {
  if (!deferredInstallPrompt) {
    showInstallInstructions("browserInstallInstructions");
    return;
  }
  const installPrompt = deferredInstallPrompt;
  deferredInstallPrompt = null;
  installInstructionsDialog.close();
  installAppButton.disabled = true;
  try {
    await installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === "accepted") setInstallButtonVisible(false);
    else {
      showInstallInstructions("browserInstallInstructions");
      installInstructionsDialog.showModal();
    }
  } catch (error) {
    console.error("Could not show the app install prompt:", error);
    showInstallInstructions("browserInstallInstructions");
    installInstructionsDialog.showModal();
  } finally {
    installAppButton.disabled = false;
  }
});
$("installIphoneButton").addEventListener("click", () => showInstallInstructions("iosInstallInstructions"));
$("closeInstallInstructionsButton").addEventListener("click", () => installInstructionsDialog.close());
$("doneInstallInstructionsButton").addEventListener("click", () => installInstructionsDialog.close());
notificationButton.addEventListener("click", () => {
  notificationPanel.hidden = !notificationPanel.hidden;
  if (!notificationPanel.hidden) markNotificationsRead();
  else renderNotifications();
});
document.addEventListener("click", event => {
  if (!event.target.closest(".notifications-wrap") && !notificationPanel.hidden) {
    notificationPanel.hidden = true;
    renderNotifications();
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !notificationPanel.hidden) {
    notificationPanel.hidden = true;
    renderNotifications();
  }
});
$("addAnimalButton").addEventListener("click", () => openEditor());
$("addAnimalMobile").addEventListener("click", () => openEditor());
animalList.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  if (button.dataset.action === "add") return openEditor();
  if (!isAdmin) return;
  const animal = schedule[selectedDay].animals.find(item => item.id === button.dataset.id);
  if (button.dataset.action === "edit" && animal) return openEditor(animal);
  if (button.dataset.action === "delete" && animal && window.confirm(`${t("deleteConfirm")} “${animal.name}” — ${dayName(selectedDay)}?`)) {
    schedule[selectedDay].animals = schedule[selectedDay].animals.filter(item => item.id !== animal.id);
    void saveSchedule(t("deleted"), {
      type: "deleted", name: animal.name, day: selectedDay, meal: selectedMeal
    });
  }
});
$("addFoodButton").addEventListener("click", () => addFoodRow());
foodRows.addEventListener("click", event => {
  if (event.target.matches(".food-remove")) {
    event.target.closest(".food-row").remove();
    if (!foodRows.children.length) addFoodRow();
  }
});
$("closeDialogButton").addEventListener("click", () => dialog.close());
$("cancelDialogButton").addEventListener("click", () => dialog.close());
$("closeLoginButton").addEventListener("click", () => {
  setPasswordVisibility(false);
  loginDialog.close();
});
$("cancelLoginButton").addEventListener("click", () => {
  setPasswordVisibility(false);
  loginDialog.close();
});
passwordToggle.addEventListener("click", () => setPasswordVisibility(passwordInput.type === "password"));
animalForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!isAdmin || isSaving || !animalForm.reportValidity()) return;
  const animalNameInput = $("animalName");
  const name = editorNameValue(animalNameInput);
  const limit = Number($("dailyLimit").value);
  const rows = [...foodRows.querySelectorAll(".food-row")];
  const items = rows.map(row => {
    const nameInput = row.querySelector(".food-name");
    return {
      id: newId(),
      name: editorNameValue(nameInput),
      translations: editorNameTranslations(nameInput),
      qty: Number(row.querySelector(".food-qty-input").value),
      unit: row.querySelector(".food-unit").value
    };
  }).filter(item => item.name && Number.isFinite(item.qty) && item.qty > 0);
  if (!name || !Number.isInteger(limit) || limit < 1) {
    showToast(t("invalidAnimal"));
    return;
  }
  if (rows.some(row => {
    const foodName = row.querySelector(".food-name").value.trim();
    const quantity = row.querySelector(".food-qty-input").value;
    return (foodName && (!quantity || Number(quantity) <= 0)) || (!foodName && quantity);
  })) {
    showToast(t("invalidFood"));
    return;
  }
  isSaving = true;
  projectSelect.disabled = true;
  $("saveButton").disabled = true;
  try {
    const translationResult = await translateNamesForStorage([
      { name, group: "animalNames", translations: editorNameTranslations(animalNameInput) },
      ...items.map(item => ({ name: item.name, group: "foodNames", translations: item.translations }))
    ]);
    const animalTranslations = translationResult.translations[0];
    items.forEach((item, index) => {
      item.translations = translationResult.translations[index + 1];
    });
    const wasEditing = Boolean(editingAnimalId);
    const dayAnimals = schedule[selectedDay].animals;
    if (editingAnimalId) {
      const index = dayAnimals.findIndex(animal => animal.id === editingAnimalId);
      if (index !== -1) dayAnimals[index] = { ...dayAnimals[index], name, translations: animalTranslations, limit, items };
    } else {
      dayAnimals.push({ id: newId(), name, translations: animalTranslations, limit, items });
    }
    dialog.close();
    await saveSchedule(translationResult.incomplete
      ? t("savedTranslationWarning")
      : wasEditing ? t("saved") : t("added"), {
      type: wasEditing ? "updated" : "added", name, day: selectedDay, meal: selectedMeal
    });
  } catch (error) {
    console.error("Could not save the feeding routine:", error);
    showToast(t("saveError"));
  } finally {
    isSaving = false;
    projectSelect.disabled = false;
    $("saveButton").disabled = false;
  }
});

$("authButton").addEventListener("click", async () => {
  if (currentUser) {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Could not sign out the admin:", error);
      showToast(t("syncError"));
    }
    return;
  }
  if (databaseReady) {
    $("adminEmail").value = selectedProjectId === DEFAULT_PROJECT_ID ? firebaseConfig.adminEmail : "";
    loginDialog.showModal();
  }
});
$("closeCreateProjectButton").addEventListener("click", () => createProjectDialog.close());
$("cancelCreateProjectButton").addEventListener("click", () => createProjectDialog.close());
$("createProjectForm").addEventListener("submit", async event => {
  event.preventDefault();
  if (!isRootAdmin || !databaseReady || !secondaryAuth || !createUser || !cloudUpdate || !cloudPush) return;
  const projectName = $("newProjectName").value.trim();
  const email = $("newSubadminEmail").value.trim();
  const password = $("newSubadminPassword").value;
  if (!projectName || !email || password.length < 6) return;
  const submitButton = $("saveCreateProjectButton");
  submitButton.disabled = true;
  let newUser = null;
  let projectCreated = false;
  try {
    if (secondaryAuth.currentUser) await signOut(secondaryAuth);
    await setAuthPersistence(secondaryAuth, temporaryAuthPersistence);
    const credential = await createUser(secondaryAuth, email, password);
    newUser = credential.user;
    const projectId = cloudPush(projectsRef).key;
    if (!projectId) throw new Error("Could not allocate a project id");
    const updates = {
      [`projects/${projectId}/metadata`]: {
        name: projectName,
        createdAt: Date.now()
      },
      [`projects/${projectId}/feedingSchedule`]: makeSchedules(),
      [`projectMembers/${newUser.uid}/${projectId}`]: true
    };
    await cloudUpdate(databaseRootRef, updates);
    projectCreated = true;
    projectRecords = [
      ...projectRecords.filter(project => project.id !== projectId),
      { id: projectId, name: projectName }
    ];
    renderProjectOptions();
    createProjectDialog.close();
    $("createProjectForm").reset();
    selectProject(projectId);
    showToast(`Project created: ${projectName}`);
  } catch (error) {
    console.error("Could not create the project and sub-admin:", error);
    if (newUser && !projectCreated) {
      try {
        await deleteUser(newUser);
      } catch (cleanupError) {
        console.error("Could not remove the sub-admin account after project creation failed:", cleanupError);
      }
    }
    showToast("Could not create the project. Check the email, password, and Firebase permissions.");
  } finally {
    if (secondaryAuth?.currentUser) {
      try {
        await signOut(secondaryAuth);
      } catch (error) {
        console.error("Could not clear the temporary sub-admin session:", error);
      }
    }
    submitButton.disabled = false;
  }
});
$("loginForm").addEventListener("submit", async event => {
  event.preventDefault();
  if (!databaseReady) return;
  try {
    await setAuthPersistence(
      auth,
      $("rememberLogin").checked ? localAuthPersistence : sessionAuthPersistence
    );
    await signIn(auth, $("adminEmail").value.trim(), $("adminPassword").value);
    await offerBrowserPasswordSave();
    loginDialog.close();
    $("loginForm").reset();
    $("adminEmail").value = selectedProjectId === DEFAULT_PROJECT_ID ? firebaseConfig.adminEmail : "";
    setPasswordVisibility(false);
  } catch (error) {
    console.error("Admin sign-in failed:", error);
    showToast(t("loginError"));
  }
});

async function connectFirebase() {
  const requiredConfig = ["apiKey", "authDomain", "databaseURL", "projectId", "appId", "adminEmail"];
  if (!requiredConfig.every(key => firebaseConfig[key])) {
    setSyncMessage("syncDemo", true);
    updatePermissions();
    return;
  }
  try {
    const [appSdk, dbSdk, authSdk] = await Promise.all([
      import("firebase/app"),
      import("firebase/database"),
      import("firebase/auth")
    ]);
    databaseSdk = dbSdk;
    const config = {
      apiKey: firebaseConfig.apiKey,
      authDomain: firebaseConfig.authDomain,
      databaseURL: firebaseConfig.databaseURL,
      projectId: firebaseConfig.projectId,
      appId: firebaseConfig.appId
    };
    const app = appSdk.initializeApp(config);
    const creatorApp = appSdk.initializeApp(config, "subadmin-creator");
    const database = dbSdk.getDatabase(app);
    databaseInstance = database;
    auth = authSdk.getAuth(app);
    secondaryAuth = authSdk.getAuth(creatorApp);
    signIn = authSdk.signInWithEmailAndPassword;
    signOut = authSdk.signOut;
    createUser = authSdk.createUserWithEmailAndPassword;
    deleteUser = authSdk.deleteUser;
    setAuthPersistence = authSdk.setPersistence;
    localAuthPersistence = authSdk.browserLocalPersistence;
    sessionAuthPersistence = authSdk.browserSessionPersistence;
    temporaryAuthPersistence = authSdk.inMemoryPersistence;
    databaseRootRef = databaseSdk.ref(database);
    projectsRef = databaseSdk.ref(database, "projects");
    cloudUpdate = databaseSdk.update;
    cloudPush = databaseSdk.push;
    databaseReady = true;
    setSyncMessage("syncLoading");
    updatePermissions();
    databaseSdk.onValue(projectsRef, snapshot => {
      const loaded = [];
      snapshot.forEach(child => {
        const metadata = child.child("metadata").val();
        if (metadata && typeof metadata.name === "string" && metadata.name.trim()) {
          loaded.push({ id: child.key, name: metadata.name.trim() });
        }
      });
      projectRecords = loaded;
      projectsLoaded = true;
      renderProjectOptions();
    }, error => {
      console.error("Could not load the public project list:", error);
    });
    authSdk.onAuthStateChanged(auth, user => {
      currentUser = user;
      isRootAdmin = Boolean(user && user.email?.toLowerCase() === firebaseConfig.adminEmail.toLowerCase());
      isAdmin = false;
      updatePermissions();
      bindProjectData();
    });
    bindProjectData();
  } catch (error) {
    console.error("Could not initialize Firebase:", error);
    setSyncMessage(hasCachedSchedule ? "syncOffline" : "syncOfflineEmpty", !hasCachedSchedule);
    updatePermissions();
  }
}

function bindProjectData() {
  if (!databaseReady || !databaseSdk || !databaseRootRef) return;
  projectListeners.forEach(unsubscribe => unsubscribe());
  projectListeners = [];
  scheduleRef = databaseSdk.ref(databaseInstance, projectPath("feedingSchedule"));
  translationCacheRef = databaseSdk.ref(databaseInstance, projectPath("nameTranslations"));
  scheduleEventsRef = databaseSdk.ref(databaseInstance, projectPath("scheduleEvents"));
  let resolveTranslationCache;
  translationCacheReady = new Promise(resolve => {
    resolveTranslationCache = resolve;
  });
  projectListeners.push(databaseSdk.onValue(translationCacheRef, snapshot => {
    loadNameTranslationCache(snapshot.val());
    resolveTranslationCache();
    render();
  }, error => {
    console.error("Could not read the saved name translations:", error);
    resolveTranslationCache();
  }));
  projectListeners.push(databaseSdk.onValue(
    databaseSdk.query(scheduleEventsRef, databaseSdk.limitToLast(50)), snapshot => {
      const nextEvents = [];
      snapshot.forEach(child => {
        const value = child.val();
        if (!value || !["added", "updated", "deleted"].includes(value.type) ||
            typeof value.name !== "string" || value.name.length > 60 ||
            !Number.isInteger(value.day) || value.day < 0 || value.day > 6 ||
            !["morning", "afternoon"].includes(value.meal) ||
            !Number.isFinite(value.createdAt) || value.createdAt < 0 || value.createdAt >= 8640000000000000) return;
        nextEvents.push({ id: child.key, ...value });
      });
      const nextIds = new Set(nextEvents.map(event => event.id));
      if (!hasLoadedNotifications) {
        hasLoadedNotifications = true;
        lastNotificationTimestamp = Math.max(0, ...nextEvents.map(event => event.createdAt));
        if (!lastNotificationsReadAt) {
          lastNotificationsReadAt = lastNotificationTimestamp;
          try {
            localStorage.setItem(notificationReadKey(selectedProjectId), String(lastNotificationsReadAt));
          } catch (error) {
            console.error("Could not save the notification read state:", error);
          }
        }
      } else {
        const incoming = nextEvents.filter(event =>
          !knownNotificationIds.has(event.id) && event.createdAt > lastNotificationTimestamp);
        if (incoming.length) {
          const newest = incoming[incoming.length - 1];
          const action = t(`notification${newest.type[0].toUpperCase()}${newest.type.slice(1)}`);
          showToast(`${action}: ${localizedTerm("animalNames", newest.name)}`);
        }
        lastNotificationTimestamp = Math.max(lastNotificationTimestamp, ...nextEvents.map(event => event.createdAt));
      }
      notificationEvents = nextEvents.sort((left, right) => right.createdAt - left.createdAt);
      knownNotificationIds = nextIds;
      renderNotifications();
    }, error => {
      console.error("Could not read schedule change notifications:", error);
    })
  );
  projectListeners.push(databaseSdk.onValue(scheduleRef, snapshot => {
    const remoteSchedule = snapshot.val();
    hasSharedSchedule = remoteSchedule !== null;
    if (remoteSchedule !== null && !isValidSchedules(remoteSchedule)) {
      console.error("The shared feeding plan has an invalid format.");
      setSyncMessage("syncError", true);
      return;
    }
    schedules = remoteSchedule === null ? makeSchedules() : normalizeSchedules(remoteSchedule);
    schedule = schedules[selectedMeal];
    lastSyncedSchedule = clone(schedules);
    hasCachedSchedule = cacheSchedules(schedules) || hasCachedSchedule;
    render();
    setSyncMessage("syncReady");
    void copyMissingWeekdayRoutines();
  }, error => {
    console.error("Could not read the shared feeding plan:", error);
    if (error.code === "PERMISSION_DENIED") {
      setSyncMessage("syncPermissionError", true);
    } else {
      setSyncMessage(hasCachedSchedule ? "syncOffline" : "syncOfflineEmpty", !hasCachedSchedule);
    }
    $("syncMessage").textContent += ` (${String(error.code || "UNKNOWN").slice(0, 60)})`;
  }));
  if (selectedProjectId === DEFAULT_PROJECT_ID) {
    isAdmin = isRootAdmin;
    updatePermissions();
  } else if (currentUser) {
    isAdmin = false;
    updatePermissions();
    const membershipRef = databaseSdk.ref(databaseInstance, `projectMembers/${currentUser.uid}/${selectedProjectId}`);
    projectListeners.push(databaseSdk.onValue(membershipRef, snapshot => {
      isAdmin = snapshot.val() === true;
      updatePermissions();
      if (isAdmin) void copyMissingWeekdayRoutines();
    }, error => {
      isAdmin = false;
      console.error("Could not verify sub-admin project access:", error);
      updatePermissions();
    }));
  } else {
    isAdmin = false;
    updatePermissions();
  }
}

setLanguage(language);
void connectFirebase();
