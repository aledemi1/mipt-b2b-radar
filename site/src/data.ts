export type Period = "30" | "90" | "365";
export type Tone = "bad" | "warn" | "good" | "neutral" | "dim";
export type Flag = "left" | "dms" | "court";
export type PageId = "overview" | "claims" | "competitors" | "clinics" | "churn" | "doctors";

export const nav: { id: PageId; href: string; label: string }[] = [
  { id: "overview", href: "#/overview", label: "Обзор" },
  { id: "claims", href: "#/claims", label: "Претензии" },
  { id: "competitors", href: "#/competitors", label: "Конкуренты" },
  { id: "clinics", href: "#/clinics", label: "Все клиники" },
  { id: "churn", href: "#/churn", label: "Ушедшие пациенты" },
  { id: "doctors", href: "#/doctors", label: "Врачи" },
];

export const periods: { id: Period; label: string }[] = [
  { id: "30", label: "30 дней" },
  { id: "90", label: "90 дней" },
  { id: "365", label: "Год" },
];

export function fmt(n: number) {
  return new Intl.NumberFormat("ru-RU").format(n);
}

export function num(n: number, digits = 1) {
  return n.toFixed(digits).replace(".", ",");
}

export function withinPeriod(daysAgo: number, period: Period) {
  return daysAgo <= Number(period);
}

export function monthActive(index: number, period: Period) {
  if (period === "365") return true;
  if (period === "90") return index >= 9;
  return index === 11;
}

export function gapTone(you: number, market: number): { label: string; tone: Tone } {
  const delta = you - market;
  if (delta >= 3) return { label: "Хуже рынка", tone: "bad" };
  if (delta >= 1) return { label: "Выше рынка", tone: "warn" };
  if (delta <= -2) return { label: "Сильная сторона", tone: "good" };
  return { label: "Как рынок", tone: "neutral" };
}

export function mult(you: number, market: number) {
  return `${(you / market).toFixed(1).replace(".", ",")}×`;
}

export function indexTone(index: number | null): { label: string; tone: Tone } {
  if (index == null) return { label: "мало данных", tone: "dim" };
  const label = `${num(index)}×`;
  if (index >= 1.3) return { label, tone: "bad" };
  if (index <= 0.8) return { label, tone: "good" };
  return { label, tone: "neutral" };
}

export function indexPos(index: number) {
  const pos = index <= 1 ? ((index - 0.5) / 0.5) * 0.5 : 0.5 + (index - 1) * 0.5;
  return Math.min(1, Math.max(0, pos));
}

export function periodCopy(period: Period) {
  if (period === "30") {
    return {
      phrase: "последние 30 дней",
      claimLabel: "30 дней",
      claims: 96,
      prevPhrase: "81 за прошлые 30 дней",
      delta: "+19%",
      left: 11,
      leftNote: "из 39 за всё время · чаще Зуб.ру (3) и Ami Clinic (2)",
    };
  }
  if (period === "365") {
    return {
      phrase: "последний год",
      claimLabel: "год",
      claims: 980,
      prevPhrase: "904 за прошлый год",
      delta: "+8%",
      left: 39,
      leftNote: "все известные случаи за год · чаще Зуб.ру (9) и Ami Clinic (6)",
    };
  }
  return {
    phrase: "последние 90 дней",
    claimLabel: "90 дней",
    claims: 287,
    prevPhrase: "256 за прошлые 90 дней",
    delta: "+12%",
    left: 39,
    leftNote: "чаще всего — в Зуб.ру (9) и Ami Clinic (6)",
  };
}

export const flagMeta: Record<Flag, { label: string; tone: Tone }> = {
  left: { label: "Ушёл", tone: "bad" },
  dms: { label: "ДМС", tone: "neutral" },
  court: { label: "Суд", tone: "warn" },
};

export type Review = {
  date: string;
  daysAgo: number;
  stars: number;
  category: string;
  quote: string;
  doctor: string | null;
  flags: Flag[];
};

export const priorities = [
  {
    n: 1,
    name: "Навязчивые звонки и спам",
    you: 11,
    market: 2,
    abs: 141,
    quote:
      "сливают номера телефонов клиентов, на утро валятся звонки с предложением стоматологических услуг",
    meta: "★1 · 11 сен",
    action: "Проверить передачу базы колл-центру и партнёрам; ввести согласие на звонки в анкете",
  },
  {
    n: 2,
    name: "Навязывание лечения",
    you: 11,
    market: 8,
    abs: 133,
    quote: "выкатывают ценник на пол миллиона, и ни одной строчки с такими цифрами нет",
    meta: "★2 · 8 сен",
    action: "Разделять план на «необходимо» и «рекомендовано», выдавать смету письменно",
  },
  {
    n: 3,
    name: "Цена выше озвученной",
    you: 6,
    market: 3,
    abs: 74,
    quote: "По телефону сказали, имплантат будет стоить 60 тыс. В итоге врач насчитала 119–128 тыс",
    meta: "★1 · 9 сен · пациент ушёл",
    action: "Скрипт администратора: называть вилку «от — до» и что в неё входит",
  },
];

export function actionFor(category: string) {
  return priorities.find((item) => item.name === category)?.action ?? null;
}

export const strengths = [
  { name: "Впечатление некомпетентности врача", you: 1, market: 5, abs: 12 },
  { name: "Неверный диагноз", you: 3, market: 5, abs: 37 },
];

export const praise = [
  { name: "Врач хороший", n: 82 },
  { name: "Сервис", n: 40 },
  { name: "Оборудование", n: 24 },
];

export const signals = [
  {
    kind: "Всплеск темы",
    tone: "bad" as Tone,
    when: "с 12 авг",
    title: "Навязчивые звонки: 23 претензии за 30 дней против 9 месяцем раньше",
    desc: "В 6 отзывах пациенты пишут, что звонки начались наутро после первого визита",
    link: "Открыть претензии",
    href: "#/claims",
  },
  {
    kind: "Врач",
    tone: "warn" as Tone,
    when: "III квартал",
    title: "Абрамян Г. Р.: претензий 11 за квартал, было 3",
    desc: "13 из 24 претензий — цена выше озвученной. Похвал 9",
    link: "Карточка врача",
    href: "#/doctors?id=abramyan",
  },
  {
    kind: "Юридический риск",
    tone: "warn" as Tone,
    when: "всё время",
    title: "25 отзывов с угрозой суда или жалобы в Росздравнадзор",
    desc: "4 за последние 90 дней, все — про брак и переделку",
    link: "Показать отзывы с судом",
    href: "#/claims?flag=court",
  },
];

