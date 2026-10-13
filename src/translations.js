// All display copy for the site, RU + EN. Shape is identical per language.
// - nav, contact, footer: shared chrome (src/site/Layout.jsx)
// - home: landing page sections, top to bottom (src/site/Home.jsx); two-line
//   headings are [ink line, muted line] arrays
// - security: the security / video analytics page (src/site/SecurityPage.jsx)
// - services, industries, caseStudies: security-line content, also resolved by
//   key/index from src/seo/scenarios.js on the /resheniya/* pages.
// Licences and monitoring objects are data, not copy: src/content/monitoring.js.
const translations = {
  ru: {
    nav: {
      solution: 'Решение',
      sectors: 'Отрасли',
      projects: 'Объекты',
      documents: 'Документы',
      about: 'О компании',
      security: 'Безопасность',
      contact: 'Контакты',
      cta: 'Обсудить объект',
      menu: 'Меню',
      home: 'Главная',
      breadcrumb: 'Навигационная цепочка',
      faq: 'Частые вопросы',
    },

    home: {
      seo: {
        title: 'ISL — мониторинг зданий и сооружений AMS HT, Атырау',
        description:
          'ISL устанавливает автоматизированные системы мониторинга зданий и сооружений AMS HT. Официальный дилер ТОО «High tech XXI». Система внесена в госреестр средств измерений РК, допущена к применению на опасных производственных объектах.',
      },
      hero: {
        pill: 'Мониторинг зданий и сооружений',
        line1: 'Здания под контролем.',
        line2: 'Каждую минуту.',
        sub: 'Датчики на конструкциях видят отклонение до аварии, а не после.',
        primary: 'Обсудить объект',
        secondary: 'Как это работает',
        chain: [
          { name: 'Датчики', hint: 'Крен, вибрация, трещины' },
          { name: 'Регистраторы', hint: 'Сбор и передача' },
          { name: 'Сервер AMS HT', hint: 'Сверка с допусками' },
          { name: 'Диспетчерская', hint: 'Все объекты на экране' },
        ],
        result: { name: 'Объект под контролем', hint: 'Сигнал до аварии' },
        signal: { ok: 'Норма', warn: 'Предупреждение', alert: 'Тревога' },
      },
      trusted: {
        label: 'AMS HT уже работает на объектах',
        names: ['EXPO-2017', 'Forum Almaty', 'Shymkent Plaza', 'Шымкентский НПЗ', 'ГНПС «Кенкияк»', 'Стадион, Туркестан'],
      },
      measures: {
        kicker: 'Что измеряем',
        title: ['Шесть параметров.', 'Одна система.'],
        side: 'Итальянские датчики Earth System на несущих элементах. Круглосуточно.',
        items: [
          { name: 'Вибрации', text: 'Нагрузки на перекрытия и мосты' },
          { name: 'Крен', text: 'Отклонение от вертикали' },
          { name: 'Деформации', text: 'Трещины, смещения, осадка' },
          { name: 'Бетон и металл', text: 'Напряжения в несущих элементах' },
          { name: 'Воздух', text: 'Сера, CO₂, выбросы' },
          { name: 'Вода', text: 'Очистные, реки, озёра' },
        ],
        panel: {
          kicker: 'Три уровня',
          title: ['Видно в цифрах.', 'Не по трещинам.'],
          levels: [
            { name: 'Норма', text: 'В пределах допуска' },
            { name: 'Предупреждение', text: 'Внеплановое обследование' },
            { name: 'Тревога', text: 'Немедленное оповещение' },
          ],
        },
      },
      sectors: {
        kicker: 'Где применяется',
        title: ['Девять отраслей.', 'Одна система мониторинга.'],
        side: 'Объекты, для которых СНиП РК 3.02-05-2010 требует мониторинг, и где AMS HT уже работает.',
        items: [
          { name: 'Нефть и газ', text: 'НПЗ, ГНПС, трубопроводы, резервуары' },
          { name: 'Энергетика', text: 'ТЭС, ГЭС, ВЭС, подстанции' },
          { name: 'Химия и нефтехимия', text: 'Заводы, склады, очистные' },
          { name: 'Горнодобыча', text: 'Шахты, ГОК, карьеры' },
          { name: 'Мосты и тоннели', text: 'Пролёты, опоры, эстакады' },
          { name: 'Транспорт', text: 'Вокзалы, ж/д пути, аэропорты, порты' },
          { name: 'Высотные здания', text: 'МЖК, бизнес-центры, глубокие котлованы' },
          { name: 'Стадионы и спорт', text: 'Стадионы, дворцы спорта, бассейны' },
          { name: 'Общественные здания', text: 'ТРЦ, театры, музеи, школы, больницы' },
        ],
      },
      why: {
        kicker: 'Почему это важно',
        title: ['Аварии не внезапны.', 'Но обходятся дорого.'],
        photos: [
          { src: '/assets/atyrau/dorm2025.jpg', year: '2025', caption: 'Общежитие № 2, Атырау', credit: 'Фото: Р. Койлыбаев / caspianlife.kz' },
          { src: '/assets/atyrau/bridge2009.jpg', year: '2009', caption: 'Строящийся мост через Урал, Атырау', credit: 'Фото: Азаттык' },
        ],
        stats: [
          { value: '2,6 тыс.', label: 'аварийных жилых домов в Казахстане, +7% за 2025 год', note: 'Атырауская область на первом месте: 705 домов, 13 тыс. жителей', source: { label: 'kapital.kz, Ranking.kz', url: 'https://kapital.kz/real_estate/145772/v-2025-godu-kolichestvo-avarijnyh-domov-v-kazahstane-uvelichilos-na-7percent.html' } },
          { value: '3,2 трлн ₸', label: 'нужно на переселение из 4,2 тыс. ветхих и аварийных домов', note: 'Оценка Комитета по делам строительства, 2026', source: { label: '24.kz', url: 'https://24.kz/ru/news/social/781499-v-kazakhstane-ostayutsya-okolo-4-2-tysyachi-avarijnykh-i-vetkhikh-domov' } },
        ],
        signalLabel: 'Сигнал заранее',
        cases: [
          { year: '2025', place: 'Атырау', title: 'Общежитие университета рухнуло через 2,5 года после первой трещины', effect: 'Жертв нет только потому, что здание выселили в 2023-м. Около 300 мест пришлось снимать, замена до сих пор не построена.', signal: 'Трещина в стене, 2022', source: { label: 'zakon.kz', url: 'https://www.zakon.kz/proisshestviia/4716587-obrushivsheesja-obshhezhitie-v-atyrau.html' } },
          { year: '2026', place: 'Атырау', title: 'НПЗ оштрафован на 520 млн ₸ за выбросы', effect: 'Сероводород в воздухе города до 36 раз выше нормы. Штраф оспаривается в суде.', signal: 'Жалобы жителей на запах', source: { label: 'forbes.kz, 31.03.2026', url: null } },
          { year: '2020', place: 'Атырау', title: 'Главный мост города закрыт: опоры сместились на 70 мм за двое суток', effect: 'Обследование 2016 года не привело к ремонту. Реконструкция сейчас оценивается примерно в 50 млрд ₸.', signal: 'Техобследование, 2016', source: { label: 'tengrinews.kz', url: 'https://tengrinews.kz/kazakhstan_news/tsentralnyiy-most-iznoshen-akim-atyirau-388679/' } },
          { year: '2010', place: 'Кызылагаш', title: 'Прорыв плотины: более 40 погибших, смыто 80% домов', effect: 'Трое чиновников получили реальные сроки. Посёлок отстраивали заново: 500 домов за четыре месяца.', signal: 'Затворы не открыли вовремя', source: { label: 'informburo.kz', url: 'https://informburo.kz/stati/kogda-tragedii-nichemu-ne-uchat-plotinu-kyzylagasha-za-sem-let-tak-i-ne-otremontirovali.html' } },
          { year: '2009', place: 'Атырау', title: 'Пролёт строящегося моста упал в Урал, 8 погибших', effect: 'Подрядчик лишился контракта, пятеро руководителей осуждены.', signal: 'Нарушение технологии монтажа', source: { label: 'azh.kz', url: 'https://azh.kz/ru/news/view/3261' } },
          { year: '2021', place: 'Сёрфсайд, США', title: 'Обрушение жилого дома: 98 погибших', effect: 'Пострадавшим выплатили около 1,02 млрд $ по мировому соглашению.', signal: null, source: { label: 'CBS News, 23.06.2022', url: null } },
        ],
        norm: {
          label: 'Мониторинг обязателен по СНиП РК 3.02-05-2010',
          groups: ['Нефтегаз, химия, энергетика, порты', 'Здания выше 50 м, пролёты от 50 м', 'Объекты от 500 человек'],
        },
      },
      projects: {
        kicker: 'Объекты',
        title: ['13 объектов в Казахстане.', 'От EXPO-2017 до НПЗ.'],
        note: 'Исполнитель работ ТОО «High tech XXI». ISL поставляет ту же систему как официальный дилер.',
      },
      documents: {
        kicker: 'Документы',
        title: ['Сертифицирована в РК.', 'Допущена на опасные объекты.'],
        chain: [
          { role: 'Технология', name: 'Earth System, Италия' },
          { role: 'Сертификация', name: 'ТОО «High tech XXI»' },
          { role: 'Поставка и сервис', name: 'ISL, официальный дилер' },
        ],
        request: 'Запросить заверенные копии',
        gallery: { prev: 'Назад', next: 'Вперёд', open: 'Открыть', close: 'Закрыть' },
      },
      process: {
        kicker: 'Как работаем',
        title: ['От обследования', 'до контроля 24/7.'],
        steps: [
          { name: 'Обследование', text: 'Объект, проект, состояние' },
          { name: 'Проект', text: 'Схема датчиков и пороги' },
          { name: 'Монтаж', text: 'Датчики, регистраторы, сервер' },
          { name: 'Сервис', text: 'Мониторинг и обслуживание' },
        ],
      },
      about: {
        title: ['Начинали с безопасности.', 'Сейчас фокус на конструкциях.'],
        text: 'Видеоаналитика, контроль доступа и защита от БПЛА для нефтегаза. Опыт режимных объектов теперь работает в мониторинге.',
        link: 'Безопасность и видеоаналитика',
        facts: [
          { label: 'Компания', value: 'ТОО «Intellect Solutions Laboratory»' },
          { label: 'БИН', value: '210240028575' },
          { label: 'Город', value: 'Атырау' },
        ],
      },
    },

    security: {
      seo: {
        title: 'Безопасность и видеоаналитика для промышленных объектов | ISL',
        description:
          'Видеоаналитика ISL VISION, контроль доступа, защита от БПЛА и дрон-инспекция для нефтегазовых и промышленных объектов Казахстана.',
      },
      kicker: 'Безопасность и видеоаналитика',
      title: 'Системы безопасности для промышленных объектов',
      intro: 'С этого направления начиналась ISL: видеоаналитика, контроль доступа и защита от БПЛА для нефтегазовых и промышленных объектов. Основной фокус компании сейчас на мониторинге конструкций, но эти решения мы по-прежнему поставляем и обслуживаем.',
      servicesTitle: 'Решения',
      casesTitle: 'Опыт',
      scenariosTitle: 'Решения по задачам',
      back: 'Мониторинг зданий и сооружений',
    },

    services: {
      title: 'Решения',
      consulting: {
        name: 'IT-консалтинг и кибербезопасность',
        desc: 'Комплексный IT-аудит, разработка стратегии, проектирование инфраструктуры и кибербезопасность — включая IAM, шифрование данных, облачную безопасность и соответствие ISO 27001 для энергетических и промышленных предприятий.',
      },
      vision: {
        name: 'Видеоаналитика ISL VISION',
        desc: 'Платформа видеонаблюдения на базе ИИ с распознаванием лиц, номерных знаков, ситуационной аналитикой, детекцией дыма и огня, контролем периметра и круглосуточным мониторингом из единого диспетчерского центра.',
      },
      monitoring: {
        name: 'Мониторинг зданий и сооружений',
        desc: 'Автоматизированная система мониторинга AMS HT: датчики Earth System (Италия) на несущих конструкциях, сравнение с расчётными допусками и оповещение. Система внесена в госреестр средств измерений РК.',
      },
      defense: {
        name: 'Системы противодействия БПЛА',
        desc: 'Комплекс обнаружения и нейтрализации «Рейдана» обеспечивает мониторинг БПЛА в реальном времени со сканированием радиоэфира, автоматическим реагированием и настраиваемыми белыми списками дронов в радиусе до 2 км.',
      },
      faceRecognition: {
        name: 'Распознавание лиц и контроль доступа',
        desc: 'Биометрические системы идентификации для безопасного доступа на объекты, учёта персонала и управления зонами ограниченного доступа — интеграция с турникетами, шлагбаумами и централизованными платформами управления доступом.',
      },
      droneInspection: {
        name: 'Дрон-инспекция (коррозия и ржавчина)',
        desc: 'Автономная визуальная инспекция трубопроводов, резервуаров и конструкций с помощью БПЛА и ИИ-детекции коррозии и ржавчины — сокращение времени ручной инспекции до 40% при повышении охвата дефектов.',
      },
    },

    industries: {
      title: 'Отрасли',
      items: [
        { name: 'Нефть и газ', desc: 'Безопасность добычи, переработки и транспортировки на месторождениях, НПЗ и трубопроводных сетях.', tags: ['Добыча', 'Переработка', 'Транспортировка'] },
        { name: 'Горнодобыча и металлургия', desc: 'Периметральная защита, мониторинг оборудования и экологический контроль на горнодобывающих предприятиях.', tags: ['Открытый способ', 'Подземный', 'Обогащение'] },
        { name: 'Критическая инфраструктура', desc: 'Системы мониторинга для транспортных узлов, электростанций, водоочистных сооружений и общественных объектов.', tags: ['Энергетика', 'Транспорт', 'ЖКХ'] },
        { name: 'Государство и оборона', desc: 'Защищённые решения для государственных объектов, военных установок и пограничного контроля.', tags: ['Федеральный', 'Муниципальный', 'Оборона'] },
      ],
    },

    caseStudies: {
      title: 'Кейсы',
      items: [
        {
          title: 'Видеоаналитика на месторождении',
          client: 'КаражанбасМунай',
          desc: 'Внедрение ISL VISION на объектах нефтедобычи с достижением значительного сокращения инцидентов несанкционированного доступа и простоев.',
          metric: 'Сокращение времени инспекции на 40%',
        },
        {
          title: 'Сеть видеонаблюдения метро',
          client: 'Бакинское метро',
          desc: 'Спроектирована и установлена система из 800+ камер с распознаванием лиц и аналитикой потоков для одной из самых загруженных сетей метро региона СНГ.',
          metric: '800+ камер установлено',
        },
      ],
    },

    contact: {
      kicker: 'Контакты',
      title: 'Обсудим ваш объект',
      subtitle: 'Расскажите, что за объект и на какой он стадии.',
      addressLabel: 'Адрес',
      address: 'ул. Жанкожа Батыра 3а/1, Атырау 060000, Казахстан',
      phoneLabel: 'Телефон',
      phone: '+7 (708) 111 87 87',
      emailLabel: 'Почта',
      email: 'info@isl.kz',
      projectsEmailLabel: 'Проекты',
      projectsEmail: 'projects@isl.kz',
      form: {
        name: 'Имя',
        email: 'Электронная почта',
        company: 'Компания',
        message: 'Объект и задача',
        submit: 'Отправить запрос',
        sending: 'Отправляем…',
        thanks: 'Спасибо! Мы свяжемся с вами в течение 24 часов.',
      },
    },

    footer: {
      company: 'ТОО «Intellect Solutions Laboratory»',
      bin: 'БИН 210240028575',
      tagline: 'Мониторинг зданий и сооружений. Безопасность промышленных объектов.',
      navTitle: 'Навигация',
      sectorsTitle: 'Где применяется',
      contactTitle: 'Контакты',
      copyright: '© 2026 ТОО «Intellect Solutions Laboratory»',
    },
  },

  en: {
    nav: {
      solution: 'Solution',
      sectors: 'Sectors',
      projects: 'Projects',
      documents: 'Documents',
      about: 'About',
      security: 'Security',
      contact: 'Contact',
      cta: 'Discuss a project',
      menu: 'Menu',
      home: 'Home',
      breadcrumb: 'Breadcrumb',
      faq: 'FAQ',
    },

    home: {
      seo: {
        title: 'ISL — AMS HT building and structure monitoring, Atyrau',
        description:
          'ISL installs AMS HT automated building and structure monitoring systems. Official dealer of High tech XXI LLP. Listed in Kazakhstan’s state register of measuring instruments and cleared for hazardous production facilities.',
      },
      hero: {
        pill: 'Building & structure monitoring',
        line1: 'Structures under watch.',
        line2: 'Every minute.',
        sub: 'Sensors on the structure see a deviation before the failure, not after.',
        primary: 'Discuss a project',
        secondary: 'How it works',
        chain: [
          { name: 'Sensors', hint: 'Tilt, vibration, cracks' },
          { name: 'Data loggers', hint: 'Collect and send' },
          { name: 'AMS HT server', hint: 'Checks tolerances' },
          { name: 'Control room', hint: 'Every site on screen' },
        ],
        result: { name: 'Site under control', hint: 'Alert before failure' },
        signal: { ok: 'Normal', warn: 'Warning', alert: 'Alarm' },
      },
      trusted: {
        label: 'AMS HT is already in service at',
        names: ['EXPO-2017', 'Forum Almaty', 'Shymkent Plaza', 'Shymkent refinery', 'Kenkiyak pumping station', 'Turkestan stadium'],
      },
      measures: {
        kicker: 'What we measure',
        title: ['Six parameters.', 'One system.'],
        side: 'Earth System sensors from Italy on load-bearing elements. Around the clock.',
        items: [
          { name: 'Vibration', text: 'Loads on slabs and bridges' },
          { name: 'Tilt', text: 'Leaning off vertical' },
          { name: 'Deformation', text: 'Cracks, displacement, settlement' },
          { name: 'Concrete & steel', text: 'Stress in load-bearing elements' },
          { name: 'Air', text: 'Sulphur, CO₂, emissions' },
          { name: 'Water', text: 'Treatment plants, rivers, lakes' },
        ],
        panel: {
          kicker: 'Three levels',
          title: ['Seen in numbers.', 'Not in cracks.'],
          levels: [
            { name: 'Normal', text: 'Within tolerance' },
            { name: 'Warning', text: 'Unscheduled survey' },
            { name: 'Alarm', text: 'Immediate alert' },
          ],
        },
      },
      sectors: {
        kicker: 'Where it is used',
        title: ['Nine sectors.', 'One monitoring system.'],
        side: 'Sites that SNiP RK 3.02-05-2010 requires to be monitored, and where AMS HT is already in service.',
        items: [
          { name: 'Oil & gas', text: 'Refineries, pumping stations, pipelines, tanks' },
          { name: 'Power', text: 'Thermal, hydro and wind plants, substations' },
          { name: 'Chemicals', text: 'Plants, storage, treatment facilities' },
          { name: 'Mining', text: 'Mines, processing plants, quarries' },
          { name: 'Bridges & tunnels', text: 'Spans, piers, overpasses' },
          { name: 'Transport', text: 'Stations, railways, airports, ports' },
          { name: 'High-rise buildings', text: 'Residential, offices, deep excavations' },
          { name: 'Stadiums & sport', text: 'Stadiums, sports halls, pools' },
          { name: 'Public buildings', text: 'Malls, theatres, museums, schools, hospitals' },
        ],
      },
      why: {
        kicker: 'Why it matters',
        title: ['Failures aren’t sudden.', 'But they are costly.'],
        photos: [
          { src: '/assets/atyrau/dorm2025.jpg', year: '2025', caption: 'Dormitory No. 2, Atyrau', credit: 'Photo: R. Koilybayev / caspianlife.kz' },
          { src: '/assets/atyrau/bridge2009.jpg', year: '2009', caption: 'Bridge under construction over the Ural, Atyrau', credit: 'Photo: Azattyq' },
        ],
        stats: [
          { value: '2,600', label: 'residential buildings in emergency condition in Kazakhstan, +7% in 2025', note: 'Atyrau region ranks first: 705 buildings, 13,000 residents', source: { label: 'kapital.kz, Ranking.kz', url: 'https://kapital.kz/real_estate/145772/v-2025-godu-kolichestvo-avarijnyh-domov-v-kazahstane-uvelichilos-na-7percent.html' } },
          { value: '₸3.2 trn', label: 'needed to relocate residents of 4,200 dilapidated and emergency buildings', note: 'Estimate by the Committee for Construction Affairs, 2026', source: { label: '24.kz', url: 'https://24.kz/ru/news/social/781499-v-kazakhstane-ostayutsya-okolo-4-2-tysyachi-avarijnykh-i-vetkhikh-domov' } },
        ],
        signalLabel: 'Early sign',
        cases: [
          { year: '2025', place: 'Atyrau', title: 'University dormitory collapsed 2.5 years after the first crack', effect: 'No victims only because it was emptied in 2023. About 300 beds had to be rented; the replacement is still unbuilt.', signal: 'Wall crack, 2022', source: { label: 'zakon.kz', url: 'https://www.zakon.kz/proisshestviia/4716587-obrushivsheesja-obshhezhitie-v-atyrau.html' } },
          { year: '2026', place: 'Atyrau', title: 'Refinery fined ₸520 mln over emissions', effect: 'Hydrogen sulphide in the city air up to 36× the limit. The fine is under appeal.', signal: 'Residents’ complaints about the smell', source: { label: 'forbes.kz, 31.03.2026', url: null } },
          { year: '2020', place: 'Atyrau', title: 'Main city bridge closed after supports shifted 70 mm in two days', effect: 'A 2016 survey did not lead to repair. Reconstruction is now estimated at about ₸50 bn.', signal: 'Technical survey, 2016', source: { label: 'tengrinews.kz', url: 'https://tengrinews.kz/kazakhstan_news/tsentralnyiy-most-iznoshen-akim-atyirau-388679/' } },
          { year: '2010', place: 'Kyzylagash', title: 'Dam breach: over 40 dead, 80% of homes washed away', effect: 'Three officials jailed. The village was rebuilt: 500 houses in four months.', signal: 'Sluices not opened in time', source: { label: 'informburo.kz', url: 'https://informburo.kz/stati/kogda-tragedii-nichemu-ne-uchat-plotinu-kyzylagasha-za-sem-let-tak-i-ne-otremontirovali.html' } },
          { year: '2009', place: 'Atyrau', title: 'Span of a bridge under construction fell into the Ural, 8 dead', effect: 'The contractor lost the contract; five managers were convicted.', signal: 'Installation procedure violated', source: { label: 'azh.kz', url: 'https://azh.kz/ru/news/view/3261' } },
          { year: '2021', place: 'Surfside, USA', title: 'Residential building collapse: 98 dead', effect: 'Victims received about $1.02 bn in a settlement.', signal: null, source: { label: 'CBS News, 23.06.2022', url: null } },
        ],
        norm: {
          label: 'Monitoring is mandatory under SNiP RK 3.02-05-2010',
          groups: ['Oil & gas, chemicals, power, ports', 'Buildings over 50 m, spans over 50 m', 'Sites with 500+ people'],
        },
      },
      projects: {
        kicker: 'Projects',
        title: ['13 sites in Kazakhstan.', 'From EXPO-2017 to refineries.'],
        note: 'Works carried out by High tech XXI LLP. ISL supplies the same system as an official dealer.',
      },
      documents: {
        kicker: 'Documents',
        title: ['Certified in Kazakhstan.', 'Cleared for hazardous sites.'],
        chain: [
          { role: 'Technology', name: 'Earth System, Italy' },
          { role: 'Certification', name: 'High tech XXI LLP' },
          { role: 'Supply & service', name: 'ISL, official dealer' },
        ],
        request: 'Request certified copies',
        gallery: { prev: 'Previous', next: 'Next', open: 'Open', close: 'Close' },
      },
      process: {
        kicker: 'How we work',
        title: ['From survey', 'to 24/7 monitoring.'],
        steps: [
          { name: 'Survey', text: 'Site, design, condition' },
          { name: 'Design', text: 'Sensor layout and thresholds' },
          { name: 'Installation', text: 'Sensors, loggers, server' },
          { name: 'Service', text: 'Monitoring and maintenance' },
        ],
      },
      about: {
        title: ['We started in security.', 'Now we focus on structures.'],
        text: 'Video analytics, access control and anti-drone systems for oil & gas. That experience of restricted sites now powers our monitoring work.',
        link: 'Security & video analytics',
        facts: [
          { label: 'Company', value: 'Intellect Solutions Laboratory LLP' },
          { label: 'BIN', value: '210240028575' },
          { label: 'City', value: 'Atyrau' },
        ],
      },
    },

    security: {
      seo: {
        title: 'Security and video analytics for industrial facilities | ISL',
        description:
          'ISL VISION video analytics, access control, anti-drone defence and drone inspection for oil & gas and industrial facilities in Kazakhstan.',
      },
      kicker: 'Security & video analytics',
      title: 'Security systems for industrial facilities',
      intro: 'This is where ISL started: video analytics, access control and anti-drone defence for oil & gas and industrial sites. The company’s main focus is now structural monitoring, and we continue to supply and service these solutions.',
      servicesTitle: 'Solutions',
      casesTitle: 'Experience',
      scenariosTitle: 'Solutions by task',
      back: 'Building & structure monitoring',
    },

    services: {
      title: 'Solutions',
      consulting: {
        name: 'IT Consulting & Cybersecurity',
        desc: 'Comprehensive IT audit, strategy development, infrastructure design, and cybersecurity — including IAM, data encryption, cloud security, and ISO 27001 compliance for energy and industrial enterprises.',
      },
      vision: {
        name: 'Video Analytics ISL VISION',
        desc: 'AI-powered surveillance platform with face recognition, license plate detection, situational analytics, smoke & fire detection, perimeter breach alerts, and 24/7 centralized monitoring from a single operations center.',
      },
      monitoring: {
        name: 'Building & Structure Monitoring',
        desc: 'The AMS HT automated monitoring system: Earth System (Italy) sensors on load-bearing structures, checks against design tolerances, and alerts. Listed in Kazakhstan’s state register of measuring instruments.',
      },
      defense: {
        name: 'Anti-Drone Defense Systems',
        desc: 'The "Reidana" detection and neutralization complex provides real-time UAV monitoring with radio ether scanning, automated threat response, and configurable drone whitelisting across a 2km operational radius.',
      },
      faceRecognition: {
        name: 'Facial Recognition & Access Control',
        desc: 'Biometric identification systems for secure facility access, personnel tracking, and restricted zone management — integrated with turnstiles, barriers, and centralized access management platforms.',
      },
      droneInspection: {
        name: 'Drone Inspection (Corrosion & Rust)',
        desc: 'Autonomous UAV-based visual inspection of pipelines, tanks, and structural assets using AI-powered corrosion and rust detection — reducing manual inspection time by up to 40% while improving defect coverage.',
      },
    },

    industries: {
      title: 'Industries',
      items: [
        { name: 'Oil & Gas', desc: 'Upstream, midstream, and downstream security for extraction sites, refineries, and pipeline networks.', tags: ['Upstream', 'Midstream', 'Downstream'] },
        { name: 'Mining & Metals', desc: 'Perimeter protection, equipment monitoring, and environmental compliance for mining operations.', tags: ['Open Pit', 'Underground', 'Processing'] },
        { name: 'Critical Infrastructure', desc: 'Monitoring systems for transport hubs, power plants, water treatment, and public facilities.', tags: ['Energy', 'Transport', 'Utilities'] },
        { name: 'Government & Defense', desc: 'Secure solutions for government facilities, military installations, and border control.', tags: ['Federal', 'Municipal', 'Defense'] },
      ],
    },

    caseStudies: {
      title: 'Case Studies',
      items: [
        {
          title: 'Oil Field Video Analytics',
          client: 'KarazhanbasMunai',
          desc: 'Implemented ISL VISION across oil extraction facilities, achieving significant reduction in unauthorized access incidents and operational downtime.',
          metric: '40% reduction in inspection time',
        },
        {
          title: 'Metro Surveillance Network',
          client: 'Baku Metro',
          desc: 'Designed and installed 800+ camera surveillance system with facial recognition and crowd analytics for one of the CIS region\'s busiest metro networks.',
          metric: '800+ cameras installed',
        },
      ],
    },

    contact: {
      kicker: 'Contact',
      title: 'Let’s talk about your site',
      subtitle: 'Tell us about the site and its stage.',
      addressLabel: 'Address',
      address: 'Zhankozha Batyra St. 3a/1, Atyrau 060000, Kazakhstan',
      phoneLabel: 'Phone',
      phone: '+7 (708) 111 87 87',
      emailLabel: 'Email',
      email: 'info@isl.kz',
      projectsEmailLabel: 'Projects',
      projectsEmail: 'projects@isl.kz',
      form: {
        name: 'Name',
        email: 'Email',
        company: 'Company',
        message: 'Site and task',
        submit: 'Send request',
        sending: 'Sending…',
        thanks: 'Thank you! We will get back to you within 24 hours.',
      },
    },

    footer: {
      company: 'Intellect Solutions Laboratory LLP',
      bin: 'BIN 210240028575',
      tagline: 'Building and structure monitoring. Industrial site security.',
      navTitle: 'Navigation',
      sectorsTitle: 'Where it is used',
      contactTitle: 'Contact',
      copyright: '© 2026 Intellect Solutions Laboratory LLP',
    },
  },
}

export default translations
