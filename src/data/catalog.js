// Каталог параметров конструктора MONOFORM

export const MODELS = [
  {
    id: 'hoodie',
    name: 'Худи',
    note: 'Классика с капюшоном',
    price: 6900,
    weight: '460 г/м² в максимуме',
    desc: 'Свободная посадка, капюшон на подкладке, манжеты и пояс из плотного риба.',
  },
  {
    id: 'zip',
    name: 'Зип-худи',
    note: 'Молния и два кармана',
    price: 7600,
    weight: 'от 320 г/м²',
    desc: 'Молния YKK в тон ткани, капюшон с отворотом и скрытые карманы в швах.',
  },
  {
    id: 'sweatshirt',
    name: 'Свитшот',
    note: 'Без капюшона',
    price: 5900,
    weight: 'от 320 г/м²',
    desc: 'Чистые линии, круглый ворот риб, свободная линия плеча.',
  },
  {
    id: 'tee',
    name: 'Футболка оверсайз',
    note: 'Лёгкий джерси',
    price: 3900,
    weight: '220–320 г/м²',
    desc: 'Спущенное плечо, плотный ворот, широкая прямая спинка.',
  },
]

export const FITS = [
  {
    id: 'classic',
    name: 'Classic',
    note: 'По фигуре',
    desc: 'Повторяет линию плеча и корпуса. Без лишнего объёма в груди и поясе.',
    scale: { x: 1, y: 1 },
  },
  {
    id: 'relaxed',
    name: 'Relaxed',
    note: 'Свободный',
    desc: 'Свобода на 6–8 см в груди. Плечо опущено на 2 см, рукав садится мягко.',
    scale: { x: 1.07, y: 1.01 },
  },
  {
    id: 'boxy',
    name: 'Boxy / Oversize',
    note: 'Широкий и укороченный',
    desc: 'Прямая широкая спинка, укороченная длина на 4 см. Объём в груди +14 см.',
    scale: { x: 1.16, y: 0.9 },
  },
]

export const FABRICS = [
  {
    id: 'loopback320',
    name: 'Футер 3-нитка, петля',
    weight: 320,
    price: 0,
    label: '320 г/м²',
    desc: 'Плотный, но дышащий хлопок 100%. Держит форму, не тянется в носке.',
    detail: 'Классический выбор на каждый день. Гладкая петля с изнанки.',
    texture: 0.22,
  },
  {
    id: 'brushed460',
    name: 'Футер 3-нитка, начёс',
    weight: 460,
    price: 600,
    label: '460 г/м²',
    desc: 'Мягкий начёс внутри, верхняя сторона с рельефной текстурой.',
    detail: 'Плотный, тёплый, «худиный». Для затяжной осени и зимы.',
    texture: 0.4,
  },
]

export const COLORS = [
  { id: 'milk', name: 'Молочный', hex: '#E7E0D4', ring: true, ink: '#2b2b2b' },
  { id: 'graphite', name: 'Графит', hex: '#4B4C4E', ink: '#f3f1ed' },
  { id: 'black', name: 'Чёрный', hex: '#1B1B1C', ink: '#f3f1ed' },
  { id: 'khaki', name: 'Хаки', hex: '#77745E', ink: '#f3f1ed' },
  { id: 'dusty', name: 'Пыльно-синий', hex: '#66798C', ink: '#f3f1ed' },
  { id: 'terracotta', name: 'Терракота', hex: '#A85F46', ink: '#f3f1ed' },
  { id: 'stone', name: 'Тёплый серый', hex: '#A5A29A', ink: '#242424' },
  { id: 'lavender', name: 'Лавандовый', hex: '#A79EB4', ink: '#242424' },
  { id: 'mustard', name: 'Горчица', hex: '#BE9450', ink: '#242424' },
  { id: 'forest', name: 'Тёмно-зелёный', hex: '#3D4A3F', ink: '#f3f1ed' },
]

export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

export const SIZE_TABLE = [
  { size: 'XS', chest: 84, waist: 72, length: 62 },
  { size: 'S', chest: 90, waist: 78, length: 65 },
  { size: 'M', chest: 96, waist: 84, length: 68 },
  { size: 'L', chest: 102, waist: 90, length: 71 },
  { size: 'XL', chest: 110, waist: 98, length: 74 },
  { size: 'XXL', chest: 118, waist: 106, length: 77 },
]