export const categories: { name: string; you: number; market: number; abs: number; minor?: boolean }[] = [
  { name: "Навязчивые звонки и спам", you: 11, market: 2, abs: 141 },
  { name: "Навязывание лечения", you: 11, market: 8, abs: 133 },
  { name: "Цена выше озвученной", you: 6, market: 3, abs: 74 },
  { name: "Задержка приёма", you: 5, market: 6, abs: 68 },
  { name: "Брак и переделка", you: 5, market: 6, abs: 61 },
  { name: "Грубость администратора", you: 4, market: 5, abs: 55 },
  { name: "ДМС «не страховой случай»", you: 4, market: 4, abs: 49 },
  { name: "Невозможно дозвониться", you: 4, market: 3, abs: 44 },
  { name: "Боль во время лечения", you: 3, market: 4, abs: 42 },
  { name: "Неверный диагноз", you: 3, market: 5, abs: 37 },
  { name: "Отказ вернуть деньги", you: 2, market: 2, abs: 31 },
  { name: "Впечатление некомпетентности врача", you: 1, market: 5, abs: 12 },
  { name: "Долгая запись", you: 2, market: 2, abs: 24, minor: true },
  { name: "Качество анестезии", you: 2, market: 3, abs: 22, minor: true },
  { name: "Нет парковки", you: 1, market: 2, abs: 14, minor: true },
  { name: "Грязь в холле", you: 1, market: 1, abs: 11, minor: true },
];

export const categoryGroup: Record<string, string> = {
  "Навязчивые звонки и спам": "Коммуникация",
  "Грубость администратора": "Коммуникация",
  "Невозможно дозвониться": "Коммуникация",
  "Навязывание лечения": "Коммуникация",
  "Цена выше озвученной": "Деньги",
  "Отказ вернуть деньги": "Деньги",
  "ДМС «не страховой случай»": "Деньги",
  "Брак и переделка": "Лечение",
  "Боль во время лечения": "Лечение",
  "Неверный диагноз": "Лечение",
  "Впечатление некомпетентности врача": "Лечение",
  "Качество анестезии": "Лечение",
  "Задержка приёма": "Организация",
  "Долгая запись": "Организация",
  "Нет парковки": "Организация",
  "Грязь в холле": "Организация",
};

export const groups = [
  { name: "Коммуникация", pct: 38, abs: 471, market: 29, color: "#4F46E5" },
  { name: "Деньги", pct: 22, abs: 274, market: 20, color: "#8B85F0" },
  { name: "Лечение", pct: 21, abs: 262, market: 31, color: "#BDB9F7" },
  { name: "Организация", pct: 19, abs: 239, market: 20, color: "#DEDCFB" },
];

export const stars = [
  { star: 1, reviews: 308, claims: 902 },
  { star: 2, reviews: 71, claims: 189 },
  { star: 3, reviews: 100, claims: 155 },
];

export const claims: Review[] = [
  {
    date: "11 сен",
    daysAgo: 1,
    stars: 1,
    category: "Навязчивые звонки и спам",
    quote: "сливают номера телефонов клиентов, на утро валятся звонки с предложением стоматологических услуг",
    doctor: null,
    flags: [],
  },
  {
    date: "9 сен",
    daysAgo: 3,
    stars: 1,
    category: "Цена выше озвученной",
    quote: "По телефону сказали, имплантат будет стоить 60 тыс. В итоге врач насчитала 119–128 тыс",
    doctor: "Абрамян Г. Р.",
    flags: ["left"],
  },
  {
    date: "8 сен",
    daysAgo: 4,
    stars: 2,
    category: "Навязывание лечения",
    quote: "выкатывают ценник на пол миллиона, и ни одной строчки с такими цифрами нет",
    doctor: "Абрамян Г. Р.",
    flags: [],
  },
  {
    date: "6 сен",
    daysAgo: 6,
    stars: 1,
    category: "ДМС «не страховой случай»",
    quote: "по полису обещали лечение, на месте сказали что кариес не страховой случай и предложили платно",
    doctor: null,
    flags: ["dms"],
  },
  {
    date: "5 сен",
    daysAgo: 7,
    stars: 1,
    category: "Брак и переделка",
    quote: "коронка слетела через три недели, переделывать предлагают за полную стоимость",
    doctor: "Лебедев М. И.",
    flags: ["court"],
  },
  {
    date: "3 сен",
    daysAgo: 9,
    stars: 3,
    category: "Задержка приёма",
    quote: "ждала 40 минут при записи на время, извинений не последовало",
    doctor: "Новикова Т. П.",
    flags: [],
  },
  {
    date: "1 сен",
    daysAgo: 11,
    stars: 1,
    category: "Навязчивые звонки и спам",
    quote: "после одной консультации звонят каждую неделю, просьбы не звонить игнорируют",
    doctor: null,
    flags: ["left"],
  },
  {
    date: "22 авг",
    daysAgo: 21,
    stars: 1,
    category: "Навязывание лечения",
    quote: "насчитали восемь пломб, в другой клинике нашли две",
    doctor: "Гусейнов Р. Ф.",
    flags: ["left"],
  },
  {
    date: "18 авг",
    daysAgo: 25,
    stars: 2,
    category: "Боль во время лечения",
    quote: "обезболивание не взялось, врач продолжил и сказал потерпеть",
    doctor: "Ким Д. А.",
    flags: [],
  },
  {
    date: "15 авг",
    daysAgo: 28,
    stars: 1,
    category: "Неверный диагноз",
    quote: "поставили пульпит, в Ami сказали что нерв живой и просто заменили пломбу",
    doctor: "Орлова И. Н.",
    flags: ["left"],
  },
  {
    date: "3 авг",
    daysAgo: 40,
    stars: 1,
    category: "Брак и переделка",
    quote: "коронку переделывали дважды, третий раз пошёл к другим и всё встало с первого раза",
    doctor: "Лебедев М. И.",
    flags: ["left", "court"],
  },
  {
    date: "28 июл",
    daysAgo: 46,
    stars: 2,
    category: "Грубость администратора",
    quote: "администратор разговаривала так, будто я мешаю. Записалась в Все свои, разница огромная",
    doctor: null,
    flags: ["left"],
  },
];

