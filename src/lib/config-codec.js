import { normalizeConfig } from '../data/catalog.js'

/**
 * Компактное кодирование сборки в query string.
 * m — модель, f — крой, t — ткань, c — цвет, h/p/d — детали,
 * e/et/ef/ez — вышивка, s — размер, cm/hh/cg/cl — мерки.
 */
const DETAIL_KEYS = { hood: 'h', pockets: 'p', drawstrings: 'd', neckline: 'n', sleeve: 'sl' }

export function encodeConfig(config) {
  const cfg = normalizeConfig(config)
  const params = new URLSearchParams()
  params.set('m', cfg.model)
  params.set('f', cfg.fit)
  params.set('t', cfg.fabric)
  params.set('c', cfg.color)
  Object.entries(cfg.details).forEach(([key, value]) => {
    params.set(DETAIL_KEYS[key] || key, value)
  })
  if (cfg.embroidery.enabled) {
    params.set('e', 'emb')
    params.set('et', cfg.embroidery.text)
    params.set('ef', cfg.embroidery.font)
    params.set('ez', cfg.embroidery.zone)
  }
  params.set('s', cfg.size)
  if (cfg.custom.enabled) {
    params.set('cm', '1')
    params.set('hh', cfg.custom.height)
    params.set('cg', cfg.custom.chest)
    params.set('cl', cfg.custom.length)
  }
  return params.toString()
}

export function decodeConfig(search) {
  const params = new URLSearchParams(search || '')
  if (!params.toString()) return null
  const details = {}
  Object.entries(DETAIL_KEYS).forEach(([key, token]) => {
    const v = params.get(token)
    if (v) details[key] = v
  })
  return normalizeConfig({
    model: params.get('m') || undefined,
    fit: params.get('f') || undefined,
    fabric: params.get('t') || undefined,
    color: params.get('c') || undefined,
    details,
    size: params.get('s') || undefined,
    embroidery: {
      enabled: params.get('e') === 'emb',
      text: params.get('et') || 'MF',
      font: params.get('ef') || 'grotesk',
      zone: params.get('ez') || 'chest',
    },
    custom: {
      enabled: params.get('cm') === '1',
      height: Number(params.get('hh')) || 178,
      chest: Number(params.get('cg')) || 96,
      length: Number(params.get('cl')) || 68,
    },
  })
}

export function shareUrl(config) {
  const base = `${window.location.origin}${import.meta.env.BASE_URL}builder`
  return `${base}?${encodeConfig(config)}`
}
