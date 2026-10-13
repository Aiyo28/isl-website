// Intent-driven scenario page content — design-agnostic on purpose.
//
// This module owns titles/H1s/copy/FAQ for each high-intent B2B search
// scenario. It references real services, industries, and case studies by
// key/index into src/translations.js rather than duplicating or inventing
// facts — ScenarioPage.jsx resolves those keys against the live `t` object
// at render time, so this file never gets out of sync with the real content.
//
// Re-skin note: when the client picks a final design variant, only the page
// *component* (currently src/designs/Design4/ScenarioPage.jsx) needs a
// rewrite in the new design's markup/CSS. This data module — and the
// keyword/H1/slug/FAQ strategy it encodes — carries over unchanged.

export const SCENARIOS = [
  {
    slug: 'videonablyudenie-promyshlennyh-obektov',
    serviceKeys: ['vision', 'faceRecognition'],
    industryNames: {
      ru: ['Критическая инфраструктура', 'Нефть и газ'],
      en: ['Critical Infrastructure', 'Oil & Gas'],
    },
    caseStudyIndex: null,
    ru: {
      title: 'Видеонаблюдение для промышленных объектов | ISL',
      h1: 'Видеонаблюдение для промышленных объектов',
      breadcrumb: 'Видеонаблюдение для промышленных объектов',
      metaDescription:
        'Видеонаблюдение для промышленных объектов от ISL: платформа ISL VISION с распознаванием лиц, контролем периметра и круглосуточным мониторингом для энергетической и промышленной инфраструктуры Казахстана.',
      intro:
        'Видеонаблюдение для промышленных объектов требует не просто камер, а платформы, которая отличает угрозу от рутины. ISL VISION — наша AI-платформа видеоаналитики — объединяет распознавание лиц, контроль периметра, детекцию дыма и огня и круглосуточный мониторинг из единого диспетчерского центра для критической инфраструктуры и нефтегазовых объектов Казахстана.',
      faq: [
        {
          q: 'Можно ли интегрировать ISL VISION с уже установленными камерами?',
          a: 'Да, платформа рассчитана на интеграцию с существующей инфраструктурой видеонаблюдения без полной замены оборудования.',
        },
        {
          q: 'Что входит в мониторинг, кроме записи видео?',
          a: 'Ситуационная аналитика, детекция дыма и огня, оповещения о нарушении периметра и распознавание лиц — из единого диспетчерского центра, круглосуточно.',
        },
      ],
    },
    en: {
      title: 'Video Surveillance for Industrial Facilities | ISL',
      h1: 'Video Surveillance for Industrial Facilities',
      breadcrumb: 'Video Surveillance for Industrial Facilities',
      metaDescription:
        'Video surveillance for industrial facilities from ISL: the ISL VISION platform with facial recognition, perimeter control, and 24/7 monitoring for Kazakhstan’s energy and industrial infrastructure.',
      intro:
        'Video surveillance for industrial facilities needs more than cameras — it needs a platform that tells threats apart from routine. ISL VISION, our AI-powered video analytics platform, combines facial recognition, perimeter control, smoke & fire detection, and 24/7 monitoring from a single operations center for critical infrastructure and oil & gas sites across Kazakhstan.',
      faq: [
        {
          q: 'Can ISL VISION integrate with cameras we already have installed?',
          a: 'Yes — the platform is built to integrate with existing surveillance infrastructure rather than requiring a full hardware replacement.',
        },
        {
          q: 'What does monitoring cover beyond video recording?',
          a: 'Situational analytics, smoke & fire detection, perimeter breach alerts, and facial recognition — from a single operations center, 24/7.',
        },
      ],
    },
    kk: {
      heading: 'Өнеркәсіптік нысандар үшін бейнебақылау',
      terms: ['бейнебақылау', 'өнеркәсіптік қауіпсіздік', 'периметрді бақылау'],
    },
  },
  {
    slug: 'videoanalitika-neftegazovyh-obektov',
    serviceKeys: ['vision', 'monitoring'],
    industryNames: {
      ru: ['Нефть и газ'],
      en: ['Oil & Gas'],
    },
    caseStudyIndex: 0, // KarazhanbasMunai
    ru: {
      title: 'Видеоаналитика для нефтегазовых объектов | ISL',
      h1: 'Видеоаналитика для нефтегазовых объектов',
      breadcrumb: 'Видеоаналитика для нефтегазовых объектов',
      metaDescription:
        'Видеоаналитика для нефтегазовых объектов Казахстана: ISL VISION и мониторинг трубопроводов на базе оптоволоконных технологий. Внедрено на месторождении КаражанбасМунай.',
      intro:
        'Видеоаналитика для нефтегазовых объектов Казахстана — это ISL VISION в связке с мониторингом трубопроводов и сооружений на базе оптоволоконных технологий (DTS, DAS, DSS). Решение уже внедрено на месторождении КаражанбасМунай.',
      faq: [
        {
          q: 'Есть ли подтверждённые внедрения в нефтедобыче?',
          a: 'Да — ISL VISION развёрнута на объектах нефтедобычи КаражанбасМунай, где достигнуто значительное сокращение инцидентов несанкционированного доступа и простоев.',
        },
        {
          q: 'Как связаны видеоаналитика и мониторинг трубопроводов?',
          a: 'ISL VISION закрывает периметр и доступ, а мониторинг на базе AMS HT и оптоволоконных технологий (DTS/DAS/DSS) — состояние самих трубопроводов и сооружений. Оба решения управляются из единого центра.',
        },
      ],
    },
    en: {
      title: 'Video Analytics for Oil & Gas Facilities | ISL',
      h1: 'Video Analytics for Oil & Gas Facilities',
      breadcrumb: 'Video Analytics for Oil & Gas Facilities',
      metaDescription:
        'Video analytics for Kazakhstan’s oil & gas facilities: ISL VISION paired with fiber-optic pipeline monitoring. Deployed at the KarazhanbasMunai oil field.',
      intro:
        'Video analytics for Kazakhstan’s oil & gas facilities means ISL VISION paired with structural and pipeline monitoring built on fiber optic technologies (DTS, DAS, DSS). The combination is already deployed at the KarazhanbasMunai oil field.',
      faq: [
        {
          q: 'Is there a proven deployment in oil extraction?',
          a: 'Yes — ISL VISION runs across KarazhanbasMunai oil extraction facilities, where it achieved a significant reduction in unauthorized access incidents and downtime.',
        },
        {
          q: 'How do video analytics and pipeline monitoring work together?',
          a: 'ISL VISION covers perimeter and access; the AMS HT fiber-optic monitoring complex (DTS/DAS/DSS) covers the physical condition of pipelines and structures. Both run from one operations center.',
        },
      ],
    },
    kk: {
      heading: 'Мұнай-газ нысандары үшін бейнеаналитика',
      terms: ['бейнеаналитика', 'мұнай-газ', 'құбыр мониторингі'],
    },
  },
  {
    slug: 'skud-dlya-predpriyatiya',
    serviceKeys: ['faceRecognition'],
    industryNames: {
      ru: ['Критическая инфраструктура', 'Государство и оборона'],
      en: ['Critical Infrastructure', 'Government & Defense'],
    },
    caseStudyIndex: null,
    ru: {
      title: 'СКУД для предприятия | ISL',
      h1: 'СКУД для предприятия',
      breadcrumb: 'СКУД для предприятия',
      metaDescription:
        'СКУД для предприятия от ISL: биометрическая идентификация, интеграция с турникетами и шлагбаумами, централизованное управление доступом для промышленных и государственных объектов.',
      intro:
        'СКУД для предприятия от ISL — это биометрическая идентификация, учёт персонала и управление зонами ограниченного доступа, интегрированные с турникетами, шлагбаумами и централизованной платформой управления доступом.',
      faq: [
        {
          q: 'С каким оборудованием интегрируется система?',
          a: 'С турникетами, шлагбаумами и централизованными платформами управления доступом на объекте.',
        },
        {
          q: 'Подходит ли СКУД для объектов с ограниченным доступом?',
          a: 'Да — биометрическая идентификация и учёт персонала рассчитаны именно на управление зонами ограниченного доступа на промышленных и государственных объектах.',
        },
      ],
    },
    en: {
      title: 'Access Control Systems for Enterprise | ISL',
      h1: 'Access Control Systems for Enterprise',
      breadcrumb: 'Access Control Systems for Enterprise',
      metaDescription:
        'Enterprise access control from ISL: biometric identification integrated with turnstiles and barriers, and centralized access management for industrial and government facilities.',
      intro:
        'Enterprise access control from ISL combines biometric identification, personnel tracking, and restricted-zone management, integrated with turnstiles, barriers, and a centralized access management platform.',
      faq: [
        {
          q: 'What hardware does the system integrate with?',
          a: 'Turnstiles, barriers, and centralized access management platforms already on site.',
        },
        {
          q: 'Is this suited to restricted-access facilities?',
          a: 'Yes — biometric identification and personnel tracking are built specifically for managing restricted zones at industrial and government facilities.',
        },
      ],
    },
    kk: {
      heading: 'Кәсіпорын үшін ЖКБК',
      terms: ['кіру-шығу бақылау', 'биометрия', 'қолжетімділікті басқару'],
    },
  },
  {
    slug: 'zashita-ot-bpla-promyshlennyh-obektov',
    serviceKeys: ['defense'],
    industryNames: {
      ru: ['Нефть и газ', 'Критическая инфраструктура'],
      en: ['Oil & Gas', 'Critical Infrastructure'],
    },
    caseStudyIndex: null,
    ru: {
      title: 'Защита от БПЛА для промышленных объектов | ISL',
      h1: 'Защита от БПЛА для промышленных объектов',
      breadcrumb: 'Защита от БПЛА для промышленных объектов',
      metaDescription:
        'Защита от БПЛА для промышленных объектов: комплекс «Рейдана» от ISL — обнаружение и нейтрализация дронов в реальном времени, сканирование радиоэфира, радиус до 2 км.',
      intro:
        'Защита от БПЛА для промышленных объектов Казахстана обеспечивается комплексом «Рейдана» — обнаружение и нейтрализация в реальном времени со сканированием радиоэфира, автоматическим реагированием и настраиваемыми белыми списками дронов в радиусе до 2 км.',
      faq: [
        {
          q: 'Какой радиус действия у комплекса «Рейдана»?',
          a: 'До 2 км, с мониторингом БПЛА в реальном времени и автоматическим реагированием на угрозу.',
        },
        {
          q: 'Можно ли разрешить полёт собственных дронов объекта?',
          a: 'Да — комплекс поддерживает настраиваемые белые списки дронов, чтобы не мешать разрешённым операциям на объекте.',
        },
      ],
    },
    en: {
      title: 'Anti-Drone Defense for Industrial Facilities | ISL',
      h1: 'Anti-Drone Defense for Industrial Facilities',
      breadcrumb: 'Anti-Drone Defense for Industrial Facilities',
      metaDescription:
        'Anti-drone defense for industrial facilities: ISL’s "Reidana" complex — real-time UAV detection and neutralization, radio ether scanning, up to 2km radius.',
      intro:
        'Anti-drone defense for Kazakhstan’s industrial facilities runs on the "Reidana" detection and neutralization complex — real-time UAV monitoring with radio ether scanning, automated threat response, and configurable drone whitelisting across a 2km operational radius.',
      faq: [
        {
          q: 'What’s the operational radius of the "Reidana" complex?',
          a: 'Up to 2km, with real-time UAV monitoring and automated response to detected threats.',
        },
        {
          q: 'Can a site’s own drones be exempted?',
          a: 'Yes — the complex supports configurable drone whitelisting so authorized site operations aren’t disrupted.',
        },
      ],
    },
    kk: {
      heading: 'Өнеркәсіптік нысандарды ұшқышсыз ұшу аппараттарынан қорғау',
      terms: ['ҰҰА-дан қорғау', 'дрон анықтау', 'радиус 2 км'],
    },
  },
  {
    slug: 'bezopasnost-atyrau',
    serviceKeys: ['vision', 'monitoring', 'defense'],
    industryNames: {
      ru: ['Нефть и газ'],
      en: ['Oil & Gas'],
    },
    caseStudyIndex: null,
    isLocal: true,
    ru: {
      title: 'Системы безопасности в Атырау | ISL',
      h1: 'Системы безопасности в Атырау',
      breadcrumb: 'Системы безопасности в Атырау',
      metaDescription:
        'ISL — Intellect Solutions Laboratory зарегистрирована в Атырау. Видеоаналитика, мониторинг трубопроводов, защита от БПЛА и контроль доступа для энергетических объектов региона.',
      intro:
        'ISL — Intellect Solutions Laboratory зарегистрирована в Атырау и обслуживает энергетические и промышленные предприятия региона: видеоаналитика, мониторинг трубопроводов, защита от БПЛА и контроль доступа — с технической поддержкой 24/7.',
      faq: [
        {
          q: 'В каких регионах Казахстана работает ISL?',
          a: 'Штаб-квартира ISL расположена в Атырау; техническая поддержка и монтаж охватывают все регионы Казахстана.',
        },
        {
          q: 'Как связаться с ISL в Атырау?',
          a: 'Контакты и адрес офиса указаны в разделе «Контакты» ниже на этой странице.',
        },
      ],
    },
    en: {
      title: 'Security Systems in Atyrau | ISL',
      h1: 'Security Systems in Atyrau',
      breadcrumb: 'Security Systems in Atyrau',
      metaDescription:
        'ISL — Intellect Solutions Laboratory is headquartered in Atyrau. Video analytics, pipeline monitoring, anti-drone defense, and access control for the region’s energy facilities.',
      intro:
        'ISL — Intellect Solutions Laboratory is headquartered in Atyrau and serves the region’s energy and industrial enterprises: video analytics, pipeline monitoring, anti-drone defense, and access control, backed by 24/7 technical support.',
      faq: [
        {
          q: 'Which regions of Kazakhstan does ISL cover?',
          a: 'ISL’s headquarters is in Atyrau; installation and technical support cover all regions of Kazakhstan.',
        },
        {
          q: 'How do I reach ISL in Atyrau?',
          a: 'Office contact details and address are listed in the Contact section below on this page.',
        },
      ],
    },
    kk: {
      heading: 'Атыраудағы қауіпсіздік жүйелері',
      terms: ['Атырау', 'қауіпсіздік жүйелері', 'мұнай-газ нысандары'],
    },
  },
]

export function getScenarioBySlug(slug) {
  return SCENARIOS.find((s) => s.slug === slug) || null
}