export const months = [
  { label: "окт", you: 2.6, market: 2.7 },
  { label: "ноя", you: 2.4, market: 2.6 },
  { label: "дек", you: 2.5, market: 2.6 },
  { label: "янв", you: 2.3, market: 2.5 },
  { label: "фев", you: 2.6, market: 2.6 },
  { label: "мар", you: 2.7, market: 2.6 },
  { label: "апр", you: 2.5, market: 2.6 },
  { label: "май", you: 2.8, market: 2.7 },
  { label: "июн", you: 2.9, market: 2.6 },
  { label: "июл", you: 3.0, market: 2.6 },
  { label: "авг", you: 3.2, market: 2.7 },
  { label: "сен", you: 3.4, market: 2.6 },
];

export type Clinic = {
  name: string;
  address: string;
  km: number;
  rating: number;
  marks: number;
  oneStar: number;
  negative: number;
  perReview: number | null;
  pain: string | null;
  painDetail: string;
  left: number;
  index: number | null;
  you?: boolean;
};

export const clinics: Clinic[] = [
  { name: "Имплант Сити", address: "Марксистская ул., 5", km: 0, rating: 5, marks: 4686, oneStar: 308, negative: 479, perReview: 2.6, pain: "Навязчивые звонки", painDetail: "11% (141 из 1 246)", left: 39, index: 1, you: true },
  { name: "Ami Clinic", address: "Таганская ул., 24", km: 0.4, rating: 5, marks: 2940, oneStar: 69, negative: 201, perReview: 2.9, pain: "Навязчивые звонки", painDetail: "27% (54 из 201)", left: 8, index: 1.1 },
  { name: "Все свои", address: "Воронцовская ул., 8", km: 0.5, rating: 5, marks: 2110, oneStar: 40, negative: 118, perReview: 2.7, pain: "Навязывание лечения", painDetail: "16% (19 из 118)", left: 4, index: 1 },
  { name: "Зуб.ру", address: "Б. Коммунистическая, 12", km: 0.3, rating: 4.7, marks: 1380, oneStar: 34, negative: 108, perReview: 2.3, pain: "ДМС «не страховой случай»", painDetail: "8% (9 из 108)", left: 6, index: 0.9 },
  { name: "Дента-Профи", address: "Нижегородская ул., 32", km: 1.4, rating: 4.9, marks: 1020, oneStar: 27, negative: 84, perReview: 3.1, pain: "Брак и переделка", painDetail: "14% (12 из 84)", left: 5, index: 1.2 },
  { name: "Профидент", address: "Абельмановская ул., 6", km: 1.1, rating: 4.8, marks: 870, oneStar: 22, negative: 61, perReview: 2.2, pain: "Задержка приёма", painDetail: "11% (7 из 61)", left: 2, index: 0.8 },
  { name: "Стоматология № 4", address: "Марксистская ул., 9", km: 0.2, rating: 4.7, marks: 612, oneStar: 11, negative: 43, perReview: 2.4, pain: "Неверный диагноз", painDetail: "18% (14 из 43)", left: 3, index: 0.9 },
  { name: "Лёгкая стоматология", address: "Таганская пл., 12", km: 0.5, rating: 5, marks: 540, oneStar: 10, negative: 32, perReview: 2.1, pain: "Навязывание лечения", painDetail: "9% (3 из 32)", left: 1, index: 0.8 },
  { name: "32 Дент", address: "Волгоградский пр., 17", km: 1.9, rating: 4.6, marks: 410, oneStar: 9, negative: 30, perReview: 2.5, pain: "Грубость администратора", painDetail: "13% (4 из 30)", left: 0, index: 1 },
  { name: "Смайл Клиник", address: "Рогожский Вал, 4", km: 1.3, rating: 4.9, marks: 260, oneStar: 4, negative: 9, perReview: null, pain: null, painDetail: "мало данных · 9 отзывов", left: 0, index: null },
  { name: "Дентал Арт", address: "Школьная ул., 21", km: 1.6, rating: 5, marks: 190, oneStar: 3, negative: 6, perReview: null, pain: null, painDetail: "мало данных · 6 отзывов", left: 0, index: null },
  { name: "Доктор Зуб", address: "Сергия Радонежского, 2", km: 1.8, rating: 4.8, marks: 48, oneStar: 0, negative: 0, perReview: null, pain: null, painDetail: "нет негативных отзывов", left: 0, index: null },
  { name: "Имплант Про", address: "Нижегородская ул., 2", km: 1.2, rating: 4.8, marks: 2100, oneStar: 55, negative: 160, perReview: 2.5, pain: "Навязчивые звонки", painDetail: "9% (14 из 160)", left: 6, index: 1 },
  { name: "НоваДент", address: "Волгоградский пр., 26", km: 2.1, rating: 4.4, marks: 1880, oneStar: 90, negative: 240, perReview: 3.4, pain: "Отказ вернуть деньги", painDetail: "10% (24 из 240)", left: 11, index: 1.3 },
  { name: "Стоматология на Таганке", address: "Народная ул., 11", km: 2.4, rating: 4.6, marks: 1500, oneStar: 48, negative: 140, perReview: 2.8, pain: "ДМС «не страховой случай»", painDetail: "9% (13 из 140)", left: 5, index: 1.1 },
  { name: "Клиника 24", address: "ул. Карла Маркса, 3", km: 2.8, rating: 4.3, marks: 2200, oneStar: 120, negative: 310, perReview: 3.6, pain: "Брак и переделка", painDetail: "15% (47 из 310)", left: 14, index: 1.4 },
  { name: "Белая линия", address: "Марксистская ул., 20", km: 1.6, rating: 4.6, marks: 980, oneStar: 41, negative: 120, perReview: 2.8, pain: "Навязывание лечения", painDetail: "13% (16 из 120)", left: 7, index: 1.1 },
  { name: "Семейный доктор", address: "Воронцовская ул., 15", km: 1.7, rating: 4.5, marks: 760, oneStar: 38, negative: 110, perReview: 3, pain: "Грубость администратора", painDetail: "12% (13 из 110)", left: 4, index: 1.2 },
  { name: "Дент Лайф", address: "Абельмановская ул., 19", km: 1.5, rating: 4.7, marks: 640, oneStar: 18, negative: 52, perReview: 2.2, pain: "Задержка приёма", painDetail: "8% (4 из 52)", left: 1, index: 0.8 },
  { name: "Дент-Элит", address: "Товарищеский пер., 8", km: 1.7, rating: 4.9, marks: 510, oneStar: 12, negative: 36, perReview: 2.3, pain: "Цена выше озвученной", painDetail: "8% (3 из 36)", left: 2, index: 0.9 },
  { name: "Ортодонт Центр", address: "Таганский ряд, 5", km: 1.9, rating: 5, marks: 430, oneStar: 8, negative: 22, perReview: 2, pain: "Боль во время лечения", painDetail: "14% (3 из 22)", left: 0, index: 0.8 },
  { name: "Улыбка", address: "Большие Каменщики, 4", km: 2.2, rating: 4.9, marks: 320, oneStar: 6, negative: 18, perReview: 1.9, pain: "Неверный диагноз", painDetail: "6% (1 из 18)", left: 1, index: 0.7 },
  { name: "Мастерская улыбок", address: "Рабочая ул., 30", km: 2.2, rating: 4.8, marks: 95, oneStar: 2, negative: 7, perReview: null, pain: null, painDetail: "мало данных · 7 отзывов", left: 0, index: null },
  { name: "Кабинет на Рабочей", address: "Рабочая ул., 8", km: 2.5, rating: 4.2, marks: 24, oneStar: 6, negative: 9, perReview: null, pain: "Грубость администратора", painDetail: "мало данных · 24 оценки", left: 1, index: null },
];

