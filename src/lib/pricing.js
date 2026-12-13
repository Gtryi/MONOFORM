import {
  CUSTOM_PRICE,
  DEFAULT_CONFIG,
  EMBROIDERY,
  FABRICS,
  MODELS,
  normalizeConfig,
  detailGroup,
  defaultDetails,
} from '../data/catalog.js'

export function formatPrice(value) {
  return `${Math.round(value).toLocaleString('ru-RU').replace(/\u00A0/g, ' ')} ₽`
}

/** Стоимость сборки по всем выбранным параметрам. */
export function priceBreakdown(config, qty = 1) {
  const cfg = normalizeConfig(config)
  const model = MODELS.find((m) => m.id === cfg.model) || MODELS[0]
  const fabric = FABRICS.find((f) => f.id === cfg.fabric) || FABRICS[0]
  const rows = [{ label: model.name, value: model.price }]

  if (fabric.price) rows.push({ label: `Ткань ${fabric.label}`, value: fabric.price })

  ;(cfg.details ? Object.keys(cfg.details) : []).forEach((key) => {
    const group = detailGroup(cfg.model, key)
    const option = group?.options.find((o) => o.id === cfg.details[key])
    if (option?.price) rows.push({ label: `${group.label}: ${option.label}`, value: option.price })
  })

  if (cfg.embroidery.enabled) {
    rows.push({ label: 'Минималистичная вышивка', value: EMBROIDERY.enabledPrice })
  }
  if (cfg.custom.enabled) rows.push({ label: 'Индивидуальные мерки', value: CUSTOM_PRICE })

  const unit = rows.reduce((sum, r) => sum + r.value, 0)
  return { rows, unit, total: unit * qty }
}

export function priceOf(config, qty = 1) {
  return priceBreakdown(config, qty).total
}

const MONTHS = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
]

/** Прибавляет N рабочих дней (пропускает сб и вс). */
export function addBusinessDays(date, days) {
  const d = new Date(date)
  let added = 0
  while (added < days) {
    d.setDate(d.getDate() + 1)
    const dow = d.getDay()
    if (dow !== 0 && dow !== 6) added += 1
  }
  return d
}

export function formatShipDate(date = new Date(), days = 4) {
  const d = addBusinessDays(date, days)
  return `${d.getDate()} ${MONTHS[d.getMonth()]}`
}

export function shipDateISO(days = 4) {
  return addBusinessDays(new Date(), days).toISOString()
}

export function defaultConfigFor(modelId) {
  return normalizeConfig({
    ...DEFAULT_CONFIG,
    model: modelId,
    details: defaultDetails(modelId),
  })
}
