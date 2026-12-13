import { Link, NavLink, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { useCart } from '../store/CartContext.jsx'
import GarmentPreview from './GarmentPreview.jsx'
import { Button } from './ui.jsx'
import { colorById, fabricById, fitById, modelById, EMBROIDERY } from '../data/catalog.js'
import { formatPrice, priceOf } from '../lib/pricing.js'
import { encodeConfig } from '../lib/config-codec.js'

export function Header() {
  const { count, setOpen } = useCart()
  const location = useLocation()

  const links = [
    { to: '/builder', label: 'Конструктор' },
    { to: '/catalog', label: 'Готовые модели' },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-[#fbfbf9]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-5 md:h-[72px] md:px-8">
        <Link to="/" className="shrink-0 text-[15px] font-semibold tracking-[0.26em]">
          MONOFORM
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `relative py-1 text-[12.5px] tracking-[0.02em] transition-colors ${
                  isActive || (l.to === '/builder' && location.pathname === '/')
                    ? 'text-ink'
                    : 'text-ink/55 hover:text-ink'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  {isActive && <span className="absolute -bottom-0.5 left-0 h-px w-full bg-ink" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 md:gap-5">
          <span className="hidden text-[11px] uppercase tracking-[0.16em] text-ink/40 lg:block">
            Пошив 3–5 дней
          </span>
          <button
            onClick={() => setOpen(true)}
            className="group flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] transition-colors hover:text-ink/60"
            aria-label={`Корзина, товаров: ${count}`}
          >
            <span className="hidden sm:inline">Корзина</span>
            <span
              className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[11px] transition-colors ${
                count > 0 ? 'bg-ink text-white' : 'border border-ink/20 text-ink/60'
              }`}
            >
              {count}
            </span>
          </button>
          <Link
            to="/builder"
            className="hidden border border-ink/20 px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] transition-colors hover:border-ink hover:bg-ink hover:text-white sm:inline-block"
          >
            Собрать вещь
          </Link>
        </div>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-[#f7f7f4]">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-8">
        <div>
          <p className="text-[15px] font-semibold tracking-[0.26em]">MONOFORM</p>
          <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-ink/55">
            Базовая одежда, сшитая под твои параметры. Небольшие партии, локальное
            производство в Санкт-Петербурге.
          </p>
        </div>
        <FooterCol
          title="Магазин"
          items={[
            { to: '/builder', label: 'Конструктор' },
            { to: '/catalog', label: 'Готовые модели' },
            { to: '/checkout', label: 'Оформление' },
          ]}
        />
        <FooterCol
          title="Помощь"
          items={[
            { label: 'Таблица замеров', to: '/builder' },
            { label: 'Доставка и оплата', to: '/checkout' },
            { label: 'Уход за тканью', to: '/' },
          ]}
        />
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-ink/40">Связь</p>
          <p className="mt-4 text-[13px] leading-relaxed text-ink/70">
            hello@monoform.ru
            <br />
            Telegram · @monoform
          </p>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-5 py-6 text-[11px] uppercase tracking-[0.14em] text-ink/35 md:flex-row md:items-center md:justify-between md:px-8">
          <span>© 2026 MONOFORM</span>
          <span>Сделано локально · хлопок 100%</span>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, items }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.18em] text-ink/40">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i.label}>
            <Link to={i.to || '/'} className="text-[13px] text-ink/70 transition-colors hover:text-ink">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function summarize(config) {
  const model = modelById(config.model)
  const fit = fitById(config.fit)
  const fabric = fabricById(config.fabric)
  const color = colorById(config.color)
  const bits = [fit.name, `${fabric.weight} г/м²`, color.name, `размер ${config.size}`]
  if (config.embroidery.enabled) {
    const zone = EMBROIDERY.zones.find((z) => z.id === config.embroidery.zone)?.name
    bits.push(`вышивка «${config.embroidery.text}» (${zone.toLowerCase()})`)
  }
  if (config.custom.enabled) {
    bits.push(`мерки: рост ${config.custom.height}, грудь ${config.custom.chest}, длина ${config.custom.length}`)
  }
  return { title: model.name, bits }
}

export function CartDrawer() {
  const { open, setOpen, items, setQty, removeItem, subtotal } = useCart()
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, setOpen])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[80]">
      <button
        aria-label="Закрыть корзину"
        onClick={() => setOpen(false)}
        className="absolute inset-0 bg-ink/35 backdrop-blur-[2px]"
      />
      <aside className="animate-slide-in absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#fbfbf9] shadow-[-20px_0_60px_rgba(0,0,0,0.12)]">
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="text-[12px] uppercase tracking-[0.2em]">
            Корзина {items.length > 0 && <span className="text-ink/40">({items.length})</span>}
          </h2>
          <button onClick={() => setOpen(false)} aria-label="Закрыть" className="text-ink/50 hover:text-ink">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="text-[15px]">В корзине пока пусто</p>
            <p className="mt-2 max-w-[16rem] text-[13px] leading-relaxed text-ink/50">
              Соберите первую вещь в конструкторе или выберите готовый пресет.
            </p>
            <Link to="/builder" onClick={() => setOpen(false)} className="mt-6">
              <Button>Открыть конструктор</Button>
            </Link>
            <Link
              to="/catalog"
              onClick={() => setOpen(false)}
              className="mt-4 text-[12px] uppercase tracking-[0.14em] text-ink/50 underline underline-offset-4 hover:text-ink"
            >
              Готовые модели
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6">
              {items.map((item) => {
                const { title, bits } = summarize(item.config)
                return (
                  <div key={item.id} className="flex gap-4 border-b border-line py-5">
                    <div className="w-20 shrink-0 bg-[#f1f0ec]">
                      <GarmentPreview config={item.config} className="h-full w-full" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <Link
                          to={`/builder?${encodeConfig(item.config)}`}
                          onClick={() => setOpen(false)}
                          className="text-[13.5px] font-medium leading-snug hover:underline"
                        >
                          {title}
                        </Link>
                        <span className="shrink-0 text-[13px] tabular-nums">
                          {formatPrice(priceOf(item.config) * item.qty)}
                        </span>
                      </div>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-ink/45">{bits.join(' · ')}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center border border-line">
                          <button
                            onClick={() => setQty(item.id, item.qty - 1)}
                            className="flex h-7 w-7 items-center justify-center text-ink/60 hover:text-ink"
                            aria-label="Уменьшить количество"
                          >
                            −
                          </button>
                          <span className="w-6 text-center text-[12px] tabular-nums">{item.qty}</span>
                          <button
                            onClick={() => setQty(item.id, item.qty + 1)}
                            className="flex h-7 w-7 items-center justify-center text-ink/60 hover:text-ink"
                            aria-label="Увеличить количество"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-[11px] uppercase tracking-[0.1em] text-ink/40 hover:text-ink"
                        >
                          Удалить
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="border-t border-line px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-[12px] uppercase tracking-[0.14em] text-ink/60">Итого</span>
                <span className="text-xl tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-1 text-[11.5px] text-ink/45">Доставка рассчитывается на следующем шаге</p>
              <Link to="/checkout" onClick={() => setOpen(false)} className="mt-4 block">
                <Button className="w-full">Оформить заказ</Button>
              </Link>
              <button
                onClick={() => setOpen(false)}
                className="mt-3 w-full text-[11.5px] uppercase tracking-[0.14em] text-ink/45 hover:text-ink"
              >
                Продолжить
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
