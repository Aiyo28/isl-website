const translations = {
  en: {
    // Navbar
    nav: {
      services: 'Services',
      about: 'About',
      clients: 'Projects',
      contact: 'Contact',
    },

    // Hero
    hero: {
      headline: 'Integrated Security & Intelligent Monitoring',
      subtext:
        'AI-driven video analytics, pipeline & structural monitoring, anti-drone defense, and comprehensive IT security — engineered for Kazakhstan\'s energy and industrial infrastructure.',
      cta1: 'Explore Solutions',
      cta2: 'Get in Touch',
    },

    // Services
    services: {
      title: 'Our Solutions',
      subtitle: 'End-to-end technology and security solutions for critical infrastructure',
      consulting: {
        name: 'IT Consulting & Cybersecurity',
        desc: 'Comprehensive IT audit, strategy development, infrastructure design, and cybersecurity — including IAM, data encryption, cloud security, and ISO 27001 compliance for energy and industrial enterprises.',
      },
      vision: {
        name: 'Video Analytics — ISL VISION',
        desc: 'AI-powered surveillance platform with face recognition, license plate detection, situational analytics, smoke & fire detection, perimeter breach alerts, and 24/7 centralized monitoring from a single operations center.',
      },
      monitoring: {
        name: 'Structural & Pipeline Monitoring',
        desc: 'Automated monitoring of buildings, pipelines, and infrastructure using fiber optic technologies (DTS, DAS, DSS) and the AMS HT hardware-software complex — resident of Nazarbayev University Technopark.',
      },
      defense: {
        name: 'Anti-Drone Defense Systems',
        desc: 'The "Reidana" detection and neutralization complex provides real-time UAV monitoring with radio ether scanning, automated threat response, and configurable drone whitelisting across a 2km operational radius.',
      },
    },

    // Metrics — KPI improvements from real deployments
    metrics: {
      tag: 'Proven Impact',
      title: 'Measurable Results',
      subtitle: 'Performance improvements delivered across client deployments',
      items: [
        { value: '+50%', label: 'Security Efficiency' },
        { value: '-40%', label: 'OPEX Reduction' },
        { value: '-30%', label: 'Theft & Incidents' },
        { value: '-50%', label: 'CAPEX Savings' },
      ],
    },

    // About
    about: {
      title: 'About ISL',
      subtitle: 'Intellect Solutions Laboratory LLP',
      description:
        'ISL delivers comprehensive security and monitoring solutions for the energy and industrial sectors of Kazakhstan and the CIS region. We combine proprietary hardware-software systems, advanced AI, and fiber optic technologies with professional installation and 24/7 technical support across all regions.',
      descriptionExtra:
        'Our team brings deep expertise in designing, deploying, and maintaining critical infrastructure security — from structural monitoring at EXPO-2017 to pipeline surveillance across Kazakhstan\'s major oil fields.',
      stats: {
        cameras: '14 000+',
        camerasLabel: 'Cameras Managed',
        sensors: '1 000+',
        sensorsLabel: 'Sensors Deployed',
        projects: '15+',
        projectsLabel: 'Major Projects',
        uptime: '24/7',
        uptimeLabel: 'Support Coverage',
      },
      compliance: {
        title: 'Certifications & Compliance',
        items: [
          { org: 'ISO 9001', detail: 'Quality Management' },
          { org: 'ISO 27001', detail: 'Information Security' },
          { org: 'ISO 20000', detail: 'IT Service Management' },
          { org: 'OHSAS 18001', detail: 'Occupational Safety' },
          { org: 'NCOC CHESM', detail: 'Registered Contractor' },
          { org: 'TCO', detail: 'Approved Supplier' },
        ],
      },
    },

    // Projects (replaces Clients)
    clients: {
      title: 'Projects & Clients',
      subtitle: 'Trusted by leaders in energy, transport, and government sectors across the CIS',
      projects: [
        { name: 'EXPO-2017 Astana', detail: '188 sensors', sector: 'Government' },
        { name: 'Baku Metro', detail: '800+ cameras', sector: 'Transport' },
        { name: 'KarazhanbasMunai', detail: 'Oil field monitoring', sector: 'Energy' },
        { name: 'SP Kazgermunai', detail: 'Pipeline security', sector: 'Energy' },
        { name: 'Forum Almaty', detail: '60 sensors — 155K sqm', sector: 'Commercial' },
      ],
    },

    // Contact
    contact: {
      title: 'Contact Us',
      subtitle: 'Ready to discuss your project? Reach out today.',
      address: 'Zhankozha Batyra St. 3a/1, Atyrau 060000, Kazakhstan',
      phone: '+7 (708) 111 87 87',
      email: 'zhenis.uzakbayev@islab.kz',
      bin: 'BIN: 210240028575',
      form: {
        name: 'Full Name',
        email: 'Email Address',
        company: 'Company',
        message: 'Message',
        submit: 'Send Inquiry',
        thanks: 'Thank you! We will get back to you within 24 hours.',
      },
    },

    // Footer
    footer: {
      copyright: '© 2025 Intellect Solutions Laboratory LLP. All rights reserved.',
      bin: 'BIN: 210240028575',
    },
  },

  ru: {
    // Navbar
    nav: {
      services: 'Решения',
      about: 'О компании',
      clients: 'Проекты',
      contact: 'Контакты',
    },

    // Hero
    hero: {
      headline: 'Комплексная безопасность и интеллектуальный мониторинг',
      subtext:
        'Видеоаналитика на основе ИИ, мониторинг трубопроводов и сооружений, системы противодействия БПЛА и комплексная IT-безопасность — для энергетической и промышленной инфраструктуры Казахстана.',
      cta1: 'Наши решения',
      cta2: 'Связаться с нами',
    },

    // Services
    services: {
      title: 'Наши решения',
      subtitle: 'Комплексные технологические решения для критической инфраструктуры',
      consulting: {
        name: 'IT-консалтинг и кибербезопасность',
        desc: 'Комплексный IT-аудит, разработка стратегии, проектирование инфраструктуры и кибербезопасность — включая IAM, шифрование данных, облачную безопасность и соответствие ISO 27001 для энергетических и промышленных предприятий.',
      },
      vision: {
        name: 'Видеоаналитика — ISL VISION',
        desc: 'Платформа видеонаблюдения на базе ИИ с распознаванием лиц, номерных знаков, ситуационной аналитикой, детекцией дыма и огня, контролем периметра и круглосуточным мониторингом из единого диспетчерского центра.',
      },
      monitoring: {
        name: 'Мониторинг сооружений и трубопроводов',
        desc: 'Автоматизированный мониторинг зданий, трубопроводов и инфраструктуры на основе оптоволоконных технологий (DTS, DAS, DSS) и программно-аппаратного комплекса AMS HT — резидент Технопарка Назарбаев Университета.',
      },
      defense: {
        name: 'Системы противодействия БПЛА',
        desc: 'Комплекс обнаружения и нейтрализации «Рейдана» обеспечивает мониторинг БПЛА в реальном времени со сканированием радиоэфира, автоматическим реагированием и настраиваемыми белыми списками дронов в радиусе до 2 км.',
      },
    },

    // Metrics
    metrics: {
      tag: 'Доказанный эффект',
      title: 'Измеримые результаты',
      subtitle: 'Показатели эффективности по результатам внедрений',
      items: [
        { value: '+50%', label: 'Эффективность охраны' },
        { value: '-40%', label: 'Снижение OPEX' },
        { value: '-30%', label: 'Хищения и инциденты' },
        { value: '-50%', label: 'Экономия CAPEX' },
      ],
    },

    // About
    about: {
      title: 'О компании ISL',
      subtitle: 'ТОО «Intellect Solutions Laboratory»',
      description:
        'ISL предоставляет комплексные решения по безопасности и мониторингу для энергетического и промышленного секторов Казахстана и стран СНГ. Мы сочетаем собственные программно-аппаратные системы, передовой ИИ и оптоволоконные технологии с профессиональным монтажом и технической поддержкой 24/7 по всем регионам.',
      descriptionExtra:
        'Наша команда обладает глубокой экспертизой в проектировании, развёртывании и обслуживании систем безопасности критической инфраструктуры — от мониторинга конструкций на EXPO-2017 до наблюдения за трубопроводами крупнейших нефтяных месторождений Казахстана.',
      stats: {
        cameras: '14 000+',
        camerasLabel: 'Камер под управлением',
        sensors: '1 000+',
        sensorsLabel: 'Датчиков установлено',
        projects: '15+',
        projectsLabel: 'Крупных проектов',
        uptime: '24/7',
        uptimeLabel: 'Техподдержка',
      },
      compliance: {
        title: 'Сертификация и соответствие',
        items: [
          { org: 'ISO 9001', detail: 'Управление качеством' },
          { org: 'ISO 27001', detail: 'Информационная безопасность' },
          { org: 'ISO 20000', detail: 'Управление IT-услугами' },
          { org: 'OHSAS 18001', detail: 'Охрана труда' },
          { org: 'NCOC CHESM', detail: 'Зарегистрированный подрядчик' },
          { org: 'TCO', detail: 'Одобренный поставщик' },
        ],
      },
    },

    // Projects
    clients: {
      title: 'Проекты и клиенты',
      subtitle: 'Нам доверяют лидеры энергетического, транспортного и государственного секторов СНГ',
      projects: [
        { name: 'EXPO-2017 Астана', detail: '188 датчиков', sector: 'Государство' },
        { name: 'Бакинское метро', detail: '800+ камер', sector: 'Транспорт' },
        { name: 'КаражанбасМунай', detail: 'Мониторинг месторождения', sector: 'Энергетика' },
        { name: 'СП «Казгермунай»', detail: 'Безопасность трубопроводов', sector: 'Энергетика' },
        { name: 'Forum Almaty', detail: '60 датчиков — 155 тыс. м²', sector: 'Коммерция' },
      ],
    },

    // Contact
    contact: {
      title: 'Свяжитесь с нами',
      subtitle: 'Готовы обсудить ваш проект? Напишите нам сегодня.',
      address: 'ул. Жанкожа Батыра 3а/1, Атырау 060000, Казахстан',
      phone: '+7 (708) 111 87 87',
      email: 'zhenis.uzakbayev@islab.kz',
      bin: 'БИН: 210240028575',
      form: {
        name: 'ФИО',
        email: 'Электронная почта',
        company: 'Компания',
        message: 'Сообщение',
        submit: 'Отправить запрос',
        thanks: 'Спасибо! Мы свяжемся с вами в течение 24 часов.',
      },
    },

    // Footer
    footer: {
      copyright: '© 2025 ТОО «Intellect Solutions Laboratory». Все права защищены.',
      bin: 'БИН: 210240028575',
    },
  },
}

export default translations
