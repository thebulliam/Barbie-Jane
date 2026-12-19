// =====================================================================
//  BARBIE JANE — AQUÍ SE CAMBIA TODO EL CONTENIDO
//  Cada texto va en inglés (en) y ruso (ru).
//  Fotos y vídeos: cópialos en public/media/ y pon la ruta, p. ej. "media/foto1.jpg"
//  Si "src" está vacío se muestra un hueco decorativo.
// =====================================================================

export const config = {
  heroPhoto: '',           // p. ej. "media/hero.jpg" (vertical)
  aboutPhoto: '',
  nextShow: '2027-05-15',  // FECHA DE EJEMPLO. Déjala '' para ocultar la cuenta atrás
  // ENLACES DE EJEMPLO: sustituir por los reales
  email: 'hello@example.com',
  contacts: [
    { name: 'WhatsApp', url: 'https://wa.me/00000000000' },   // número con prefijo, sin + ni espacios
    { name: 'Instagram', url: 'https://instagram.com/' },
    { name: 'Telegram', url: 'https://t.me/' },
  ],
};

export const gallery = [
  { src: '', cat: 'stage', caption: { en: 'On stage', ru: 'На сцене' } },
  { src: '', cat: 'training', caption: { en: 'Leg day', ru: 'День ног' } },
  { src: '', cat: 'model', caption: { en: 'Editorial', ru: 'Фотосессия' } },
  { src: '', cat: 'backstage', caption: { en: 'Backstage', ru: 'За кулисами' } },
  { src: '', cat: 'stage', caption: { en: 'Posing', ru: 'Позирование' } },
  { src: '', cat: 'model', caption: { en: 'Fitness campaign', ru: 'Фитнес-кампания' } },
  { src: '', cat: 'training', caption: { en: 'Back workout', ru: 'Тренировка спины' } },
  { src: '', cat: 'model', caption: { en: 'Portrait', ru: 'Портрет' } },
];

// src: archivo .mp4 en public/media/  ·  youtube: enlace al vídeo
export const videos = [
  { src: '', youtube: '', title: { en: 'Posing routine', ru: 'Позировочная программа' } },
  { src: '', youtube: '', title: { en: 'Training day', ru: 'День тренировки' } },
  { src: '', youtube: '', title: { en: 'Behind the shoot', ru: 'Со съёмки' } },
];

export const portfolio = [
  { src: '', title: { en: 'Editorial', ru: 'Editorial' }, text: { en: 'Magazine-style stories and artistic shoots.', ru: 'Журнальные и художественные съёмки.' } },
  { src: '', title: { en: 'Sportswear', ru: 'Спортивная одежда' }, text: { en: 'Activewear campaigns and lookbooks.', ru: 'Рекламные кампании и лукбуки.' } },
  { src: '', title: { en: 'Beauty', ru: 'Бьюти' }, text: { en: 'Close-up, make-up and hair work.', ru: 'Крупные планы, макияж и причёски.' } },
  { src: '', title: { en: 'Events', ru: 'Мероприятия' }, text: { en: 'Brand ambassador and expo appearances.', ru: 'Амбассадор брендов и выставки.' } },
];

// Ficha de modelo: rellenar con sus datos reales
export const measurements = [
  { label: { en: 'Height', ru: 'Рост' }, value: '—' },
  { label: { en: 'Bust / Waist / Hips', ru: 'Грудь / талия / бёдра' }, value: '—' },
  { label: { en: 'Shoe size', ru: 'Размер обуви' }, value: '—' },
  { label: { en: 'Eyes', ru: 'Глаза' }, value: '—' },
  { label: { en: 'Hair', ru: 'Волосы' }, value: '—' },
];

// TRAYECTORIA DE EJEMPLO: sustituir por sus competiciones reales
export const timeline = [
  { year: '2024', title: { en: 'First competition', ru: 'Первые соревнования' }, text: { en: 'Name of the show and category.', ru: 'Название турнира и категория.' } },
  { year: '2025', title: { en: 'Regional stage', ru: 'Региональный уровень' }, text: { en: 'Placing and category.', ru: 'Место и категория.' } },
  { year: '2026', title: { en: 'Coaching certification', ru: 'Сертификация тренера' }, text: { en: 'Certificate and school.', ru: 'Сертификат и школа.' } },
];

// Si añades opiniones REALES aquí, la sección aparece sola.
// { name: 'Anna', text: { en: '...', ru: '...' } }
export const testimonials = [];

const ex = (en, ru, sets) => ({ name: { en, ru }, sets });