export const heatCategories = [
  "Навязчивые звонки и спам",
  "Навязывание лечения",
  "Цена выше озвученной",
  "ДМС «не страховой случай»",
  "Неверный диагноз",
  "Брак и переделка",
  "Задержка приёма",
  "Грубость администратора",
] as const;

export const heat: Record<string, Record<string, { pct: number | null; of: string }>> = {
  "Навязчивые звонки и спам": {
    "Имплант Сити": { pct: 11, of: "141" },
    "Стоматология № 4": { pct: 2, of: "1 из 43" },
    "Зуб.ру": { pct: 3, of: "3 из 108" },
    "Ami Clinic": { pct: 27, of: "54 из 201" },
    "Лёгкая стоматология": { pct: null, of: "2 из 32" },
    "Все свои": { pct: 5, of: "6 из 118" },
  },
  "Навязывание лечения": {
    "Имплант Сити": { pct: 11, of: "133" },
    "Стоматология № 4": { pct: 7, of: "3 из 43" },
    "Зуб.ру": { pct: 6, of: "6 из 108" },
    "Ami Clinic": { pct: 12, of: "24 из 201" },
    "Лёгкая стоматология": { pct: 9, of: "3 из 32" },
    "Все свои": { pct: 16, of: "19 из 118" },
  },
  "Цена выше озвученной": {
    "Имплант Сити": { pct: 6, of: "74" },
    "Стоматология № 4": { pct: 5, of: "2 из 43" },
    "Зуб.ру": { pct: 4, of: "4 из 108" },
    "Ami Clinic": { pct: 9, of: "18 из 201" },
    "Лёгкая стоматология": { pct: null, of: "1 из 32" },
    "Все свои": { pct: 7, of: "8 из 118" },
  },
  "ДМС «не страховой случай»": {
    "Имплант Сити": { pct: 4, of: "49" },
    "Стоматология № 4": { pct: null, of: "0 из 43" },
    "Зуб.ру": { pct: 8, of: "9 из 108" },
    "Ami Clinic": { pct: 2, of: "4 из 201" },
    "Лёгкая стоматология": { pct: null, of: "0 из 32" },
    "Все свои": { pct: 3, of: "4 из 118" },
  },
  "Неверный диагноз": {
    "Имплант Сити": { pct: 3, of: "37" },
    "Стоматология № 4": { pct: 18, of: "14 из 43" },
    "Зуб.ру": { pct: 6, of: "6 из 108" },
    "Ami Clinic": { pct: 4, of: "8 из 201" },
    "Лёгкая стоматология": { pct: null, of: "2 из 32" },
    "Все свои": { pct: 5, of: "6 из 118" },
  },
  "Брак и переделка": {
    "Имплант Сити": { pct: 5, of: "61" },
    "Стоматология № 4": { pct: 9, of: "4 из 43" },
    "Зуб.ру": { pct: 7, of: "8 из 108" },
    "Ami Clinic": { pct: 5, of: "10 из 201" },
    "Лёгкая стоматология": { pct: null, of: "1 из 32" },
    "Все свои": { pct: 6, of: "7 из 118" },
  },
  "Задержка приёма": {
    "Имплант Сити": { pct: 5, of: "68" },
    "Стоматология № 4": { pct: 7, of: "3 из 43" },
    "Зуб.ру": { pct: 10, of: "11 из 108" },
    "Ami Clinic": { pct: 4, of: "8 из 201" },
    "Лёгкая стоматология": { pct: null, of: "3 из 32" },
    "Все свои": { pct: 8, of: "9 из 118" },
  },
  "Грубость администратора": {
    "Имплант Сити": { pct: 4, of: "55" },
    "Стоматология № 4": { pct: null, of: "1 из 43" },
    "Зуб.ру": { pct: 6, of: "6 из 108" },
    "Ami Clinic": { pct: 3, of: "6 из 201" },
    "Лёгкая стоматология": { pct: null, of: "0 из 32" },
    "Все свои": { pct: 4, of: "5 из 118" },
  },
};

export function heatStyle(value: number | null) {
  if (value == null) return { background: "#F6F6F8", color: "#9A9DAB" };
  if (value < 4) return { background: "#F3F2FE", color: "#14151A" };
  if (value < 8) return { background: "#DEDCFB", color: "#14151A" };
  if (value < 14) return { background: "#B4AEF5", color: "#14151A" };
  if (value < 22) return { background: "#7C73EC", color: "#ffffff" };
  return { background: "#4F46E5", color: "#ffffff" };
}

export const cabinetClinics = [
  { id: "implant", name: "Имплант Сити" },
  { id: "stoma4", name: "Стоматология № 4" },
  { id: "zubru", name: "Зуб.ру" },
  { id: "ami", name: "Ami Clinic" },
  { id: "vse", name: "Все свои" },
  { id: "legkaya", name: "Лёгкая стоматология" },
] as const;

export type CabinetId = (typeof cabinetClinics)[number]["id"];

export function resolveClinic(id: string | null): CabinetId {
  return cabinetClinics.some((item) => item.id === id) ? (id as CabinetId) : "implant";
}

