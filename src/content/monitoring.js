// Structural monitoring (АСМ) facts — AMS HT via the High tech XXI dealership.
// Rendered by the landing page (src/site/Home.jsx): licences in #documents,
// objects in #projects. Section copy lives in src/translations.js.
//
// Sources (iCloud: ISL/High tech XXI - Sensors/): certificate №1261 and its
// Appendix 1, permit KZ52VEH00006053, «Портфолио ТОО High tech XXI.pdf»,
// «Презентация АСМ 2026 Hi tech». Deliberately left out:
// - nothing else from the scans: page images are published (owner, 2026-10-13)
//   as public/assets/docs/*.jpg with an isl.kz watermark. The №1261 image shows
//   «действителен до 22.10.2026» — swap in the renewed certificate when it
//   arrives (re-render with pdftoppm -r 150, same file names);
// - sensor counts and floor areas — copied between objects in the source
//   deck (148 ×3, 188 ×2), so not reportable;
// - general-contractor contact people and phones.

// `ref` = number to look the document up by, `doc` = what it is, `issuer` = who
// issued it. `scans` = page images in public/assets/docs/<file>.jpg (+ -thumb.jpg),
// shown in the documents gallery; licences without scans are listed as text.
export const LICENSES = [
  {
    ru: {
      ref: '№1261 · KZ.02.01.01261-2021',
      doc: 'Сертификат об утверждении типа средств измерений',
      issuer: 'Комитет технического регулирования и метрологии МТИ РК',
      note: 'Автоматизированная система мониторинга зданий и сооружений «AMS HT» внесена в реестр государственной системы обеспечения единства измерений РК.',
    },
    en: {
      ref: '№1261 · KZ.02.01.01261-2021',
      doc: 'Measuring instrument type approval certificate',
      issuer: 'Committee for Technical Regulation and Metrology, Ministry of Trade and Integration of Kazakhstan',
      note: 'The AMS HT automated building and structure monitoring system is listed in Kazakhstan’s state register of measuring instruments.',
    },
    scans: [{ file: 'cert-1261', ru: 'KZ.02.01.01261-2021', en: 'KZ.02.01.01261-2021' }],
  },
  {
    ru: {
      ref: 'Приложение 1 к сертификату №1261',
      doc: 'Описание типа средства измерений',
      issuer: 'РГП «КазСтандарт»',
      note: 'Состав комплекса, метрологические характеристики и методика поверки AMS HT.',
    },
    en: {
      ref: 'Appendix 1 to certificate №1261',
      doc: 'Measuring instrument type description',
      issuer: 'KazStandard',
      note: 'AMS HT composition, metrological characteristics and verification procedure.',
    },
    scans: [
      { file: 'appendix-1', ru: 'Описание типа, лист 1', en: 'Type description, sheet 1' },
      { file: 'appendix-sensors', ru: 'Датчики AMS HT, лист 3', en: 'AMS HT sensors, sheet 3' },
    ],
  },
  {
    ru: {
      ref: 'KZ52VEH00006053 · 13.02.2017',
      doc: 'Разрешение на применение технического устройства',
      issuer: 'Комитет индустриального развития и промышленной безопасности МИР РК',
      note: 'Допуск AMS HT к применению на опасных производственных объектах (ст. 74 Закона РК «О гражданской защите»).',
    },
    en: {
      ref: 'KZ52VEH00006053 · 13.02.2017',
      doc: 'Permit to use a technical device',
      issuer: 'Committee for Industrial Development and Industrial Safety, Ministry of Investment and Development of Kazakhstan',
      note: 'Clears AMS HT for use at hazardous production facilities (Art. 74 of the Law on Civil Protection).',
    },
    scans: [
      { file: 'permit-ru', ru: 'Разрешение, рус.', en: 'Permit, Russian' },
      { file: 'permit-kz', ru: 'Рұқсат, каз.', en: 'Permit, Kazakh' },
    ],
  },
  {
    ru: {
      ref: 'III категория',
      doc: 'Государственная лицензия на строительно-монтажные работы',
      issuer: 'ТОО «High tech XXI»',
      note: 'Монтаж систем мониторинга на объектах строительства.',
    },
    en: {
      ref: 'Category III',
      doc: 'State licence for construction and installation works',
      issuer: 'High tech XXI LLP',
      note: 'Installation of monitoring systems on construction sites.',
    },
  },
  {
    ru: {
      ref: 'AMS HT Viewer',
      doc: 'Программа визуализации и анализа показаний',
      issuer: 'ТОО «High tech XXI»',
      note: 'Собственное ПО комплекса: показания датчиков, история и пороги тревоги.',
    },
    en: {
      ref: 'AMS HT Viewer',
      doc: 'Data visualisation and analysis software',
      issuer: 'High tech XXI LLP',
      note: 'The system’s own software: sensor readings, history and alarm thresholds.',
    },
  },
]