export const DETAIL_SCHEMAS = {
  hoodie: [
    {
      key: 'hood',
      label: 'Капюшон',
      tooltip: 'Стандартный — один слой футера с подкладкой. Объёмный — двойной слой, держит форму и создаёт архитектурный силуэт.',
      options: [
        { id: 'standard', label: 'Стандартный', price: 0 },
        { id: 'double', label: 'Двойной объёмный', price: 300 },
      ],
    },
    {
      key: 'pockets',
      label: 'Карманы',
      tooltip: 'Кенгуру — накладной карман спереди. Скрытые — в боковых швах, не нарушают линию изделия.',
      options: [
        { id: 'kangaroo', label: 'Кенгуру', price: 0 },
        { id: 'hidden', label: 'Скрытые в швах', price: 0 },
        { id: 'none', label: 'Без карманов', price: 0 },
      ],
    },
    {
      key: 'drawstrings',
      label: 'Шнурки',
      tooltip: 'Контрастные шнурки — акцент на цвете. В цвет ткани — полностью бесшовный вид.',
      options: [
        { id: 'tone', label: 'В цвет ткани', price: 0 },
        { id: 'contrast', label: 'Контрастные', price: 0 },
        { id: 'none', label: 'Без шнурков', price: 0 },
      ],
    },
  ],
  zip: [
    {
      key: 'hood',
      label: 'Капюшон',
      tooltip: 'Стандартный капюшон или двойной объёмный, который держит форму без шнурков.',
      options: [
        { id: 'standard', label: 'Стандартный', price: 0 },
        { id: 'double', label: 'Двойной объёмный', price: 300 },
      ],
    },
    {
      key: 'pockets',
      label: 'Карманы',
      tooltip: 'Карманы в боковых швах удобны для телефона. Кенгуру — заметный накладной карман.',
      options: [
        { id: 'hidden', label: 'Скрытые в швах', price: 0 },
        { id: 'kangaroo', label: 'Кенгуру', price: 0 },
        { id: 'none', label: 'Без карманов', price: 0 },
      ],
    },
    {
      key: 'drawstrings',
      label: 'Шнурки',
      tooltip: 'Шнурок проходит по краю капюшона и выходит на грудь.',
      options: [
        { id: 'tone', label: 'В цвет ткани', price: 0 },
        { id: 'contrast', label: 'Контрастные', price: 0 },
        { id: 'none', label: 'Без шнурков', price: 0 },
      ],
    },
  ],
  sweatshirt: [
    {
      key: 'neckline',
      label: 'Горловина',
      tooltip: 'Стандартная манжета из риба 2×2 или широкая плотная манжета — более собранный вид.',
      options: [
        { id: 'standard', label: 'Стандартная', price: 0 },
        { id: 'wide', label: 'Широкая', price: 0 },
      ],
    },
    {
      key: 'pockets',
      label: 'Карманы',
      tooltip: 'Накладной карман кенгуру или аккуратные карманы, спрятанные в боковых швах.',
      options: [
        { id: 'kangaroo', label: 'Кенгуру', price: 0 },
        { id: 'hidden', label: 'Скрытые в швах', price: 0 },
        { id: 'none', label: 'Без карманов', price: 0 },
      ],
    },
  ],
  tee: [
    {
      key: 'neckline',
      label: 'Горловина',
      tooltip: 'Широкий плотный риб держит форму дольше и не растягивается после стирки.',
      options: [
        { id: 'standard', label: 'Стандартная', price: 0 },
        { id: 'wide', label: 'Широкий плотный риб', price: 200 },
      ],
    },
    {
      key: 'sleeve',
      label: 'Длина рукава',
      tooltip: 'Удлинённый рукав доходит до локтя — силуэт ближе к оверсайз-футболке.',
      options: [
        { id: 'standard', label: 'Стандартный', price: 0 },
        { id: 'long', label: 'Удлинённый до локтя', price: 0 },
      ],
    },
  ],
}

export const EMBROIDERY = {
  enabledPrice: 450,
  maxLength: 12,
  fonts: [
    { id: 'grotesk', name: 'Grotesk', cls: 'font-sans', family: '"Inter", Helvetica, Arial, sans-serif', weight: 600, spacing: 2 },
    { id: 'serif', name: 'Serif', family: 'Georgia, "Times New Roman", serif', weight: 400, spacing: 1 },
  ],
  zones: [
    { id: 'chest', name: 'Грудь слева' },
    { id: 'cuff', name: 'Манжет рукава' },
    { id: 'hood', name: 'Край капюшона' },
  ],
}

export const CUSTOM_PRICE = 500

export const DEFAULT_CONFIG = {
  model: 'hoodie',
  fit: 'relaxed',
  fabric: 'loopback320',
  color: 'graphite',
  details: {},
  embroidery: { enabled: false, text: 'MF', font: 'grotesk', zone: 'chest' },
  size: 'M',
  custom: { enabled: false, height: 178, chest: 96, length: 68 },
}

/** Дефолтные детали для модели — первая опция каждой группы. */
export function defaultDetails(modelId) {
  const schema = DETAIL_SCHEMAS[modelId] || []
  return schema.reduce((acc, group) => {
    acc[group.key] = group.options[0].id
    return acc
  }, {})
}

