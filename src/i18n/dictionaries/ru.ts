import type { Dictionary } from './en';

export const ru: Dictionary = {
  site: {
    title: 'Алексей Ивасюта | Senior Software Engineer',
    titleTemplate: '%s | Алексей Ивасюта',
    role: 'Senior Software Engineer',
    description: (location: string) => `Алексей Ивасюта, Senior Software Engineer, ${location}`,
    shortDescription: (location: string) => `Senior Software Engineer, ${location}`,
    footer: 'Дизайн и код: Алексей Ивасюта',
  },
  ui: {
    nav: { about: 'Обо мне', projects: 'Проекты', blog: 'Блог' },
    navLabel: 'Основное меню',
    language: 'Язык',
    cv: 'Резюме',
    present: 'н. в.',
    closeModal: 'Закрыть окно',
    closeModalBackdrop: 'Закрыть окно',
    close: 'Закрыть',
  },
  home: {
    greeting: {
      badge: 'Software Engineer',
      hi: 'Привет, я',
      name: 'Алексей',
      intro:
        'Делаю быстрые, удобные и красивые продукты на React, Node.js и Go. Занимаюсь этим уже десять лет, и мне до сих пор интересно.',
      available: 'Открыт к новым предложениям',
      downloadCv: 'Скачать резюме',
      portraitAlt: 'Алексей Ивасюта',
    },
    projects: {
      label: 'Проекты',
      title: 'То, что я делаю сам',
      allProjects: 'Все проекты',
    },
    about: {
      label: 'Обо мне',
      title: 'Немного о себе',
      photoAlt: 'Алексей Ивасюта в полный рост',
      paragraphs: [
        'Я разработчик, который по-настоящему любит свое дело. За плечами больше 10 лет, а я все так же загораюсь, когда начинаю новый проект или берусь за непростую задачу. В основном пишу на React, Node.js и Go и делаю продукты, которые быстро работают, хорошо выглядят и действительно удобны людям.',
        'Когда не пишу код, изучаю новые инструменты и технологии, вожусь с пет-проектами или путешествую. Я побывал уже в 20+ странах, и это не предел. Уверен, что лучшие разработчики те, кто никогда не перестает быть любопытным.',
        'Мне важны детали: чистый код, плавные анимации, аккуратная до пикселя верстка. Пользователь может их не замечать, но точно чувствует. Именно это отличает хороший продукт от отличного.',
      ],
      stats: {
        experience: 'Лет опыта',
        technologies: 'Технологий',
        coffee: 'Чашек кофе',
      },
    },
    experience: {
      label: 'Карьера',
      title: 'Опыт работы',
    },
    skills: {
      label: 'Стек',
      title: 'Навыки и технологии',
    },
    contacts: {
      label: 'Связаться',
      title: 'Ищете разработчика или хотите познакомиться?',
    },
    social: {
      linkedin: 'Профиль Алексея в LinkedIn',
      github: 'Профиль Алексея на GitHub',
      instagram: 'Профиль Алексея в Instagram',
    },
  },
  projects: {
    metaTitle: 'Проекты',
    metaDescription:
      'Приложения и инструменты для разработчиков от Алексея Ивасюты: Mockiato, расширение Chrome с открытым кодом для моков API, Meetbell, полноэкранные напоминания о встречах для macOS, и Booply, трекер здоровья питомца для iOS.',
    heading: 'Мои проекты',
    carouselLabel: 'Проекты',
    chooseProject: 'Выберите проект',
    explore: (name: string) => `Подробнее о ${name}`,
  },
  blog: {
    metaTitle: 'Блог',
    metaDescription:
      'Пошаговые решения задач LeetCode и разборы структур данных с кодом на TypeScript и оценкой сложности по времени и памяти.',
    title: 'Алгоритмы шаг за шагом',
    intro:
      'Задачи LeetCode и структуры данных с решениями на TypeScript: ход рассуждений, код и сложность по времени и памяти.',
    searchPlaceholder: 'Поиск по статьям...',
    complexity: 'Сложность',
    tags: 'Теги',
    tagsSearchPlaceholder: 'Найти тег...',
    noTags: 'Теги не найдены',
    clearAll: 'Сбросить',
    noPosts: 'Статьи не найдены',
    fetchError: 'Не удалось загрузить статьи',
    complexities: { easy: 'Легкая', medium: 'Средняя', hard: 'Сложная' },
    post: {
      notFound: 'Статья не найдена',
      allPosts: 'Все статьи',
      difficulty: 'Сложность',
      author: 'Автор',
      published: 'Опубликовано',
      topics: 'Темы',
      openOnLeetCode: 'Открыть на LeetCode',
      onThisPage: 'На этой странице',
      contentLanguageNote: 'Статья пока доступна только на английском.',
    },
  },
};