// Objects from the High tech XXI reference list and deck. `photo` is set only
// where the image rights are clear (EXPO; Shymkent Plaza, owner-supplied). The
// akim deck has photos for six more (Forum, Зелёный квартал, Жекпе-жек,
// Талдыкорган, Кенкияк, ШНПЗ) with unclear rights — not published. `city` is
// null where the source does not name one.
export const CASES = [
  {
    photo: '/assets/monitoring/expo.jpg',
    gc: 'ТОО «АБК Курылыс-1» (Bi Construction), ТОО «СК Базис»',
    ru: { name: 'EXPO-2017, павильоны C1 и C2', city: 'Астана', sector: 'Выставочные комплексы' },
    en: { name: 'EXPO-2017, pavilions C1 and C2', city: 'Astana', sector: 'Exhibition venues' },
  },
  {
    photo: null,
    gc: 'ТОО «А-ТА Строй»',
    ru: { name: 'ТРЦ «Forum Almaty»', city: 'Алматы', sector: 'Торговые центры' },
    en: { name: 'Forum Almaty mall', city: 'Almaty', sector: 'Shopping centres' },
  },
  {
    photo: '/assets/monitoring/shymkent.jpg',
    gc: 'ТОО «TS Development Shymkent»',
    ru: { name: 'ТРЦ «Shymkent Plaza»', city: 'Шымкент', sector: 'Торговые центры' },
    en: { name: 'Shymkent Plaza mall', city: 'Shymkent', sector: 'Shopping centres' },
  },
  {
    photo: null,
    gc: 'ТОО «Expo Village»',
    ru: { name: 'МЖК «Зелёный квартал»', city: 'Астана', sector: 'Жилые комплексы' },
    en: { name: 'Green Quarter residential complex', city: 'Astana', sector: 'Residential' },
  },
  {
    photo: null,
    gc: 'ТОО «АБК Курылыс-1» (Bi Construction)',
    ru: { name: 'Дворец единоборств «Жекпе-жек»', city: 'Астана', sector: 'Спортивные объекты' },
    en: { name: 'Jekpe-Jek combat sports arena', city: 'Astana', sector: 'Sports venues' },
  },
  {
    photo: null,
    gc: 'ТОО «KazSMU» (Bazis Construction)',
    ru: { name: 'Крытый плавательный бассейн', city: 'Талдыкорган', sector: 'Спортивные объекты' },
    en: { name: 'Indoor swimming pool', city: 'Taldykorgan', sector: 'Sports venues' },
  },
  {
    photo: null,
    gc: null,
    ru: { name: 'ГНПС «Кенкияк»', city: 'Актюбинская область', sector: 'Нефть и газ' },
    en: { name: 'Kenkiyak oil pumping station', city: 'Aktobe region', sector: 'Oil & gas' },
  },
  {
    photo: null,
    gc: null,
    ru: { name: 'Шымкентский НПЗ', city: 'Шымкент', sector: 'Нефть и газ' },
    en: { name: 'Shymkent oil refinery', city: 'Shymkent', sector: 'Oil & gas' },
  },
  {
    photo: null,
    gc: 'ТОО «U-Con Three» (Bi Construction)',
    ru: { name: 'Стадион на 7 000 мест', city: 'Туркестан', sector: 'Спортивные объекты' },
    en: { name: '7,000-seat stadium', city: 'Turkestan', sector: 'Sports venues' },
  },
  {
    photo: null,
    gc: 'ТОО «U-Con Three» (Bi Construction)',
    ru: { name: 'Драматический театр', city: 'Туркестан', sector: 'Культура' },
    en: { name: 'Drama theatre', city: 'Turkestan', sector: 'Culture' },
  },
  {
    photo: null,
    gc: 'ТОО «СК Базис»',
    ru: { name: 'Музей Х. А. Яссауи', city: 'Туркестан', sector: 'Культура' },
    en: { name: 'Khoja Akhmet Yassawi museum', city: 'Turkestan', sector: 'Culture' },
  },
  {
    photo: null,
    gc: 'ТОО «U-Con One» (Bi Construction)',
    ru: { name: 'Лечебно-оздоровительный комплекс «Алатау»', city: null, sector: 'Здравоохранение' },
    en: { name: 'Alatau health resort', city: null, sector: 'Healthcare' },
  },
  {
    photo: null,
    gc: 'SEMBOL',
    ru: { name: 'Новый железнодорожный вокзал (проектное решение)', city: 'Астана', sector: 'Транспорт' },
    en: { name: 'New railway station (design solution)', city: 'Astana', sector: 'Transport' },
  },
]