export function normalizeConfig(input) {
  const cfg = {
    ...DEFAULT_CONFIG,
    ...input,
    embroidery: { ...DEFAULT_CONFIG.embroidery, ...(input?.embroidery || {}) },
    custom: { ...DEFAULT_CONFIG.custom, ...(input?.custom || {}) },
  }
  if (!MODELS.some((m) => m.id === cfg.model)) cfg.model = DEFAULT_CONFIG.model
  if (!FITS.some((f) => f.id === cfg.fit)) cfg.fit = DEFAULT_CONFIG.fit
  if (!FABRICS.some((f) => f.id === cfg.fabric)) cfg.fabric = DEFAULT_CONFIG.fabric
  if (!COLORS.some((c) => c.id === cfg.color)) cfg.color = DEFAULT_CONFIG.color
  if (!SIZES.includes(cfg.size)) cfg.size = DEFAULT_CONFIG.size
  const schema = DETAIL_SCHEMAS[cfg.model]
  const details = {}
  schema.forEach((g) => {
    const val = input?.details?.[g.key]
    details[g.key] = g.options.some((o) => o.id === val) ? val : g.options[0].id
  })
  cfg.details = details
  if (!EMBROIDERY.fonts.some((f) => f.id === cfg.embroidery.font)) cfg.embroidery.font = 'grotesk'
  if (!EMBROIDERY.zones.some((z) => z.id === cfg.embroidery.zone)) cfg.embroidery.zone = 'chest'
  cfg.embroidery.text = String(cfg.embroidery.text || '').slice(0, EMBROIDERY.maxLength)
  const custom = cfg.custom
  custom.height = clamp(Number(custom.height) || 178, 140, 210)
  custom.chest = clamp(Number(custom.chest) || 96, 70, 150)
  custom.length = clamp(Number(custom.length) || 68, 45, 100)
  return cfg
}

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v))
}

/** modelId необязателен, если details уже содержат ключи. */
export function newConfig(partial = {}) {
  const model = partial.model || DEFAULT_CONFIG.model
  return normalizeConfig({
    ...partial,
    details: { ...defaultDetails(model), ...(partial.details || {}) },
  })
}

export function makeConfig(modelId) {
  return newConfig({ model: modelId })
}

export const PRESETS = [
  {
    id: 'graphite-oversize',
    name: 'Оверсайз-худи «Графит»',
    tagline: '460 г/м², двойной капюшон',
    badge: 'Бестселлер',
    config: newConfig({
      model: 'hoodie', fit: 'boxy', fabric: 'brushed460', color: 'graphite',
      details: { hood: 'double', pockets: 'kangaroo', drawstrings: 'tone' }, size: 'L',
    }),
  },
  {
    id: 'milk-zip',
    name: 'Зип-худи «Молочный минимал»',
    tagline: '320 г/м², скрытые карманы',
    badge: 'Новое',
    config: newConfig({
      model: 'zip', fit: 'relaxed', fabric: 'loopback320', color: 'milk',
      details: { hood: 'standard', pockets: 'hidden', drawstrings: 'none' }, size: 'M',
    }),
  },
  {
    id: 'terracotta-crew',
    name: 'Свитшот «Терракота»',
    tagline: 'Вышивка: инициалы, 320 г/м²',
    badge: '',
    config: newConfig({
      model: 'sweatshirt', fit: 'classic', fabric: 'loopback320', color: 'terracotta',
      details: { neckline: 'wide', pockets: 'none' }, size: 'M',
      embroidery: { enabled: true, text: 'MF', font: 'serif', zone: 'chest' },
    }),
  },
  {
    id: 'black-tee',
    name: 'Футболка «Чёрный»',
    tagline: 'Плотный риб, оверсайз',
    badge: 'Бестселлер',
    config: newConfig({
      model: 'tee', fit: 'boxy', fabric: 'loopback320', color: 'black',
      details: { neckline: 'wide', sleeve: 'standard' }, size: 'L',
    }),
  },
  {
    id: 'dusty-hoodie',
    name: 'Худи «Пыльно-синий»',
    tagline: 'Контрастные шнурки',
    badge: '',
    config: newConfig({
      model: 'hoodie', fit: 'relaxed', fabric: 'loopback320', color: 'dusty',
      details: { hood: 'double', pockets: 'hidden', drawstrings: 'contrast' }, size: 'M',
    }),
  },
  {
    id: 'khaki-tee',
    name: 'Футболка «Хаки»',
    tagline: 'Удлинённый рукав',
    badge: '',
    config: newConfig({
      model: 'tee', fit: 'boxy', fabric: 'loopback320', color: 'khaki',
      details: { neckline: 'wide', sleeve: 'long' }, size: 'M',
      embroidery: { enabled: true, text: '1998', font: 'grotesk', zone: 'chest' },
    }),
  },
]

export function modelById(id) {
  return MODELS.find((m) => m.id === id) || MODELS[0]
}
export function fitById(id) {
  return FITS.find((f) => f.id === id) || FITS[0]
}
export function fabricById(id) {
  return FABRICS.find((f) => f.id === id) || FABRICS[0]
}
export function colorById(id) {
  return COLORS.find((c) => c.id === id) || COLORS[0]
}
export function detailGroup(modelId, key) {
  return (DETAIL_SCHEMAS[modelId] || []).find((g) => g.key === key)
}
export function detailOption(modelId, key, id) {
  const g = detailGroup(modelId, key)
  return g?.options.find((o) => o.id === id) || g?.options[0]
}
