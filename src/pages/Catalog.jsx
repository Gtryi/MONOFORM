import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { MODELS, PRESETS } from '../data/catalog.js'
import { priceOf } from '../lib/pricing.js'
import { PresetCard } from './Home.jsx'
import { Eyebrow } from '../components/ui.jsx'

const SORTS = [
  { id: 'popular', label: 'Популярные' },
  { id: 'price-asc', label: 'Сначала дешевле' },
  { id: 'price-desc', label: 'Сначала дороже' },
]

export default function Catalog() {
  const [modelFilter, setModelFilter] = useState('all')
  const [weightFilter, setWeightFilter] = useState('all')
  const [sort, setSort] = useState('popular')

  const items = useMemo(() => {
    let list = PRESETS.filter((p) => {
      if (modelFilter !== 'all' && p.config.model !== modelFilter) return false
      if (weightFilter !== 'all' && String(p.config.fabric) !== weightFilter) return false
      return true
    })
    if (sort === 'price-asc') list = [...list].sort((a, b) => priceOf(a.config) - priceOf(b.config))
    if (sort === 'price-desc') list = [...list].sort((a, b) => priceOf(b.config) - priceOf(a.config))
    return list
  }, [modelFilter, weightFilter, sort])

  return (
    <div className="mx-auto max-w-[1500px] px-5 py-12 md:px-8 md:py-16">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
        <div>
          <Eyebrow>Каталог</Eyebrow>
          <h1 className="mt-3 text-[32px] leading-tight tracking-tightest md:text-[44px]">
            Готовые модели
          </h1>
          <p className="mt-3 max-w-md text-[13px] leading-relaxed text-ink/55">
            Базовые сборки с проверенной посадкой. Любую можно добавить в корзину или открыть
            в конструкторе и настроить под себя.
          </p>
        </div>
        <p className="text-[11.5px] uppercase tracking-[0.14em] text-ink/40">
          {items.length} {items.length === 1 ? 'модель' : items.length < 5 ? 'модели' : 'моделей'}
        </p>
      </div>

      <div className="sticky top-16 z-20 -mx-5 mb-10 border-b border-line bg-[#fbfbf9]/95 px-5 py-3 backdrop-blur-md md:static md:mx-0 md:border-0 md:bg-transparent md:px-0 md:py-0 md:pt-6 md:backdrop-blur-none">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="hide-scrollbar flex gap-1.5 overflow-x-auto md:flex-wrap">
            <Chip active={modelFilter === 'all'} onClick={() => setModelFilter('all')}>
              Все
            </Chip>
            {MODELS.map((m) => (
              <Chip key={m.id} active={modelFilter === m.id} onClick={() => setModelFilter(m.id)}>
                {m.name}
              </Chip>
            ))}
            <span className="mx-1 hidden w-px shrink-0 bg-line md:block" />
            <Chip active={weightFilter === 'all'} onClick={() => setWeightFilter('all')}>
              Любая плотность
            </Chip>
            <Chip active={weightFilter === 'loopback320'} onClick={() => setWeightFilter('loopback320')}>
              320 г/м²
            </Chip>
            <Chip active={weightFilter === 'brushed460'} onClick={() => setWeightFilter('brushed460')}>
              460 г/м²
            </Chip>
          </div>

          <label className="flex shrink-0 items-center gap-2 text-[11px] uppercase tracking-[0.1em] text-ink/45">
            Сортировка
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="border border-line bg-white px-2.5 py-2 text-[11.5px] normal-case tracking-normal text-ink outline-none focus:border-ink"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="border border-line bg-white py-20 text-center">
          <p className="text-[15px]">Под эти фильтры ничего нет</p>
          <p className="mt-2 text-[12.5px] text-ink/50">Сбросьте фильтры или соберите вещь с нуля.</p>
          <button
            onClick={() => { setModelFilter('all'); setWeightFilter('all') }}
            className="mt-5 border border-ink px-5 py-2.5 text-[11px] uppercase tracking-[0.14em]"
          >
            Сбросить
          </button>
        </div>
      ) : (
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <PresetCard key={p.id} preset={p} />
          ))}
        </div>
      )}

      <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-line bg-[#f7f7f4] p-8 md:flex-row md:items-center">
        <div>
          <h2 className="text-[20px] tracking-tight">Не нашли свой вариант?</h2>
          <p className="mt-2 max-w-md text-[13px] leading-relaxed text-ink/55">
            Соберите вещь с нуля: крой, ткань, детали, вышивка и индивидуальные мерки.
          </p>
        </div>
        <Link
          to="/builder"
          className="border border-ink bg-ink px-6 py-3.5 text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-graphite"
        >
          Открыть конструктор
        </Link>
      </div>
    </div>
  )
}

function Chip({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 border px-3 py-2 text-[11.5px] transition-colors ${
        active ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink/65 hover:border-ink/40'
      }`}
    >
      {children}
    </button>
  )
}