export const routines = [
  {
    level: { en: 'Beginner', ru: 'Новичок' },
    note: { en: '3 full-body days a week, one rest day between them.', ru: '3 тренировки на всё тело в неделю с днём отдыха между ними.' },
    days: [
      { name: { en: 'Day A', ru: 'День А' }, list: [ex('Goblet squat', 'Гоблет-приседания', '3 × 10'), ex('Lat pulldown', 'Тяга верхнего блока', '3 × 10'), ex('Dumbbell bench press', 'Жим гантелей лёжа', '3 × 10'), ex('Plank', 'Планка', '3 × 30 s')] },
      { name: { en: 'Day B', ru: 'День Б' }, list: [ex('Romanian deadlift', 'Румынская тяга', '3 × 10'), ex('Shoulder press', 'Жим на плечи', '3 × 10'), ex('Seated row', 'Горизонтальная тяга', '3 × 10'), ex('Glute bridge', 'Ягодичный мост', '3 × 12')] },
      { name: { en: 'Day C', ru: 'День В' }, list: [ex('Leg press', 'Жим ногами', '3 × 12'), ex('Incline push-up', 'Отжимания от скамьи', '3 × 8'), ex('Lateral raise', 'Махи в стороны', '3 × 12'), ex('Dead bug', 'Мёртвый жук', '3 × 8')] },
    ],
  },
  {
    level: { en: 'Intermediate', ru: 'Средний' },
    note: { en: '4 days: lower and upper body, twice each.', ru: '4 дня: низ и верх тела по два раза.' },
    days: [
      { name: { en: 'Glutes & legs', ru: 'Ягодицы и ноги' }, list: [ex('Hip thrust', 'Ягодичный мост со штангой', '4 × 8'), ex('Back squat', 'Приседания со штангой', '4 × 8'), ex('Bulgarian split squat', 'Болгарские выпады', '3 × 10'), ex('Leg curl', 'Сгибание ног', '3 × 12')] },
      { name: { en: 'Back & shoulders', ru: 'Спина и плечи' }, list: [ex('Assisted pull-up', 'Подтягивания в гравитроне', '4 × 8'), ex('Barbell row', 'Тяга штанги в наклоне', '4 × 8'), ex('Arnold press', 'Жим Арнольда', '3 × 10'), ex('Face pull', 'Тяга к лицу', '3 × 15')] },
      { name: { en: 'Lower power', ru: 'Низ: сила' }, list: [ex('Deadlift', 'Становая тяга', '4 × 5'), ex('Walking lunge', 'Выпады в ходьбе', '3 × 12'), ex('Cable kickback', 'Отведение ноги в кроссовере', '3 × 15'), ex('Calf raise', 'Подъёмы на носки', '4 × 12')] },
      { name: { en: 'Upper & core', ru: 'Верх и кор' }, list: [ex('Incline press', 'Жим на наклонной', '3 × 10'), ex('Lateral raise', 'Махи в стороны', '4 × 15'), ex('Triceps pushdown', 'Разгибание на блоке', '3 × 12'), ex('Hanging knee raise', 'Подъём коленей в висе', '3 × 10')] },
    ],
  },
];

// Ejemplos de un día de comidas, sin calorías: el plan personal lo hace ella
export const nutrition = [
  {
    goal: { en: 'Build muscle', ru: 'Набор мышц' },
    meals: [
      { en: 'Breakfast: oats with yogurt, berries and eggs', ru: 'Завтрак: овсянка с йогуртом, ягодами и яйца' },
      { en: 'Lunch: chicken, rice, vegetables and olive oil', ru: 'Обед: курица, рис, овощи и оливковое масло' },
      { en: 'Snack: cottage cheese, banana and nuts', ru: 'Перекус: творог, банан и орехи' },
      { en: 'Dinner: salmon, potatoes and salad', ru: 'Ужин: лосось, картофель и салат' },
    ],
  },
  {
    goal: { en: 'Everyday balance', ru: 'Баланс на каждый день' },
    meals: [
      { en: 'Breakfast: omelette with greens and whole-grain bread', ru: 'Завтрак: омлет с зеленью и цельнозерновой хлеб' },
      { en: 'Lunch: turkey, buckwheat and roasted vegetables', ru: 'Обед: индейка, гречка и запечённые овощи' },
      { en: 'Snack: fruit and kefir', ru: 'Перекус: фрукты и кефир' },
      { en: 'Dinner: white fish or tofu with a warm salad', ru: 'Ужин: белая рыба или тофу с тёплым салатом' },
    ],
  },
  {
    goal: { en: 'Plant-based', ru: 'Растительное меню' },
    meals: [
      { en: 'Breakfast: soy yogurt, oats, seeds and fruit', ru: 'Завтрак: соевый йогурт, овсянка, семечки и фрукты' },
      { en: 'Lunch: lentils, rice and vegetables', ru: 'Обед: чечевица, рис и овощи' },
      { en: 'Snack: hummus with bread and carrots', ru: 'Перекус: хумус с хлебом и морковью' },
      { en: 'Dinner: tofu stir-fry with noodles', ru: 'Ужин: тофу с лапшой и овощами' },
    ],
  },
];

export const services = [
  { name: { en: 'In-person training', ru: 'Персональные тренировки' }, items: { en: ['One-to-one sessions', 'Technique correction', 'Progress tracking'], ru: ['Занятия один на один', 'Постановка техники', 'Контроль прогресса'] } },
  { name: { en: 'Online coaching', ru: 'Онлайн-ведение' }, items: { en: ['Personal training plan', 'Nutrition guidance', 'Weekly check-in'], ru: ['Личный план тренировок', 'Рекомендации по питанию', 'Еженедельный отчёт'] } },
  { name: { en: 'Posing classes', ru: 'Уроки позирования' }, items: { en: ['Stage poses and transitions', 'Walk and presence', 'Show-day preparation'], ru: ['Позы и переходы', 'Походка и подача', 'Подготовка к выступлению'] } },
];

export const faq = [
  { q: { en: 'I have never trained. Can I start with you?', ru: 'Я никогда не тренировалась. Можно начать с вами?' }, a: { en: 'Yes. We begin with technique and a plan that fits your level.', ru: 'Да. Начнём с техники и плана под ваш уровень.' } },
  { q: { en: 'Do you coach online from another country?', ru: 'Вы ведёте онлайн из другой страны?' }, a: { en: 'Yes, in English or Russian.', ru: 'Да, на русском или английском.' } },
  { q: { en: 'How can a brand book you as a model?', ru: 'Как бренду пригласить вас на съёмку?' }, a: { en: 'Send the dates, place and type of work through the contact form.', ru: 'Напишите даты, место и формат работы через форму.' } },
];