export function cabinetClinic(id: string | null) {
  const resolved = resolveClinic(id);
  const meta = cabinetClinics.find((item) => item.id === resolved) ?? cabinetClinics[0];
  const clinic = clinics.find((item) => item.name === meta.name) ?? clinics[0];
  return { id: meta.id, name: meta.name, clinic, home: meta.id === "implant" };
}

export function clinicTopics(name: string) {
  return heatCategories.map((category) => {
    const cell = heat[category]?.[name];
    const market = categories.find((item) => item.name === category)?.market ?? 0;
    return { name: category, you: cell?.pct ?? null, market, of: cell?.of ?? "" };
  });
}

export function withClinic(path: string, clinic: string, extra?: Record<string, string | null | undefined>) {
  const params = new URLSearchParams();
  if (clinic && clinic !== "implant") params.set("clinic", clinic);
  if (extra) {
    for (const [key, value] of Object.entries(extra)) {
      if (value) params.set(key, value);
    }
  }
  const clean = path.startsWith("#") ? path.slice(1) : path;
  const base = clean.split("?")[0] || "/";
  const query = params.toString();
  return `#${base}${query ? `?${query}` : ""}`;
}

export const offers: { clinic: string; dist: string; weak: string; pct: string; text: string; status: string; tone: Tone }[] = [
  { clinic: "Стоматология № 4", dist: "0,2 км", weak: "неверный диагноз", pct: "18% (14 из 43)", text: "Диагноз подтверждает второй врач. Бесплатно.", status: "Можно использовать · у вас 3%", tone: "good" },
  { clinic: "Зуб.ру", dist: "0,3 км", weak: "ДМС «не страховой случай»", pct: "8% (9 из 108)", text: "По ДМС лечим всё, что покрывает полис. Без «не страхового случая».", status: "Можно использовать · у вас 4%, как рынок", tone: "good" },
  { clinic: "Ami Clinic", dist: "0,4 км", weak: "навязчивые звонки", pct: "27% (54 из 201)", text: "Не звоним без вашего согласия. Никогда.", status: "Сначала исправьте: у вас 11%", tone: "warn" },
];

export const weaker = [
  { cat: "Навязчивые звонки и спам", you: "11% (141)", who: "Стоматология № 4", them: "2% (1 из 43)", note: "Сосед не звонит после визита; ваш главный разрыв с рынком" },
  { cat: "Навязывание лечения", you: "11% (133)", who: "Зуб.ру", them: "6% (6 из 108)", note: "В отзывах Зуб.ру хвалят «план без лишнего»" },
  { cat: "Цена выше озвученной", you: "6% (74)", who: "Зуб.ру", them: "4% (4 из 108)", note: "Разница 2 п.п. — на грани погрешности при 108 отзывах" },
  { cat: "Претензий на негативный отзыв", you: "2,6", who: "Лёгкая стоматология", them: "2,1", note: "Мало данных: 32 негативных отзыва, вывод предварительный" },
];

export function churnSnapshot(period: Period) {
  if (period === "30") {
    return {
      total: 11,
      share: "2% от негативных за 30 дней",
      market: "рынок 6% за всё время",
      namedClinic: 6,
      namedDoctor: 4,
      destinations: [
        { name: "Зуб.ру", n: 3 },
        { name: "Ami Clinic", n: 2 },
        { name: "Стоматология № 4", n: 1 },
        { name: "Клиника не названа", n: 5 },
      ],
      reasons: [
        { name: "Цена выше озвученной", n: 4 },
        { name: "Навязывание лечения", n: 3 },
        { name: "Неверный диагноз", n: 2 },
        { name: "Брак и переделка", n: 1 },
        { name: "Грубость администратора", n: 1 },
      ],
    };
  }
  return {
    total: 39,
    share: "8% от 479 негативных отзывов",
    market: "рынок 6%",
    namedClinic: 20,
    namedDoctor: 14,
    destinations: [
      { name: "Зуб.ру", n: 9 },
      { name: "Ami Clinic", n: 6 },
      { name: "Стоматология № 4", n: 3 },
      { name: "Клиника не названа", n: 19 },
      { name: "Другие", n: 2 },
    ],
    reasons: [
      { name: "Цена выше озвученной", n: 12 },
      { name: "Навязывание лечения", n: 9 },
      { name: "Неверный диагноз", n: 6 },
      { name: "Брак и переделка", n: 5 },
      { name: "Грубость администратора", n: 4 },
      { name: "Другое", n: 3 },
    ],
  };
}

export const churnCases: (Review & { to: string | null })[] = [
  { date: "9 сен", daysAgo: 3, stars: 1, category: "Цена выше озвученной", quote: "По телефону сказали, имплантат будет стоить 60 тыс. В итоге врач насчитала 119–128 тыс", doctor: "Абрамян Г. Р.", flags: ["left"], to: "Зуб.ру" },
  { date: "1 сен", daysAgo: 11, stars: 1, category: "Навязчивые звонки и спам", quote: "после одной консультации звонят каждую неделю, просьбы не звонить игнорируют. Лечусь теперь в другом месте", doctor: null, flags: ["left"], to: null },
  { date: "22 авг", daysAgo: 21, stars: 1, category: "Навязывание лечения", quote: "насчитали восемь пломб, в другой клинике нашли две. Туда и пошла", doctor: "Гусейнов Р. Ф.", flags: ["left"], to: "Стоматология № 4" },
  { date: "15 авг", daysAgo: 28, stars: 1, category: "Неверный диагноз", quote: "поставили пульпит, в Ami сказали что нерв живой и просто заменили пломбу", doctor: "Орлова И. Н.", flags: ["left"], to: "Ami Clinic" },
  { date: "3 авг", daysAgo: 40, stars: 1, category: "Брак и переделка", quote: "коронку переделывали дважды, третий раз пошёл к другим и всё встало с первого раза", doctor: "Лебедев М. И.", flags: ["left"], to: "Зуб.ру" },
  { date: "28 июл", daysAgo: 46, stars: 2, category: "Грубость администратора", quote: "администратор разговаривала так, будто я мешаю. Записалась в Все свои, разница огромная", doctor: null, flags: ["left"], to: "Все свои" },
];

export type DoctorStatus = "up" | "watch" | "strong" | "few";

export const doctorStatus: Record<DoctorStatus, { label: string; tone: Tone }> = {
  up: { label: "Растёт", tone: "bad" },
  watch: { label: "На контроле", tone: "warn" },
  strong: { label: "Сильная сторона", tone: "good" },
  few: { label: "Мало данных", tone: "dim" },
};

