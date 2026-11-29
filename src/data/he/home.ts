import { en } from './en';

const WT = en('War Thunder');
const WTH = en('War Thunder Hacks');

export const homeSeoHe = {
  title: `צ'יטים ל-${WT} עם ${en('ESP')}, ${en('Aimbot')} ו-${en('Radar')}`,
  description: `${WTH} הוא צ'יט ל-${WT} עם ${en('ESP')}, ${en('Aimbot')}, ${en('Radar')} ו-${en('Wallhack')} שאפשר לכוון. בדקו פיצ'רים, תאימות ואיך מקבלים גישה לפני הקנייה.`,
};

export const websiteUpdateHe = {
  id: 'website-update',
  eyebrow: 'תחזוקה',
  h2: 'עדכון אחרון באתר',
  dateIso: '2026-11-29',
  dateLabel: '29 בנובמבר 2026',
  intro:
    'ההערה הזו מתעדת עדכון לאתר ולתיעוד שפורסם ב-29 בנובמבר 2026. מדובר בעמודים שאתם קוראים — לא בטענה שקליינט המשחק או הבילד של הצ\'יט השתנו בתאריך הזה.',
  bullets: [
    'יישרנו את ניסוח המוצר כך שפיצ\'רים, שלבי רכישה ותאימות ייקראו באופן עקבי יותר בכל העמוד.',
    'ריככנו ניסוחי שיווק חוזרים והסרנו ניסוח ב-FAQ שנועד רק לרדוף וריאציות חיפוש.',
    'החלפנו חותמות תאריך אוטומטיות בדף הסטטוס בהערות תחזוקה קבועות ועריכתיות.',
    'סקרנו כותרות, תיאורים ונתונים מובנים כדי שיתאימו לתוכן הנראה.',
    'יעדי הרכישה ופרמטרי המעקב נשארו ללא שינוי.',
  ],
  reviewNote:
    'אנחנו סוקרים את העמודים האלה כשניסוח המוצר, תהליך הסטטוס או מבנה האתר צריכים עדכון כנה. תאריכים באתר משתנים רק כשהטקסט שפורסם משתנה.',
  statusLinkLabel: 'בדקו סטטוס זיהוי נוכחי',
  statusHref: '/he/undetected/',
} as const;

export const homeHeroHe = {
  h1: `צ'יטים ל-${WT} – ${en('Aimbot')}, ${en('ESP')} ועוד`,
  sentences: [
    `כל מה שאתם צריכים ל-${WT} במקום אחד: ${en('ESP')}, ${en('Aimbot')} ו-${en('Radar')} שאפשר לכוון לפי הקרב. ${WTH} לא מזוהה כרגע.`,
    `אפשר לעשות סטרים ב-${en('Discord Live')}, ${en('TikTok Live')}, ${en('Kick')}, ${en('Twitch')} ו-${en('YouTube Live')} בלי שהתפריט יקפוץ על המסך.`,
  ],
  labels: ['יורד מיד', 'יש עדכונים', 'יש תמיכה'],
  primaryCta: 'קנו עכשיו',
  secondaryCta: "צפו בפיצ'רים",
} as const;

export const homeChromeHe = {
  benefitsEyebrow: 'בקצרה',
  benefitsHeading: 'למה משחקים עם זה',
  featuresEyebrow: "מה כלול?",
  featuresHeading: `פיצ'רים ל-${WT}`,
  featuresIntro: `אפשר להריץ כל פיצ'ר לבד. רוב האנשים משאירים ${en('ESP')} ו-${en('Radar')} דולקים, ומוסיפים ${en('Aimbot')} כשרוצים נעילה יותר חדה.`,
  whyEyebrow: 'בפועל',
  whyHeading: 'למה דווקא זה',
  startEyebrow: 'רכישה',
  startHeading: 'איך מתחילים',
  compatibilityEyebrow: 'על מה זה רץ',
  compatibilityHeading: 'תאימות',
  compatibilityCopy: `${WTH} רץ על ${WT} ב-${en('Windows PC')}, ${en('PlayStation')} ו-${en('Xbox')}. מקלדת, עכבר ושולטים. רישיון עדכני מול הקליינט הרשמי.`,
  compatibilityCaption: `תאימות ${WTH}`,
  faqEyebrow: 'שאלות',
  faqHeading: `שאלות על צ'יטים ל-${WT}`,
  faqIntro: `תשובות קצרות לפי מה שיש עכשיו. אם ה-${en('Patch')} של ${WT} חדש יותר ממה שהורדתם, כתבו לתמיכה עם המייל של ההזמנה.`,
  closeHeading: 'לרכישה',
  closeCopy: `רישיון אחד ל-${en('Aimbot')}, ${en('ESP')}, ${en('Radar')} ו-${en('Wallhack')}. לא מזוהה כרגע. בודקים סטטוס, ואז נכנסים לקרב.`,
  heroAlt: 'מפציץ כבד מעל העננים בשקיעה, עם פיצוץ רחוק באופק',
} as const;

