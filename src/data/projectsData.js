export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'Все примеры' },
  { id: 'web', label: 'Сайты и студии' },
  { id: 'interactive', label: 'Калькуляторы и логика' },
  { id: 'visual', label: 'Атмосфера и подача' },
];

export const PROJECTS = [
  {
    slug: 'relay',
    order: '01',
    featured: true,
    title: 'Relay',
    url: 'https://relay-silk-three.vercel.app/',
    previewImage: '/previews/relay.png',
    category: 'web',
    categoryLabel: 'Сайты и студии',
    year: '2026',
    summary:
      'Современный веб-проект с чёткой структурой и выверенной подачей, задающий высокую планку качества и аккуратности интерфейса.',
    challenge:
      'Показать продукт и его ценность без перегруженных блоков, лишнего шума и шаблонной верстки, чтобы посетитель быстро считывал суть.',
    solution:
      'Собрана чистая композиция с понятной иерархией экранов, аккуратной типографикой и быстрым переходом к целевым действиям.',
    deliverables: [
      'Структура экранов и адаптивная верстка',
      'Единая система отступов, шрифтов и акцентов',
      'Публикация и проверка работы на Vercel',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Vercel'],
  },
  {
    slug: 'kinetic-lab',
    order: '02',
    featured: true,
    title: 'Kinetic Lab',
    url: 'https://kinetic-lab-cyan.vercel.app/',
    previewImage: '/previews/kinetic-lab.png',
    category: 'interactive',
    categoryLabel: 'Калькуляторы и логика',
    year: '2026',
    summary:
      'Сайт тренировочной студии (зал + 25-метровый бассейн + восстановление) с каталогом программ, поиском, конструктором недели и сборкой личного плана.',
    challenge:
      'Объединить каталог циклов, подбор недельного ритма, расписание и запись в единую систему, где пользователь может собрать план и передать его в заявку.',
    solution:
      'Реализованы живой поиск и сброс фильтров по направлениям и уровням, расчёт недельной сетки Пн–Вс, подбор похожих циклов и сохранение плана в localStorage с подстановкой в форму записи.',
    deliverables: [
      'Каталог программ с поиском, фильтрами и карточками разбора',
      'Интерактивный конструктор недели и логика расчёта нагрузки',
      'Личный план с сохранением и передачей в форму записи',
    ],
    stack: ['React', 'React Router', 'Vite', 'Tailwind CSS', 'Vercel'],
  },
  {
    slug: 'buro-04',
    order: '03',
    featured: true,
    title: 'Buro 04',
    url: 'https://buro-04.vercel.app/',
    previewImage: '/previews/buro-04.png',
    category: 'web',
    categoryLabel: 'Сайты и студии',
    year: '2026',
    summary:
      'Лаконичный сайт бюро с акцентом на строгую сетку, спокойную подачу материалов и понятную структуру разделов.',
    challenge:
      'Создать образ аккуратной небольшой команды/бюро, где внимание удерживает содержание и геометрия, а не кричащие эффекты.',
    solution:
      'Выстроена спокойная редакционная подача с чёткими разделами, читаемыми текстами и предсказуемой навигацией на десктопе и смартфоне.',
    deliverables: [
      'Архитектура разделов и типографическая иерархия',
      'Адаптивные сетки под разные экраны',
      'Деплой и проверка в браузере',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Vercel'],
  },
  {
    slug: 'qaraqai',
    order: '04',
    featured: false,
    title: 'Qaraqai',
    url: 'https://qaraqai-resort.vercel.app/',
    previewImage: '/previews/qaraqai.png',
    category: 'visual',
    categoryLabel: 'Атмосфера и подача',
    year: '2026',
    summary:
      'Проект загородного отдыха и локации с акцентом на настроение места, структуру предложений и удобное знакомство с форматами отдыха.',
    challenge:
      'Передать атмосферу природного пространства и разложить предложения так, чтобы гостю было легко сориентироваться в форматах и сделать шаг к бронированию/запросу.',
    solution:
      'Собраны выразительные блоки с акцентом на визуальный ритм, понятные описания зон и форматов размещения и чистую мобильную адаптацию.',
    deliverables: [
      'Визуальная концепция и структура посадочных блоков',
      'Подача форматов и преимуществ локации',
      'Адаптивная сборка и публикация на Vercel',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Vercel'],
  },
  {
    slug: 'track-08',
    order: '05',
    featured: false,
    title: 'Track 08',
    url: 'https://track-08.vercel.app/',
    previewImage: '/previews/track-08.png',
    category: 'interactive',
    categoryLabel: 'Калькуляторы и логика',
    year: '2026',
    summary:
      'Динамичный веб-проект с чётким темпом, структурированной подачей и интерактивными элементами интерфейса.',
    challenge:
      'Сохранить энергию и темп проекта, но удержать интерфейс в аккуратных рамках, чтобы информация читалась без перегрузки.',
    solution:
      'Сочетание контрастных акцентов, чётких блоков и интерактивного поведения без лишних декоративных перегрузок.',
    deliverables: [
      'Интерфейс и интерактивные сценарии',
      'Адаптация под мобильные экраны',
      'Сборка и размещение на Vercel',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Vercel'],
  },
];

export function getRelatedProjects(currentSlug) {
  const currentIndex = PROJECTS.findIndex((p) => p.slug === currentSlug);
  if (currentIndex === -1) return PROJECTS.slice(0, 2);

  const others = PROJECTS.filter((p) => p.slug !== currentSlug);
  return others.slice(0, 2);
}