export type Doctor = {
  id: string;
  clinic: string;
  name: string;
  spec: string;
  praise: number;
  claims: number;
  quarters: [number, number, number, number];
  topics: string;
  status: DoctorStatus;
  action: string;
  quotes?: { quote: string; date: string; stars: number }[];
};

export const doctors: Doctor[] = [
  { id: "abramyan", clinic: "Имплант Сити", name: "Абрамян Г. Р.", spec: "Стоматолог-ортопед", praise: 9, claims: 24, quarters: [3, 4, 6, 11], topics: "Цена выше озвученной 13 · навязывание 7", status: "up", action: "Письменная смета до начала лечения, разбор 13 случаев с врачом и администратором" },
  { id: "sokolova", clinic: "Имплант Сити", name: "Соколова Е. В.", spec: "Терапевт", praise: 31, claims: 6, quarters: [2, 1, 2, 1], topics: "Задержка приёма 3", status: "strong", action: "Использовать в рекламе: чаще всего хвалят по имени" },
  { id: "kim", clinic: "Имплант Сити", name: "Ким Д. А.", spec: "Хирург-имплантолог", praise: 19, claims: 9, quarters: [1, 3, 2, 3], topics: "Боль во время лечения 4 · брак 3", status: "watch", action: "Разобрать 4 отзыва про боль: протокол анестезии и согласие пациента" },
  { id: "lebedev", clinic: "Имплант Сити", name: "Лебедев М. И.", spec: "Ортопед", praise: 8, claims: 21, quarters: [5, 6, 4, 6], topics: "Брак и переделка 14 · возврат денег 4", status: "watch", action: "Гарантия на коронку в договоре и отдельный разбор 14 переделок" },
  { id: "novikova", clinic: "Имплант Сити", name: "Новикова Т. П.", spec: "Терапевт", praise: 22, claims: 5, quarters: [2, 1, 1, 1], topics: "Задержка приёма 4", status: "strong", action: "Сдвинуть слоты на 10 минут: претензии почти только про ожидание" },
  { id: "guseynov", clinic: "Имплант Сити", name: "Гусейнов Р. Ф.", spec: "Терапевт", praise: 6, claims: 18, quarters: [3, 4, 5, 6], topics: "Навязывание лечения 12 · неверный диагноз 4", status: "up", action: "Второй врач подтверждает план лечения до оплаты" },
  { id: "orlova", clinic: "Имплант Сити", name: "Орлова И. Н.", spec: "Терапевт", praise: 14, claims: 8, quarters: [3, 2, 2, 1], topics: "Неверный диагноз 5", status: "watch", action: "Снимок до лечения пульпита — в карту, не на словах" },
  { id: "shevchenko", clinic: "Имплант Сити", name: "Шевченко П. А.", spec: "Ортодонт", praise: 3, claims: 2, quarters: [0, 1, 0, 1], topics: "—", status: "few", action: "Меньше 5 упоминаний — статус не присваиваем, ждём ещё квартал" },
  { id: "ahmedova", clinic: "Стоматология № 4", name: "Ахмедова Л. Р.", spec: "Терапевт", praise: 7, claims: 6, quarters: [2, 1, 2, 1], topics: "Неверный диагноз 4", status: "watch", action: "Снимок до лечения пульпита — в карту, не на словах", quotes: [{ quote: "Сказали пульпит, в соседней клинике нерв оказался живой.", date: "2 сен", stars: 1 }] },
  { id: "sorokin", clinic: "Стоматология № 4", name: "Сорокин И. П.", spec: "Хирург", praise: 4, claims: 9, quarters: [1, 2, 3, 3], topics: "Неверный диагноз 6", status: "up", action: "Второй врач смотрит снимок до того, как назвать диагноз", quotes: [{ quote: "Удалили зуб, который можно было лечить. Ушла туда, где перепроверили.", date: "18 авг", stars: 1 }] },
  { id: "volkova", clinic: "Стоматология № 4", name: "Волкова М. С.", spec: "Ортопед", praise: 11, claims: 2, quarters: [1, 0, 1, 0], topics: "Задержка приёма 2", status: "strong", action: "Можно ставить в рекламу: по имени хвалят чаще, чем жалуются", quotes: [{ quote: "Коронку объяснила по шагам, без сюрприза в конце.", date: "11 июл", stars: 5 }] },
  { id: "kuznetsova", clinic: "Зуб.ру", name: "Кузнецова О. Л.", spec: "Терапевт", praise: 18, claims: 5, quarters: [1, 2, 1, 1], topics: "ДМС «не страховой случай» 3", status: "strong", action: "В рекламе оставить «план без лишнего», по ДМС сверять полис до приёма", quotes: [{ quote: "По ДМС отказали уже в кресле, хотя полис покрывал лечение.", date: "6 сен", stars: 1 }] },
  { id: "ershov", clinic: "Зуб.ру", name: "Ершов Д. В.", spec: "Ортопед", praise: 6, claims: 14, quarters: [2, 3, 4, 5], topics: "Цена выше озвученной 8", status: "watch", action: "Письменная смета до начала ортопедии", quotes: [{ quote: "Назвали одну сумму, в договоре оказалась другая.", date: "20 авг", stars: 2 }] },
  { id: "panina", clinic: "Зуб.ру", name: "Панина Е. К.", spec: "Хирург", praise: 9, claims: 4, quarters: [1, 1, 1, 1], topics: "Задержка приёма 2", status: "watch", action: "Не ставить хирургию вплотную к следующему пациенту", quotes: [{ quote: "Ждала сорок минут, хотя запись была на конкретное время.", date: "9 авг", stars: 2 }] },
  { id: "martirosyan", clinic: "Ami Clinic", name: "Мартиросян А. В.", spec: "Хирург-имплантолог", praise: 27, claims: 4, quarters: [1, 1, 1, 1], topics: "Боль во время лечения 2", status: "strong", action: "Хвалят за объяснение и отсутствие боли — можно ставить в рекламу", quotes: [{ quote: "Объяснил каждый шаг, боли не было.", date: "4 сен", stars: 5 }] },
  { id: "gromova", clinic: "Ami Clinic", name: "Громова Н. И.", spec: "Терапевт", praise: 8, claims: 16, quarters: [3, 4, 4, 5], topics: "Навязчивые звонки 11", status: "up", action: "Просьбу не звонить писать в карточку, не в общую ленту", quotes: [{ quote: "После консультации звонят каждую неделю, хотя просила не надо.", date: "12 сен", stars: 1 }] },
  { id: "safin", clinic: "Ami Clinic", name: "Сафин Р. А.", spec: "Ортопед", praise: 12, claims: 7, quarters: [2, 1, 2, 2], topics: "Навязчивые звонки 4", status: "watch", action: "Звонок после сметы — только если пациент сам попросил", quotes: [{ quote: "Смету прислали, а на следующий день уже три звонка с уточнениями.", date: "27 авг", stars: 2 }] },
  { id: "belov", clinic: "Все свои", name: "Белов С. Н.", spec: "Ортопед", praise: 12, claims: 6, quarters: [1, 2, 1, 2], topics: "Навязывание лечения 4", status: "watch", action: "План делить на «нужно» и «можно потом» до оплаты", quotes: [{ quote: "Коронки хвалят, но в план добавили работы, о которых не говорили.", date: "19 авг", stars: 2 }] },
  { id: "ilina", clinic: "Все свои", name: "Ильина К. В.", spec: "Терапевт", praise: 20, claims: 3, quarters: [1, 1, 0, 1], topics: "Задержка приёма 2", status: "strong", action: "По имени хвалят чаще, чем жалуются", quotes: [{ quote: "Лечит спокойно и не предлагает лишнего.", date: "1 авг", stars: 5 }] },
  { id: "morozov", clinic: "Все свои", name: "Морозов А. П.", spec: "Хирург", praise: 5, claims: 11, quarters: [2, 2, 3, 4], topics: "Навязывание лечения 8", status: "up", action: "Второй врач подтверждает план удаления до оплаты", quotes: [{ quote: "Настаивали удалить зуб, который в другой клинике вылечили.", date: "14 сен", stars: 1 }] },
  { id: "demina", clinic: "Лёгкая стоматология", name: "Демина С. А.", spec: "Терапевт", praise: 9, claims: 2, quarters: [1, 0, 1, 0], topics: "Задержка приёма 1", status: "strong", action: "Мало претензий: можно упоминать в ответе соседу", quotes: [{ quote: "Пломбу поставили быстро и без лишних назначений.", date: "7 сен", stars: 5 }] },
  { id: "kravtsov", clinic: "Лёгкая стоматология", name: "Кравцов П. Л.", spec: "Ортопед", praise: 2, claims: 3, quarters: [1, 1, 0, 1], topics: "Навязывание лечения 2", status: "few", action: "Меньше 5 упоминаний — статус не присваиваем", quotes: [{ quote: "Предложили коронку там, где хватало пломбы. Ушла лечиться дальше.", date: "16 авг", stars: 1 }] },
  { id: "yusupova", clinic: "Лёгкая стоматология", name: "Юсупова А. М.", spec: "Терапевт", praise: 6, claims: 1, quarters: [0, 1, 0, 0], topics: "—", status: "strong", action: "Жалоб почти нет, похвал больше", quotes: [{ quote: "Всё объяснила до лечения, цена совпала со сметой.", date: "29 июл", stars: 5 }] },
];