export const benefitsHe = [
  {
    title: 'סטטוס לפני שנכנסים לקרב',
    body: `${WTH} מוצע כלא מזוהה, בלי באן ובטוח לקליינט החי. אחרי ${en('Patch')} בודקים את דף הסטטוס לפני קרב.`,
    href: '/he/undetected/',
    linkLabel: 'פתחו סטטוס זיהוי',
  },
  {
    title: "פיצ'רים שאפשר לכוון",
    body: `${en('ESP')}, ${en('Aimbot')} ו-${en('Radar')} לא חייבים לרוץ על מקסימום. מכבים, מצמצמים ${en('FOV')}, או משאירים רק ${en('Radar')} אם זה כל מה שצריך במשחק.`,
  },
  {
    title: `${en('Ground')}, ${en('Air')} וים`,
    body: `אותו רישיון לטנקים, מטוסים וספינות — ${en('Ground RB')}, ${en('Air RB')} וגם Naval. לא חבילה נפרדת לכל ${en('lineup')}.`,
  },
  {
    title: 'רישיון אחד, הכל בפנים',
    body: `הפיצ'רים מגיעים ביחד. קונים פעם אחת, ואחרי ההפעלה מדליקים מה שרוצים לקרב.`,
  },
] as const;

export const featureOverviewHe = [
  {
    id: 'esp',
    href: '#esp',
    name: 'ESP',
    title: `ESP ל-${WT}`,
    body: `${en('ESP')} ל-${WT} מציג מידע נוסף בזמן הקרב: טנקים ומטוסים דרך מחסה, עם טווח וסוג.`,
  },
  {
    id: 'aimbot',
    href: '#aimbot',
    name: 'Aimbot',
    title: `Aimbot ל-${WT}`,
    body: `${en('Aimbot')} שמסייע לכם להינעל על מטרות בצורה מהירה יותר. אפשר לכוון ${en('smoothing')}, ${en('FOV')} ואיזו מטרה קודם.`,
  },
  {
    id: 'radar',
    href: '#radar',
    name: 'Radar',
    title: `Radar ל-${WT}`,
    body: `${en('Radar')} ל-${WT} מראה מי סביבכם — גם באגפים ובגישה לנקודה, לא רק מה שיש מול הפנים.`,
  },
  {
    id: 'wallhack',
    href: '#features',
    name: 'Wallhack',
    title: 'Wallhack',
    body: `${en('Wallhack')} משאיר כלים מאחורי קירות, רכסים וענן מסומנים, כדי שמחסה לא יסתיר את הירי הבא.`,
  },
] as const;

export const featureDeepDivesHe = [
  {
    id: 'esp',
    eyebrow: en('ESP'),
    h2: `ESP ל-${WT}`,
    body: [
      `${en('ESP')} ל-${WT} מציג מידע נוסף בזמן הקרב. טנקים ומטוסים של האויב (וגם של הקבוצה שלכם) מסומנים דרך שטח, עשן ומבנים. רואים טווח, סוג כלי וכיוון — לא מנחשים מאחורי רכס.`,
      `ב-${en('Ground RB')} זה הכי מרגיש במפות עם רכסים וסמטאות, בין אם אתם ב-${en('Top Tier')} על ${en('Merkava')} או ב-${en('grind')} על ${en('Magach')} ב-${en('Tech Tree')} הישראלי. אפשר תוויות מלאות, או רק צללית אם רוצים פחות רעש על המסך.`,
    ],
  },
  {
    id: 'aimbot',
    eyebrow: en('Aimbot'),
    h2: `Aimbot ל-${WT}`,
    body: [
      `${en('Aimbot')} שמסייע לכם להינעל על מטרות בצורה מהירה יותר. זה לא נעילה שגונבת את העכבר. מגדירים ${en('smoothing')}, ${en('FOV')} ואיזו מטרה קודם, לפי התותח — כדי לפגוע איפה שהכלי יהיה, לא איפה שהיה.`,
      `${en('Air')} ו-${en('Ground')} לא אותו דבר. כווננו לפי מה שאתם יורים עכשיו, וכבו אם בא לכם משחק ידני. באוויר זה תופס גם על ${en('Kfir')} או ${en('F-16')}, לא רק על תותח טנק.`,
    ],
  },
  {
    id: 'radar',
    eyebrow: en('Radar'),
    h2: `Radar ל-${WT}`,
    body: [
      `${en('Radar')} ל-${WT} מראה מי סביבכם, כולל אגפים וגישות לנקודה שאי אפשר לראות מגוף ראשון. טוב לרוטציה, לא ליפול על ${en('spawn rush')}, ולהישאר עם תמונה אחרי ירי.`,
      `אפשר יחד עם ${en('ESP')} כשצריך גם מפה וגם סימון על כלי ספציפי. כל אחד יכול לרוץ לבד.`,
    ],
  },
] as const;

