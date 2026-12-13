import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import {
  COLORS, DETAIL_SCHEMAS, EMBROIDERY, FABRICS, FITS, MODELS, SIZES, SIZE_TABLE,
  colorById, defaultDetails, fabricById, fitById, modelById, normalizeConfig,
} from '../data/catalog.js'
import { formatPrice, formatShipDate, priceBreakdown } from '../lib/pricing.js'
import { decodeConfig, encodeConfig, shareUrl } from '../lib/config-codec.js'
import { useCart } from '../store/CartContext.jsx'
import GarmentPreview from '../components/GarmentPreview.jsx'
import { Button, Eyebrow, Info, Modal, OptionPill, useToast } from '../components/ui.jsx'

function Switch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${
        checked ? 'bg-ink' : 'bg-ink/20'
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform duration-200 ${
          checked ? 'translate-x-[22px]' : 'translate-x-0.5'
        }`}
      />
    </button>
  )
}

function Step({ number, title, hint, children, summary }) {
  return (
    <section className="border-t border-line py-7 first:border-t-0 first:pt-0">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="text-[10.5px] tabular-nums text-ink/35">{String(number).padStart(2, '0')}</span>
            <h2 className="text-[13px] uppercase tracking-[0.16em]">{title}</h2>
          </div>
          {hint && <p className="mt-2 pl-[26px] text-[12px] leading-relaxed text-ink/45">{hint}</p>}
        </div>
        {summary && (
          <span className="max-w-[45%] shrink-0 text-right text-[11.5px] leading-snug text-ink/50">
            {summary}
          </span>
        )}
      </div>
      {children}
    </section>
  )
}

function GroupLabel({ children, tooltip }) {
  return (
    <div className="mb-2.5 flex items-center gap-2">
      <span className="text-[11.5px] uppercase tracking-[0.1em] text-ink/50">{children}</span>
      {tooltip && <Info text={tooltip} label={`О параметре «${children}»`} />}
    </div>
  )
}

export default function Builder() {
  const location = useLocation()
  const toast = useToast()
  const { addItem } = useCart()

  const [config, setConfig] = useState(() => decodeConfig(location.search) || normalizeConfig({}))
  const [view, setView] = useState('front')
  const [sizeTable, setSizeTable] = useState(false)
  const [copied, setCopied] = useState(false)
  const lastWritten = useRef('')

  // Ссылка-состояние обновляется при каждом изменении сборки
  useEffect(() => {
    const qs = encodeConfig(config)
    lastWritten.current = qs
    window.history.replaceState(null, '', `${import.meta.env.BASE_URL}builder?${qs}`)
  }, [config])

  // Переход по ссылке «Изменить в конструкторе» / popstate
  useEffect(() => {
    if (location.search === `?${lastWritten.current}` || location.search === '') return
    const incoming = decodeConfig(location.search)
    if (incoming) setConfig(incoming)
  }, [location.search])

  useEffect(() => {
    document.title = 'Конструктор — MONOFORM'
    return () => { document.title = 'MONOFORM — базовый гардероб, сшитый под тебя' }
  }, [])

  const patch = useCallback((updater) => {
    setConfig((c) => normalizeConfig(typeof updater === 'function' ? updater(c) : { ...c, ...updater }))
  }, [])

  const setDetail = (key, id) => patch((c) => ({ ...c, details: { ...c.details, [key]: id } }))

  const changeModel = (id) => {
    if (id === config.model) return
    patch((c) => ({ ...c, model: id, details: defaultDetails(id) }))
  }

  const { rows, unit } = useMemo(() => priceBreakdown(config), [config])

  const model = modelById(config.model)
  const fabric = fabricById(config.fabric)
  const fit = fitById(config.fit)
  const color = colorById(config.color)
  const groups = DETAIL_SCHEMAS[config.model] || []
  const shipDate = formatShipDate()

  const detailsSummary = groups
    .map((g) => g.options.find((o) => o.id === config.details[g.key])?.label)
    .filter(Boolean)
    .join(' · ')

  const handleShare = async () => {
    const url = shareUrl(config)
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      const el = document.createElement('textarea')
      el.value = url
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    toast('Ссылка на вашу конфигурацию скопирована')
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <div className="mx-auto max-w-[1500px] px-0 md:px-8">
      <div className="flex h-[calc(100dvh-4rem)] flex-col overflow-hidden md:h-[calc(100dvh-72px)] lg:grid lg:h-auto lg:grid-cols-[60fr_40fr] lg:overflow-visible">
        {/* ---------- Превью: закреплено сверху на мобильных ---------- */}
        <div className="shrink-0 lg:sticky lg:top-[72px] lg:h-[calc(100dvh-72px)]">
          <div className="flex h-[38vh] flex-col border-b border-line bg-[#f1f0ec] px-4 pb-3 pt-2 md:bg-transparent md:px-0 md:pt-6 lg:h-full">
            <div className="flex items-center justify-between gap-3 pb-3">
              <Eyebrow>Предпросмотр</Eyebrow>
              <div className="flex items-center gap-1 border border-ink/15 bg-white/70 p-0.5">
                {[
                  { id: 'front', label: 'Спереди' },
                  { id: 'back', label: 'Сзади' },
                ].map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setView(v.id)}
                    aria-pressed={view === v.id}
                    className={`px-3 py-1.5 text-[11px] uppercase tracking-[0.1em] transition-colors ${
                      view === v.id ? 'bg-ink text-white' : 'text-ink/55 hover:text-ink'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-hidden border border-ink/[0.06] bg-[radial-gradient(120%_90%_at_50%_10%,#fbfbf9_0%,#ecebe6_100%)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.5]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(0,0,0,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.035) 1px, transparent 1px)',
                  backgroundSize: '56px 56px',
                }}
              />
              <GarmentPreview
                key={`${config.model}-${view}-${config.fit}`}
                config={config}
                view={view}
                className="animate-fade-up relative h-full max-h-[62vh] w-full max-w-[520px] p-2 md:p-4"
              />
              <div className="pointer-events-none absolute bottom-3 left-4 flex items-center gap-2 text-[10.5px] uppercase tracking-[0.14em] text-ink/35">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color.hex }} />
                {color.name} · {fabric.weight} г/м²
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-3">
              <p className="hidden text-[11.5px] leading-snug text-ink/45 sm:block">
                {model.name} · {fit.name} · {fabric.name}
              </p>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 border border-ink/20 bg-white/70 px-3 py-2 text-[11px] uppercase tracking-[0.12em] transition-colors hover:border-ink"
              >
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M6.6 9.4a3 3 0 004.2 0l2-2a3 3 0 10-4.2-4.2l-.9.9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  <path d="M9.4 6.6a3 3 0 00-4.2 0l-2 2a3 3 0 104.2 4.2l.9-.9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
                {copied ? 'Ссылка скопирована' : 'Поделиться сборкой'}
              </button>
            </div>
          </div>
        </div>

        {/* ---------- Панель настроек ---------- */}
        <div className="hide-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pb-32 pt-6 md:px-0 lg:overflow-visible lg:border-l lg:border-line lg:pb-0 lg:pl-10 lg:pr-2">
          <div className="mb-7">
            <Eyebrow>Студия сборки</Eyebrow>
            <h1 className="mt-2 text-[26px] leading-[1.1] tracking-tightest md:text-[32px]">
              Соберите свою вещь
            </h1>
            <p className="mt-2 max-w-md text-[13px] leading-relaxed text-ink/50">
              Каждая опция сразу меняет превью и цену. Пошив занимает 3–5 рабочих дней.
            </p>
          </div>

          <Step number={1} title="Модель и посадка" summary={`${model.name} · ${fit.note}`}>
            <div className="grid grid-cols-2 gap-2.5">
              {MODELS.map((m) => {
                const active = m.id === config.model
                return (
                  <button
                    key={m.id}
                    onClick={() => changeModel(m.id)}
                    aria-pressed={active}
                    className={`group border p-3 text-left transition-colors ${
                      active ? 'border-ink bg-white' : 'border-line bg-white/40 hover:border-ink/30'
                    }`}
                  >
                    <div className="mb-1 flex h-16 items-center justify-center">
                      <GarmentPreview
                        config={{ ...normalizeConfig({}), model: m.id, color: config.color, fabric: config.fabric, fit: 'classic', details: defaultDetails(m.id) }}
                        className="h-16 w-auto opacity-90"
                      />
                    </div>
                    <p className="text-[13px] leading-tight">{m.name}</p>
                    <p className="mt-0.5 text-[11px] text-ink/45">{formatPrice(m.price)}</p>
                  </button>
                )
              })}
            </div>

            <div className="mt-6">
              <GroupLabel tooltip="Крой задаёт ширину корпуса и длину изделия. Boxy — широкий и укороченный силуэт.">
                Крой
              </GroupLabel>
              <div className="space-y-2">
                {FITS.map((f) => {
                  const active = f.id === config.fit
                  return (
                    <button
                      key={f.id}
                      onClick={() => patch({ fit: f.id })}
                      aria-pressed={active}
                      className={`flex w-full items-center justify-between gap-3 border px-3.5 py-3 text-left transition-colors ${
                        active ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink/30'
                      }`}
                    >
                      <span>
                        <span className="text-[13px]">{f.name}</span>
                        <span className={`ml-2 text-[11.5px] ${active ? 'text-white/60' : 'text-ink/45'}`}>
                          {f.note}
                        </span>
                      </span>
                      <span className={`text-[11px] ${active ? 'text-white/60' : 'text-ink/40'}`}>
                        {f.scale.x > 1 ? `+${Math.round((f.scale.x - 1) * 100)}%` : 'base'}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </Step>

          <Step number={2} title="Ткань и плотность" summary={`${fabric.label} · ${color.name}`}>
            <div className="space-y-2">
              {FABRICS.map((f) => {
                const active = f.id === config.fabric
                return (
                  <div
                    key={f.id}
                    className={`flex items-start gap-3 border p-3.5 transition-colors ${
                      active ? 'border-ink bg-white' : 'border-line bg-white/40'
                    }`}
                  >
                    <button onClick={() => patch({ fabric: f.id })} className="flex flex-1 gap-3 text-left">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 h-11 w-11 shrink-0 border border-ink/10"
                        style={{
                          backgroundColor: color.hex,
                          backgroundImage:
                            'repeating-linear-gradient(45deg, rgba(0,0,0,0.06) 0 1px, transparent 1px 4px)',
                        }}
                      />
                      <span>
                        <span className="flex flex-wrap items-center gap-x-2 text-[13px] leading-tight">
                          {f.name}
                          {f.price > 0 && (
                            <span className="text-[11px] text-ink/45">+{formatPrice(f.price)}</span>
                          )}
                        </span>
                        <span className="mt-1 block text-[11.5px] text-ink/45">{f.desc}</span>
                      </span>
                    </button>
                    <Info text={`${f.label}. ${f.detail}`} label={`О ткани ${f.name}`} />
                  </div>
                )
              })}
            </div>

            <div className="mt-6">
              <GroupLabel tooltip="Цвета выкрашены на плотном хлопке. На фото и в жизни оттенок может отличаться на 5–7%.">
                Цвет — {color.name}
              </GroupLabel>
              <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
                {COLORS.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => patch({ color: c.id })}
                    aria-label={c.name}
                    aria-pressed={c.id === config.color}
                    title={c.name}
                    className={`relative aspect-square border transition-all ${
                      c.id === config.color
                        ? 'border-ink ring-1 ring-ink ring-offset-2 ring-offset-[#fbfbf9]'
                        : c.ring ? 'border-ink/15 hover:border-ink/40' : 'border-transparent hover:border-ink/30'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>
          </Step>

          <Step number={3} title="Детали кроя" summary={detailsSummary}>
            <div className="space-y-5">
              {groups.map((g) => (
                <div key={g.key}>
                  <GroupLabel tooltip={g.tooltip}>{g.label}</GroupLabel>
                  <div className="flex flex-wrap gap-2">
                    {g.options.map((o) => (
                      <OptionPill
                        key={o.id}
                        active={config.details[g.key] === o.id}
                        onClick={() => setDetail(g.key, o.id)}
                      >
                        {o.label}
                        {o.price > 0 && (
                          <span className="ml-1.5 text-[11px] opacity-60">+{formatPrice(o.price)}</span>
                        )}
                      </OptionPill>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Step>

          <Step number={4} title="Персонализация" summary={config.embroidery.enabled ? `«${config.embroidery.text || '—'}»` : 'Без нанесения'}>
            <div className="grid grid-cols-2 gap-2">
              <OptionPill
                active={!config.embroidery.enabled}
                onClick={() => patch((c) => ({ ...c, embroidery: { ...c.embroidery, enabled: false } }))}
                className="py-3"
              >
                Без нанесения
                <span className="ml-1.5 text-[11px] opacity-60">+0 ₽</span>
              </OptionPill>
              <OptionPill
                active={config.embroidery.enabled}
                onClick={() => patch((c) => ({ ...c, embroidery: { ...c.embroidery, enabled: true } }))}
                className="py-3"
              >
                Вышивка
                <span className="ml-1.5 text-[11px] opacity-60">+{formatPrice(EMBROIDERY.enabledPrice)}</span>
              </OptionPill>
            </div>

            {config.embroidery.enabled && (
              <div className="animate-fade-up mt-4 space-y-4 border border-line bg-white p-4">
                <div>
                  <GroupLabel tooltip="До 12 символов: инициалы, дата или короткое слово. Вышивка идёт в тон или контрастом.">
                    Текст вышивки
                  </GroupLabel>
                  <div className="flex items-center gap-2 border border-line bg-white px-3 focus-within:border-ink">
                    <input
                      value={config.embroidery.text}
                      onChange={(e) =>
                        patch((c) => ({
                          ...c,
                          embroidery: { ...c.embroidery, text: e.target.value.slice(0, EMBROIDERY.maxLength) },
                        }))
                      }
                      placeholder="MF 2026"
                      maxLength={EMBROIDERY.maxLength}
                      className="h-11 flex-1 bg-transparent text-[14px] uppercase tracking-[0.08em] outline-none placeholder:text-ink/25"
                    />
                    <span className="text-[11px] tabular-nums text-ink/35">
                      {config.embroidery.text.length}/{EMBROIDERY.maxLength}
                    </span>
                  </div>
                </div>

                <div>
                  <GroupLabel>Шрифт</GroupLabel>
                  <div className="grid grid-cols-2 gap-2">
                    {EMBROIDERY.fonts.map((f) => (
                      <OptionPill
                        key={f.id}
                        active={config.embroidery.font === f.id}
                        onClick={() => patch((c) => ({ ...c, embroidery: { ...c.embroidery, font: f.id } }))}
                        className={f.id === 'serif' ? 'font-[Georgia]' : ''}
                      >
                        {f.name}
                      </OptionPill>
                    ))}
                  </div>
                </div>

                <div>
                  <GroupLabel>Зона нанесения</GroupLabel>
                  <div className="grid grid-cols-3 gap-2">
                    {EMBROIDERY.zones.map((z) => (
                      <OptionPill
                        key={z.id}
                        active={config.embroidery.zone === z.id}
                        onClick={() => patch((c) => ({ ...c, embroidery: { ...c.embroidery, zone: z.id } }))}
                        className="px-2 py-2.5 text-center text-[11.5px]"
                      >
                        {z.name}
                      </OptionPill>
                    ))}
                  </div>
                  {!['hoodie', 'zip'].includes(config.model) && config.embroidery.zone === 'hood' && (
                    <p className="mt-2 text-[11px] text-[#A85F46]">
                      У этой модели нет капюшона. Выберите другую зону или худи.
                    </p>
                  )}
                </div>
              </div>
            )}
          </Step>

          <Step number={5} title="Размер и мерки" summary={config.custom.enabled ? 'По индивидуальным меркам' : `Размер ${config.size}`}>
            <div className="grid grid-cols-6 gap-2">
              {SIZES.map((s) => (
                <button
                  key={s}
                  onClick={() => patch({ size: s })}
                  aria-pressed={config.size === s}
                  className={`border py-2.5 text-[12px] transition-colors ${
                    config.size === s
                      ? 'border-ink bg-ink text-white'
                      : 'border-line bg-white hover:border-ink/40'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <button
              onClick={() => setSizeTable(true)}
              className="mt-3 text-[11.5px] uppercase tracking-[0.1em] text-ink/50 underline underline-offset-4 hover:text-ink"
            >
              Таблица замеров
            </button>

            <div className="mt-5 border border-line bg-white p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[13px]">Сшить по моим меркам</p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-ink/45">
                    +{formatPrice(500)}. Технолог проверит мерки и уточнит детали перед раскроем.
                  </p>
                </div>
                <Switch
                  checked={config.custom.enabled}
                  onChange={(v) => patch((c) => ({ ...c, custom: { ...c.custom, enabled: v } }))}
                  label="Сшить по моим меркам"
                />
              </div>

              {config.custom.enabled && (
                <div className="animate-fade-up mt-4 grid grid-cols-3 gap-2">
                  {[
                    { key: 'height', label: 'Рост, см', min: 140, max: 210 },
                    { key: 'chest', label: 'Обхват груди, см', min: 70, max: 150 },
                    { key: 'length', label: 'Длина изделия, см', min: 45, max: 100 },
                  ].map((f) => (
                    <label key={f.key} className="block">
                      <span className="block text-[10.5px] uppercase tracking-[0.08em] text-ink/45">
                        {f.label}
                      </span>
                      <input
                        type="number"
                        inputMode="numeric"
                        min={f.min}
                        max={f.max}
                        value={config.custom[f.key]}
                        onChange={(e) =>
                          patch((c) => ({
                            ...c,
                            custom: { ...c.custom, [f.key]: e.target.value },
                          }))
                        }
                        className="mt-1.5 h-10 w-full border border-line bg-white px-2.5 text-[13px] tabular-nums outline-none focus:border-ink"
                      />
                    </label>
                  ))}
                </div>
              )}
            </div>
          </Step>

          <div className="h-2" />

          {/* итог: fixed на мобильных, sticky внизу панели на десктопе */}
          <SummaryBar
            unit={unit}
            rows={rows}
            shipDate={shipDate}
            onAdd={() => addItem(config)}
            onShare={handleShare}
            copied={copied}
          />
          <div className="h-24 lg:h-4" />
        </div>
      </div>

      <Modal open={sizeTable} onClose={() => setSizeTable(false)} title="Таблица замеров" wide>
        <p className="mb-4 text-[12.5px] leading-relaxed text-ink/50">
          Замеры изделия в сантиметрах, без учёта посадки. Для свободной посадки прибавьте 6–8 см
          к обхвату груди.
        </p>
        <table className="w-full text-[12.5px]">
          <thead>
            <tr className="border-b border-line text-left text-[10.5px] uppercase tracking-[0.12em] text-ink/40">
              <th className="py-2 font-normal">Размер</th>
              <th className="py-2 font-normal">Грудь</th>
              <th className="py-2 font-normal">Пояс</th>
              <th className="py-2 font-normal">Длина</th>
            </tr>
          </thead>
          <tbody>
            {SIZE_TABLE.map((r) => (
              <tr
                key={r.size}
                className={`border-b border-line/70 ${r.size === config.size ? 'bg-mist font-medium' : ''}`}
              >
                <td className="py-2.5">{r.size}</td>
                <td className="py-2.5 tabular-nums">{r.chest}</td>
                <td className="py-2.5 tabular-nums">{r.waist}</td>
                <td className="py-2.5 tabular-nums">{r.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <button
          onClick={() => setSizeTable(false)}
          className="mt-6 w-full border border-ink/20 py-3 text-[11.5px] uppercase tracking-[0.14em] hover:border-ink"
        >
          Понятно
        </button>
      </Modal>
    </div>
  )
}

function SummaryBar({ unit, rows, shipDate, onAdd, onShare, copied }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="z-40 border-t border-ink/10 bg-[#fbfbf9]/95 backdrop-blur-md fixed inset-x-0 bottom-0 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(0,0,0,0.08)] lg:sticky lg:inset-x-auto lg:bottom-0 lg:-mx-2 lg:border-t-ink/15 lg:px-0 lg:py-4 lg:pb-4 lg:shadow-none">
      {rows && (
        <div className="mb-3 hidden lg:block">
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex w-full items-center gap-1.5 text-[10.5px] uppercase tracking-[0.12em] text-ink/40 hover:text-ink"
            aria-expanded={open}
          >
            Состав цены
            <svg width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden="true" className={`transition-transform ${open ? 'rotate-180' : ''}`}>
              <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
          {open && (
            <ul className="animate-fade-up mt-2 space-y-1 border-t border-line pt-2">
              {rows.map((r) => (
                <li key={r.label} className="flex justify-between text-[11.5px] text-ink/55">
                  <span>{r.label}</span>
                  <span className="tabular-nums">{r.value ? `+${formatPrice(r.value)}` : 'включено'}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10.5px] uppercase tracking-[0.14em] text-ink/40">Итого</p>
          <p className="text-[24px] leading-tight tabular-nums">{formatPrice(unit)}</p>
          <p className="mt-0.5 whitespace-nowrap text-[11px] text-ink/50">
            <span className="hidden sm:inline">Ожидаемая отправка: </span>
            <span className="sm:hidden">Отправка: </span>
            <span className="text-ink/75">{shipDate}</span>
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            onClick={onShare}
            className="flex h-12 w-12 items-center justify-center border border-ink/20 transition-colors hover:border-ink"
            aria-label="Поделиться сборкой"
            title={copied ? 'Ссылка скопирована' : 'Поделиться сборкой'}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6.6 9.4a3 3 0 004.2 0l2-2a3 3 0 10-4.2-4.2l-.9.9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M9.4 6.6a3 3 0 00-4.2 0l-2 2a3 3 0 104.2 4.2l.9-.9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </button>
          <Button onClick={onAdd} className="h-12 px-5 py-0 sm:px-7">
            В корзину
          </Button>
        </div>
      </div>
    </div>
  )
}