export const quarters = ["IV '25", "I '26", "II '26", "III '26"];

export const rivalDoctors = [
  { name: "Мартиросян А. В.", clinic: "Ami Clinic", spec: "имплантолог", praise: 27, for: "без боли, объясняет" },
  { name: "Кузнецова О. Л.", clinic: "Зуб.ру", spec: "терапевт", praise: 18, for: "не навязывает лишнего" },
  { name: "Белов С. Н.", clinic: "Все свои", spec: "ортопед", praise: 12, for: "коронки «как свои»" },
  { name: "Ахмедова Л. Р.", clinic: "Стоматология № 4", spec: "терапевт", praise: 7, for: "внимательная" },
];

export function starColor(star: number) {
  return star <= 2 ? "#B91C1C" : "#B45309";
}

const bearingDeg: Record<string, number> = {
  "Стоматология № 4": 20,
  "Зуб.ру": 55,
  "Ami Clinic": 95,
  "Все свои": 200,
  "Лёгкая стоматология": 150,
  "Дента-Профи": 250,
  "Профидент": 310,
  "32 Дент": 8,
  "Смайл Клиник": 72,
  "Дентал Арт": 118,
  "Доктор Зуб": 168,
  "Имплант Про": 215,
  "НоваДент": 262,
  "Стоматология на Таганке": 305,
  "Клиника 24": 338,
  "Белая линия": 38,
  "Семейный доктор": 82,
  "Дент Лайф": 128,
  "Дент-Элит": 185,
  "Ортодонт Центр": 232,
  "Улыбка": 278,
  "Мастерская улыбок": 325,
  "Кабинет на Рабочей": 108,
};

function clinicPoint(clinic: Clinic) {
  const rad = ((bearingDeg[clinic.name] ?? 0) * Math.PI) / 180;
  return { x: Math.cos(rad) * clinic.km, y: Math.sin(rad) * clinic.km };
}

export function distanceKm(fromName: string, clinic: Clinic) {
  if (clinic.name === fromName) return 0;
  const origin = clinics.find((item) => item.name === fromName);
  if (!origin) return clinic.km;
  const a = clinicPoint(origin);
  const b = clinicPoint(clinic);
  return Math.round(Math.hypot(b.x - a.x, b.y - a.y) * 10) / 10;
}

export function distLabel(km: number) {
  if (km === 0) return "0 км";
  return `${num(km)} км`;
}

type ChurnView = {
  total: number;
  share: string;
  market: string;
  namedClinic: number;
  namedDoctor: number;
  destinations: { name: string; n: number }[];
  reasons: { name: string; n: number }[];
  cases: (Review & { to: string | null })[];
};

