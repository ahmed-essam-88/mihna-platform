export const locales = ['en', 'ar'];
export const defaultLocale = 'en';

export const dict = {
  en: {
    dir: 'ltr', brand: 'MIHNA', tagline: 'Trades you can learn by hand',
    fullName: 'احمد عصام محمد توفيق حسن',
    nav: { courses: 'Courses', about: 'About', admin: 'Instructor' },
    hero: { kicker: 'Plumbing, electrical, carpentry, cooling', title: 'Learn a trade that pays', sub: 'Short courses written the way the work is actually done: tools first, then the job step by step, then a question to check you got it. Enrol in a course and Ahmed confirms your place by hand.', cta: 'Browse the courses' },
    search: { label: 'Search courses', placeholder: 'Search by trade, task or level', button: 'Search' },
    filters: { all: 'All', categories: 'Trades', results: 'courses', resultsOne: 'course' },
    course: { lessons: 'lessons', minutes: 'min', start: 'Start the course', continue: 'Continue', curriculum: 'Curriculum', level: 'Level', free: 'Free', back: 'Back to courses', by: 'Instructor', includes: 'What is inside', enrol: 'Enrol in this course' },
    enroll: { title: 'Enrol in this course', intro: 'Fill this in, then send it to Ahmed on WhatsApp. Enrolling costs nothing here; any payment is a transfer and is confirmed by hand.', name: 'Full name', phone: 'Phone number', ref: 'Transfer reference (optional)', note: 'Anything we should know', pay: 'Payment is a transfer to 01203151804 (Vodafone Cash / InstaPay) and is confirmed by hand.', submit: 'Continue to WhatsApp', done: 'Send your details on WhatsApp', doneBody: 'Your name, phone and note are not saved on this site. They go to Ahmed privately on WhatsApp, with your enrolment number and the course.', number: 'Enrolment number', waBtn: 'Send the enrolment on WhatsApp', back: 'See the course page', privacy: 'Your name, phone and note stay in this browser and go to Ahmed on WhatsApp. The site records only the course, the time and the status.' },
    admin: { title: 'Instructor area', login: 'Sign in', email: 'Owner email', password: 'Password', enrolments: 'Enrolments', courses: 'Courses', newCourse: 'Add a course', newLesson: 'Add a lesson', course: 'Course', titleEn: 'Title (English)', titleAr: 'Title (Arabic)', descEn: 'Short description', bodyEn: 'Lesson text', minutes: 'Minutes', category: 'Trade', save: 'Save', empty: 'No enrolments yet.', pending: 'Pending', confirmed: 'Confirmed', markConfirmed: 'Mark confirmed', markPending: 'Mark pending', time: 'Time', status: 'Status' },
    lesson: { next: 'Next lesson', prev: 'Previous lesson', done: 'Mark as complete', completed: 'Completed', progress: 'Your progress', quiz: 'Check your understanding', submit: 'Check answers', score: 'Score', correct: 'Correct', wrong: 'Not quite', retry: 'Try again', back: 'Back to the course' },
    about: { title: 'About MIHNA', p1: 'MIHNA is a trades school: a catalogue you can search, course pages with a real curriculum, a lesson reader, and quizzes that score themselves.', p2: 'Your progress is kept in this browser. Enrolment is a manual step: you send your details to Ahmed on WhatsApp and he confirms your place. Any payment is a transfer, confirmed by hand.', built: 'Built and maintained by', contact: 'Contact and enrolment' },
    footer: { rights: 'All rights reserved', made: 'Built with Next.js and hosted free on Vercel.' },
  },
  ar: {
    dir: 'rtl', brand: 'مهنة', tagline: 'مهن تتعلمها بإيدك',
    fullName: 'احمد عصام محمد توفيق حسن',
    nav: { courses: 'الكورسات', about: 'عن مهنة', admin: 'المدرّب' },
    hero: { kicker: 'سباكة، كهرباء، نجارة، تكييف', title: 'اتعلم مهنة بتصرف', sub: 'كورسات قصيرة مكتوبة زي الشغل الحقيقي: العدة الأول، وبعدها الخطوات واحدة واحدة، وفي الآخر سؤال تتأكد إنك فهمت. سجّل في الكورس وأحمد يأكد مكانك بإيده.', cta: 'اتفرج على الكورسات' },
    search: { label: 'ابحث في الكورسات', placeholder: 'ابحث بالمهنة أو الشغلانة أو المستوى', button: 'بحث' },
    filters: { all: 'الكل', categories: 'المهن', results: 'كورس', resultsOne: 'كورس' },
    course: { lessons: 'درس', minutes: 'دقيقة', start: 'ابدأ الكورس', continue: 'كمل', curriculum: 'المنهج', level: 'المستوى', free: 'مجاني', back: 'رجوع للكورسات', by: 'المدرّب', includes: 'الكورس فيه إيه', enrol: 'سجّل في الكورس' },
    enroll: { title: 'سجّل في الكورس', intro: 'املا البيانات وبعدها ابعتها لأحمد على واتساب. التسجيل مجاني هنا، وأي دفع يكون تحويل ويتأكد يدويًا.', name: 'الاسم بالكامل', phone: 'رقم الموبايل', ref: 'رقم التحويل (اختياري)', note: 'أي حاجة محتاجين نعرفها', pay: 'الدفع تحويل على 01203151804 (فودافون كاش / إنستاباي) ويتأكد يدويًا.', submit: 'كمّل على واتساب', done: 'ابعت بياناتك على واتساب', doneBody: 'اسمك وتليفونك وملاحظتك مش بيتسجلوا على الموقع. بيتبعتوا لأحمد على واتساب مع رقم التسجيل والكورس.', number: 'رقم التسجيل', waBtn: 'ابعت التسجيل على واتساب', back: 'صفحة الكورس', privacy: 'اسمك وتليفونك وملاحظتك بيفضلوا في المتصفح وبيتبعتوا لأحمد على واتساب. الموقع بيسجل الكورس والوقت والحالة بس.' },
    admin: { title: 'منطقة المدرّب', login: 'دخول', email: 'إيميل المالك', password: 'كلمة السر', enrolments: 'التسجيلات', courses: 'الكورسات', newCourse: 'إضافة كورس', newLesson: 'إضافة درس', course: 'الكورس', titleEn: 'العنوان (إنجليزي)', titleAr: 'العنوان (عربي)', descEn: 'وصف قصير', bodyEn: 'نص الدرس', minutes: 'دقايق', category: 'المهنة', save: 'حفظ', empty: 'مفيش تسجيلات لسه.', pending: 'في الانتظار', confirmed: 'مؤكد', markConfirmed: 'تأكيد', markPending: 'إرجاع للانتظار', time: 'الوقت', status: 'الحالة' },
    lesson: { next: 'الدرس اللي بعده', prev: 'الدرس اللي قبله', done: 'علّم كمكتمل', completed: 'مكتمل', progress: 'تقدمك', quiz: 'اختبر فهمك', submit: 'صحّح الإجابات', score: 'النتيجة', correct: 'صح', wrong: 'مش مظبوط', retry: 'حاول تاني', back: 'رجوع للكورس' },
    about: { title: 'عن مهنة', p1: 'مهنة مدرسة حرف: كتالوج فيه بحث، صفحات كورسات بمنهج حقيقي، صفحة قراءة لكل درس، وكويزات بتصحح نفسها.', p2: 'تقدمك محفوظ في المتصفح. التسجيل خطوة يدوية: تبعت بياناتك لأحمد على واتساب وهو يأكد مكانك. وأي دفع يكون تحويل ويتأكد يدويًا.', built: 'من صنع', contact: 'التواصل والتسجيل' },
    footer: { rights: 'كل الحقوق محفوظة', made: 'مبني بـ Next.js ومستضاف مجانًا على Vercel.' },
  },
};

export const categories = [
  { id: 'plumbing', en: 'Plumbing', ar: 'سباكة' },
  { id: 'electrical', en: 'Electrical', ar: 'كهرباء' },
  { id: 'carpentry', en: 'Carpentry', ar: 'نجارة' },
  { id: 'cooling', en: 'Cooling', ar: 'تكييف وتبريد' },
];

export const t = (locale) => dict[locale] || dict.en;
export const catName = (id, locale) => { const c = categories.find((x) => x.id === id); return c ? c[locale] || c.en : id; };