export const reasonsHe = [
  {
    title: 'בנוי סביב סטטוס חי',
    body: `סיכון זיהוי משתנה אחרי עדכון קליינט, ${en('BattlEye')} או ${en('Viking')}. דף הסטטוס הוא חלק מתהליך המוצר, לא סלוגן בקופה.`,
  },
  {
    title: "רישיון אחד, כל הפיצ'רים",
    body: `${en('ESP')}, ${en('Aimbot')}, ${en('Radar')} ו-${en('Wallhack')} מגיעים ביחד. לא קונים ${en('Radar')} ממקום אחד ו-${en('ESP')} מאחר, ואז אחרי ${en('Patch')} הם כבר לא מדברים.`,
  },
  {
    title: `מתעדכן אחרי ${en('Patch')}`,
    body: `כש-${en('Gaijin')} מוציאים ${en('Update')} ל-${WT}, יש ${en('rebuild')}. לא צריך לחפש ${en('injector')} בפורום כל יום שני.`,
  },
  {
    title: 'מסירה דיגיטלית אחרי תשלום',
    body: `הכל דיגיטלי. אחרי תשלום מקבלים רישיון למייל. אם משהו לא יושב עם הקליינט אחרי ${en('Patch')}, כותבים לתמיכה עם המייל של ההזמנה.`,
  },
] as const;

export const requirementsHe = [
  { label: 'פלטפורמה', value: `${en('Windows PC')}, ${en('PlayStation')} ו-${en('Xbox')}` },
  { label: 'משחק', value: `${WT} (קליינט רשמי)` },
  { label: 'מצבים', value: 'קרבות קרקע, אוויר וים' },
  { label: 'קלט', value: 'מקלדת, עכבר ושולטים' },
  { label: 'סטטוס', value: 'בודקים /he/undetected/ לפני קרב' },
] as const;

export const accessStepsHe = [
  {
    title: 'לרכישה',
    body: `לוחצים קנו עכשיו. רכישה אחת מכסה את הפיצ'רים שמופיעים בדף.`,
  },
  {
    title: 'מקבלים רישיון',
    body: `מגיע למייל. שומרים אותו — תמיכה צריכה אותו אם יש ${en('Patch')} חדש.`,
  },
  {
    title: 'מפעילים ונכנסים לקרב',
    body: `קודם ${WTH}, אחר כך ${WT}. מדליקים ${en('ESP')}, ${en('Aimbot')}, ${en('Radar')} או ${en('Wallhack')}. מה שלא צריך — משאירים כבוי.`,
  },
] as const;

export const faqsHe = [
  {
    question: `מה זה ${WTH}?`,
    answer: `${WTH} זה צ'יט ל-${WT} ל-${en('PC')} ולקונסולות. הכל בחבילה אחת: ${en('ESP')}, ${en('Aimbot')}, ${en('Radar')} ו-${en('Wallhack')} על הקליינט החי.`,
  },
  {
    question: `יש ${en('Aimbot')}, ${en('ESP')}, ${en('Radar')} ו-${en('Wallhack')}?`,
    answer: `כן. ארבעתם ברישיון. מדליקים מה שרוצים לכל משחק, לא קונים כל פיצ'ר בנפרד.`,
  },
  {
    question: `זה עובד ב-${en('Ground RB')} וב-${en('Air RB')}?`,
    answer: `כן. טנקים, מטוסים וספינות — אותו רישיון. לא בנוי רק ל-${en('lineup')} אחד.`,
  },
  {
    question: 'איך מתייחסים לסטטוס הזיהוי?',
    answer: `${WTH} מוצע כלא מזוהה, בלי באן ובטוח כשהסטטוס ירוק. רצים על הבילד העדכני, לפי מה שמגיע עם הרישיון, בודקים סטטוס אחרי ${en('Patch')}, ובלי לערבב כלים לא מוכרים.`,
  },
  {
    question: 'על מה זה רץ?',
    answer: `${en('Windows PC')}, ${en('PlayStation')} ו-${en('Xbox')}, על הקליינט הרשמי של ${WT}. מקלדת, עכבר ושולטים.`,
  },
  {
    question: 'איך קונים?',
    answer: `קנו עכשיו, משלמים, ומקבלים רישיון למייל. אחר כך מפעילים ${WTH} ונכנסים ל-${WT}.`,
  },
];