const otherChurn: Record<string, ChurnView> = {
  "Зуб.ру": {
    total: 6,
    share: "6% от 108 негативных отзывов",
    market: "рынок 6%",
    namedClinic: 4,
    namedDoctor: 3,
    destinations: [
      { name: "Имплант Сити", n: 2 },
      { name: "Ami Clinic", n: 1 },
      { name: "Стоматология № 4", n: 1 },
      { name: "Клиника не названа", n: 2 },
    ],
    reasons: [
      { name: "ДМС «не страховой случай»", n: 3 },
      { name: "Цена выше озвученной", n: 2 },
      { name: "Задержка приёма", n: 1 },
    ],
    cases: [
      { date: "6 сен", daysAgo: 6, stars: 1, category: "ДМС «не страховой случай»", quote: "По ДМС отказали уже в кресле, хотя полис покрывал лечение. Долечилась в Имплант Сити.", doctor: "Кузнецова О. Л.", flags: ["left", "dms"], to: "Имплант Сити" },
      { date: "20 авг", daysAgo: 23, stars: 2, category: "Цена выше озвученной", quote: "Назвали одну сумму, в договоре оказалась другая. Ушла в Ami.", doctor: "Ершов Д. В.", flags: ["left"], to: "Ami Clinic" },
      { date: "9 авг", daysAgo: 34, stars: 2, category: "Задержка приёма", quote: "Ждала сорок минут и записалась к другим на Марксистской.", doctor: "Панина Е. К.", flags: ["left"], to: "Стоматология № 4" },
      { date: "2 авг", daysAgo: 41, stars: 1, category: "ДМС «не страховой случай»", quote: "Сказали «не страховой случай» и предложили платную замену. Клинику не назвала.", doctor: null, flags: ["left", "dms"], to: null },
    ],
  },
  "Стоматология № 4": {
    total: 3,
    share: "7% от 43 негативных отзывов",
    market: "рынок 6%",
    namedClinic: 2,
    namedDoctor: 2,
    destinations: [
      { name: "Зуб.ру", n: 1 },
      { name: "Имплант Сити", n: 1 },
      { name: "Клиника не названа", n: 1 },
    ],
    reasons: [
      { name: "Неверный диагноз", n: 2 },
      { name: "Брак и переделка", n: 1 },
    ],
    cases: [
      { date: "2 сен", daysAgo: 10, stars: 1, category: "Неверный диагноз", quote: "Сказали пульпит, в Имплант Сити нерв оказался живой.", doctor: "Ахмедова Л. Р.", flags: ["left"], to: "Имплант Сити" },
      { date: "18 авг", daysAgo: 25, stars: 1, category: "Неверный диагноз", quote: "Удалили зуб, который можно было лечить. Перелечилась в Зуб.ру.", doctor: "Сорокин И. П.", flags: ["left"], to: "Зуб.ру" },
      { date: "5 авг", daysAgo: 38, stars: 2, category: "Брак и переделка", quote: "Пломба выпала через неделю. Куда ушла, не написала.", doctor: null, flags: ["left"], to: null },
    ],
  },
  "Ami Clinic": {
    total: 8,
    share: "4% от 201 негативного отзыва",
    market: "рынок 6%",
    namedClinic: 6,
    namedDoctor: 4,
    destinations: [
      { name: "Имплант Сити", n: 3 },
      { name: "Зуб.ру", n: 2 },
      { name: "Все свои", n: 1 },
      { name: "Клиника не названа", n: 2 },
    ],
    reasons: [
      { name: "Навязчивые звонки и спам", n: 5 },
      { name: "Навязывание лечения", n: 2 },
      { name: "Цена выше озвученной", n: 1 },
    ],
    cases: [
      { date: "12 сен", daysAgo: 4, stars: 1, category: "Навязчивые звонки и спам", quote: "После консультации звонят каждую неделю. Лечусь теперь в Имплант Сити.", doctor: "Громова Н. И.", flags: ["left"], to: "Имплант Сити" },
      { date: "27 авг", daysAgo: 16, stars: 2, category: "Навязчивые звонки и спам", quote: "Смету прислали, а на следующий день уже три звонка. Ушла в Зуб.ру.", doctor: "Сафин Р. А.", flags: ["left"], to: "Зуб.ру" },
      { date: "8 авг", daysAgo: 35, stars: 1, category: "Навязывание лечения", quote: "Добавили импланты, о которых на консультации не было речи. Долечилась во Все свои.", doctor: "Мартиросян А. В.", flags: ["left"], to: "Все свои" },
      { date: "21 июл", daysAgo: 53, stars: 1, category: "Навязчивые звонки и спам", quote: "Просила не звонить, звонки продолжились. Клинику не назвала.", doctor: null, flags: ["left"], to: null },
    ],
  },
  "Все свои": {
    total: 4,
    share: "3% от 118 негативных отзывов",
    market: "рынок 6%",
    namedClinic: 3,
    namedDoctor: 2,
    destinations: [
      { name: "Имплант Сити", n: 2 },
      { name: "Ami Clinic", n: 1 },
      { name: "Клиника не названа", n: 1 },
    ],
    reasons: [
      { name: "Навязывание лечения", n: 3 },
      { name: "Цена выше озвученной", n: 1 },
    ],
    cases: [
      { date: "14 сен", daysAgo: 2, stars: 1, category: "Навязывание лечения", quote: "Настаивали удалить зуб, который в Имплант Сити вылечили.", doctor: "Морозов А. П.", flags: ["left"], to: "Имплант Сити" },
      { date: "19 авг", daysAgo: 24, stars: 2, category: "Навязывание лечения", quote: "В план добавили работы, о которых не говорили. Ушла в Ami.", doctor: "Белов С. Н.", flags: ["left"], to: "Ami Clinic" },
      { date: "30 июл", daysAgo: 44, stars: 2, category: "Цена выше озвученной", quote: "Смета выросла уже после согласия. Куда ушла, не написала.", doctor: null, flags: ["left"], to: null },
    ],
  },
  "Лёгкая стоматология": {
    total: 1,
    share: "3% от 32 негативных отзывов",
    market: "рынок 6%",
    namedClinic: 1,
    namedDoctor: 1,
    destinations: [{ name: "Имплант Сити", n: 1 }],
    reasons: [{ name: "Навязывание лечения", n: 1 }],
    cases: [
      { date: "16 авг", daysAgo: 27, stars: 1, category: "Навязывание лечения", quote: "Предложили коронку там, где хватало пломбы. Долечилась в Имплант Сити.", doctor: "Кравцов П. Л.", flags: ["left"], to: "Имплант Сити" },
    ],
  },
};

export function churnView(name: string, period: Period): ChurnView {
  if (name === "Имплант Сити") return { ...churnSnapshot(period), cases: churnCases };
  return (
    otherChurn[name] ?? {
      total: 0,
      share: "в демо нет случаев",
      market: "рынок 6%",
      namedClinic: 0,
      namedDoctor: 0,
      destinations: [],
      reasons: [],
      cases: [],
    }
  );
}
