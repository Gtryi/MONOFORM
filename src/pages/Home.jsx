import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FABRICS, PRESETS, colorById, fabricById, modelById } from '../data/catalog.js'
import { formatPrice, formatShipDate, priceOf } from '../lib/pricing.js'
import { encodeConfig } from '../lib/config-codec.js'
import { useCart } from '../store/CartContext.jsx'
import GarmentPreview from '../components/GarmentPreview.jsx'
import { Button, Eyebrow, useToast } from '../components/ui.jsx'

const STEPS = [
  {
    n: '01',
    title: 'Выбираешь крой и ткань',
    text: 'Модель, посадка, плотность футера и цвет. Всё видно на превью сразу.',
  },
  {
    n: '02',
    title: 'Настраиваешь детали',
    text: 'Капюшон, карманы, шнурки, вышивка и мерки. Цена пересчитывается на лету.',
  },
  {
    n: '03',
    title: 'Мы отшиваем и отправляем',
    text: 'Крой и пошив в собственном цехе. Готово через 4 рабочих дня, доставка по России.',
  },
]

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <HowItWorks />
      <Presets />
      <Materials />
      <ClosingBand />
    </>
  )
}

function Hero() {
  return (
    <section className="mx-auto max-w-[1500px] px-5 md:px-8">
      <div className="grid items-stretch gap-8 pt-8 md:pt-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <div className="flex flex-col justify-center py-2 lg:py-16">
          <Eyebrow>Made to order · Санкт-Петербург</Eyebrow>
          <h1 className="mt-5 text-[38px] leading-[1.02] tracking-tightest sm:text-[52px] lg:text-[62px]">
            Базовый гардероб,
            <br />
            сшитый под тебя
            <br />
            <span className="text-ink/35">за 4 дня</span>
          </h1>
          <p className="mt-6 max-w-md text-[14px] leading-relaxed text-ink/60">
            Худи, свитшоты и футболки из плотного хлопка. Выбираешь крой, ткань и детали —
            мы кроим по твоим параметрам и отправляем готовую вещь.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/builder">
              <Button className="w-full sm:w-auto">Собрать свою вещь</Button>
            </Link>
            <a href="#presets">
              <Button variant="secondary" className="w-full sm:w-auto">Готовые пресеты</Button>
            </a>
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
            {[
              ['4 дня', 'средний срок пошива'],
              ['100%', 'хлопок, без синтетики'],
              ['6', 'размеров или мерки'],
            ].map(([big, small]) => (
              <div key={small}>
                <dt className="text-[19px] tracking-tight">{big}</dt>
                <dd className="mt-1 text-[11px] leading-snug text-ink/45">{small}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative min-h-[320px] overflow-hidden bg-[#ecebe6] sm:min-h-[440px] lg:min-h-[620px]">
          <img
            src={`${import.meta.env.BASE_URL}hero.png`}
            alt="Худи графитового цвета на металлической стойке"
            className="h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute bottom-5 left-5 border border-white/40 bg-white/85 px-4 py-3 backdrop-blur-sm">
            <p className="text-[10px] uppercase tracking-[0.16em] text-ink/45">В наличии на витрине</p>
            <p className="mt-1 text-[13px]">Худи «Графит» · 460 г/м²</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const items = ['Пошив на заказ', 'Плотный футер', 'Свои мерки', 'Без логотипов', 'Локальное производство', 'Обмен размера']
  return (
    <div className="mt-16 overflow-hidden border-y border-line py-3">
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 text-[10.5px] uppercase tracking-[0.2em] text-ink/40">
        {items.map((i, idx) => (
          <span key={i} className="flex items-center gap-8">
            {i}
            {idx < items.length - 1 && <span className="text-ink/20">·</span>}
          </span>
        ))}
      </div>
    </div>
  )
}

function HowItWorks() {
  return (
    <section className="mx-auto max-w-[1500px] px-5 py-20 md:px-8 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Как это работает</Eyebrow>
          <h2 className="mt-3 text-[28px] leading-tight tracking-tightest md:text-[36px]">
            Три шага до вещи, которая сядет
          </h2>
        </div>
        <p className="max-w-xs text-[12.5px] leading-relaxed text-ink/50">
          Сейчас заказ, оформленный до 14:00, уходит в раскрой в тот же день.
        </p>
      </div>

      <ol className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
        {STEPS.map((s) => (
          <li key={s.n} className="group bg-[#fbfbf9] p-6 transition-colors hover:bg-white md:p-8">
            <span className="text-[11px] tabular-nums text-ink/35">{s.n}</span>
            <h3 className="mt-10 text-[17px] leading-snug tracking-tight">{s.title}</h3>
            <p className="mt-3 text-[13px] leading-relaxed text-ink/55">{s.text}</p>
            <div className="mt-8 h-px w-10 bg-ink/25 transition-all duration-300 group-hover:w-20 group-hover:bg-ink" />
          </li>
        ))}
      </ol>
    </section>
  )
}

export function PresetCard({ preset, compact = false }) {
  const { addItem } = useCart()
  const toast = useToast()
  const model = modelById(preset.config.model)
  const fabric = fabricById(preset.config.fabric)
  const color = colorById(preset.config.color)
  const price = priceOf(preset.config)

  return (
    <article className="group flex flex-col">
      <Link
        to={`/builder?${encodeConfig(preset.config)}`}
        className={`relative flex items-center justify-center overflow-hidden bg-[#f1f0ec] transition-colors group-hover:bg-[#eceae4] ${
          compact ? 'h-56' : 'h-64 md:h-72'
        }`}
      >
        <GarmentPreview
          config={preset.config}
          className="h-full w-full max-w-[260px] p-4 transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {preset.badge && (
          <span className="absolute left-3 top-3 border border-ink/15 bg-white/90 px-2.5 py-1 text-[9.5px] uppercase tracking-[0.14em]">
            {preset.badge}
          </span>
        )}
        <span className="absolute right-3 top-3 flex items-center gap-1.5 text-[9.5px] uppercase tracking-[0.12em] text-ink/45">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color.hex }} />
          {color.name}
        </span>
      </Link>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-[14px] leading-snug">{preset.name}</h3>
            <p className="mt-1 text-[11.5px] text-ink/45">{preset.tagline}</p>
          </div>
          <span className="shrink-0 text-[13px] tabular-nums">{formatPrice(price)}</span>
        </div>

        <p className="mt-2 text-[10.5px] uppercase tracking-[0.1em] text-ink/35">
          {model.name} · {fabric.label}
        </p>

        <div className="mt-4 flex gap-2">
          <button
            onClick={() => {
              addItem(preset.config)
              toast('Добавлено в корзину')
            }}
            className="flex-1 border border-ink/20 py-2.5 text-[10.5px] uppercase tracking-[0.12em] transition-colors hover:border-ink hover:bg-ink hover:text-white"
          >
            В корзину
          </button>
          <Link
            to={`/builder?${encodeConfig(preset.config)}`}
            className="flex-1 border border-ink/20 py-2.5 text-center text-[10.5px] uppercase tracking-[0.12em] transition-colors hover:border-ink"
          >
            Изменить
          </Link>
        </div>
      </div>
    </article>
  )
}

function Presets() {
  return (
    <section id="presets" className="border-y border-line bg-[#f7f7f4]">
      <div className="mx-auto max-w-[1500px] px-5 py-20 md:px-8 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Бестселлеры</Eyebrow>
            <h2 className="mt-3 text-[28px] leading-tight tracking-tightest md:text-[36px]">
              Готовые пресеты
            </h2>
            <p className="mt-3 max-w-md text-[13px] leading-relaxed text-ink/55">
              Проверенные сборки нашего цеха. Берите как есть или откройте в конструкторе
              и поменяйте любую деталь.
            </p>
          </div>
          <Link
            to="/catalog"
            className="flex items-center gap-2 text-[11.5px] uppercase tracking-[0.14em] text-ink/55 transition-colors hover:text-ink"
          >
            Весь каталог
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {PRESETS.map((p) => (
            <PresetCard key={p.id} preset={p} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Materials() {
  const [active, setActive] = useState(0)
  const cards = [
    ...FABRICS.map((f) => ({
      id: f.id,
      title: f.name,
      label: f.label,
      text: f.detail,
      note: f.desc,
      hex: '#5b5c5d',
    })),
    {
      id: 'local',
      title: 'Локальный пошив',
      label: '40 м² цеха',
      text: 'Кроим и шьём в Петербурге небольшими партиями. Один мастер ведёт заказ от раскроя до упаковки.',
      note: 'Без посредников и переплат за бренд.',
      hex: '#a85f46',
    },
  ]

  return (
    <section className="mx-auto max-w-[1500px] px-5 py-20 md:px-8 md:py-28">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <Eyebrow>Материалы и производство</Eyebrow>
          <h2 className="mt-3 text-[28px] leading-tight tracking-tightest md:text-[36px]">
            Ткань, которую хочется
            <br />
            трогать
          </h2>
          <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-ink/55">
            Мы работаем с плотным хлопковым футером из Иваново. Он держит форму после стирок,
            не скатывается и почти не тянется. Цвета выкрашены в глубокие нейтральные оттенки.
          </p>
          <div className="mt-8 overflow-hidden border border-line">
            <img
              src={`${import.meta.env.BASE_URL}hero.png`}
              alt="Крупный план фактуры футера"
              className="h-48 w-full object-cover object-[60%_45%]"
              loading="lazy"
            />
          </div>
        </div>

        <div className="space-y-2.5">
          {cards.map((c, i) => {
            const isActive = active === i
            return (
              <button
                key={c.id}
                onClick={() => setActive(i)}
                aria-expanded={isActive}
                className={`w-full border p-5 text-left transition-colors ${
                  isActive ? 'border-ink bg-white' : 'border-line bg-white/40 hover:border-ink/30'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="h-12 w-12 shrink-0 border border-ink/10"
                    style={{
                      backgroundColor: c.hex,
                      backgroundImage:
                        'repeating-linear-gradient(45deg, rgba(255,255,255,0.14) 0 1px, transparent 1px 4px)',
                    }}
                  />
                  <div className="flex-1">
                    <p className="text-[14px] leading-tight">{c.title}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-ink/40">{c.label}</p>
                  </div>
                  <span className={`text-ink/30 transition-transform ${isActive ? 'rotate-45' : ''}`} aria-hidden="true">
                    +
                  </span>
                </div>
                {isActive && (
                  <p className="animate-fade-up mt-4 border-t border-line pt-4 text-[12.5px] leading-relaxed text-ink/60">
                    {c.text}
                  </p>
                )}
              </button>
            )
          })}
          <p className="pt-3 text-[11.5px] text-ink/40">
            Ожидаемая отправка сборки сегодня: {formatShipDate()}
          </p>
        </div>
      </div>
    </section>
  )
}

function ClosingBand() {
  return (
    <section className="mx-auto max-w-[1500px] px-5 md:px-8">
      <div className="relative flex flex-col items-start justify-between gap-8 overflow-hidden bg-ink px-6 py-14 text-white md:flex-row md:items-end md:px-12 md:py-20">
        <div>
          <p className="text-[10.5px] uppercase tracking-[0.2em] text-white/40">Студия сборки</p>
          <h2 className="mt-4 max-w-xl text-[30px] leading-[1.05] tracking-tightest md:text-[42px]">
            Вещь, которая сядет
            <br />
            именно на тебя
          </h2>
        </div>
        <div className="flex flex-col items-start gap-4">
          <p className="max-w-xs text-[12.5px] leading-relaxed text-white/50">
            Индивидуальные мерки, выбор ткани и вышивка. Пересчёт цены — в реальном времени.
          </p>
          <Link to="/builder">
            <Button variant="light">Открыть конструктор</Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
