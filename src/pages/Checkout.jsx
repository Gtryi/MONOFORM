import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../store/CartContext.jsx'
import { colorById, fabricById, fitById, modelById } from '../data/catalog.js'
import { formatPrice, formatShipDate, priceOf } from '../lib/pricing.js'
import GarmentPreview from '../components/GarmentPreview.jsx'
import { Button, Eyebrow, useToast } from '../components/ui.jsx'

const DELIVERY = [
  { id: 'courier', name: 'Курьер по городу', note: '1–2 дня после пошива', price: 390 },
  { id: 'cdek', name: 'СДЭК до пункта выдачи', note: '2–4 дня по России', price: 290 },
  { id: 'post', name: 'Почта России', note: '4–7 дней по России', price: 250 },
  { id: 'pickup', name: 'Самовывоз из студии', note: 'Санкт-Петербург, ул. Красного Текстильщика, 10', price: 0 },
]

const PAYMENT = [
  { id: 'card', name: 'Картой онлайн', note: 'Безопасная оплата, 3-D Secure' },
  { id: 'sbp', name: 'СБП', note: 'По QR-коду в приложении банка' },
  { id: 'cash', name: 'При получении', note: 'Курьеру или в пункте выдачи' },
]

function summarize(config) {
  const model = modelById(config.model)
  const parts = [
    fitById(config.fit).name,
    colorById(config.color).name,
    `${fabricById(config.fabric).weight} г/м²`,
    `размер ${config.size}`,
  ]
  if (config.embroidery.enabled) parts.push(`вышивка «${config.embroidery.text}»`)
  if (config.custom.enabled) parts.push('индивидуальные мерки')
  return { title: model.name, parts }
}

export default function Checkout() {
  const { items, subtotal, placeOrder, order, setOrder } = useCart()
  const toast = useToast()
  const [delivery, setDelivery] = useState('courier')
  const [payment, setPayment] = useState('card')
  const [form, setForm] = useState({ name: '', email: '', phone: '', city: 'Санкт-Петербург', address: '', comment: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const deliveryPrice = DELIVERY.find((d) => d.id === delivery)?.price ?? 0
  const total = subtotal + (items.length ? deliveryPrice : 0)
  const shipDate = formatShipDate()

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const validate = () => {
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Укажите имя'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Проверьте e-mail'
    if (form.phone.replace(/\D/g, '').length < 10) next.phone = 'Проверьте телефон'
    if (delivery !== 'pickup' && form.city.trim().length < 2) next.city = 'Укажите город'
    if (delivery !== 'pickup' && form.address.trim().length < 4) next.address = 'Укажите адрес или пункт выдачи'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!validate()) {
      toast('Проверьте заполнение полей')
      return
    }
    setSubmitting(true)
    const number = placeOrder({
      form,
      delivery: DELIVERY.find((d) => d.id === delivery),
      payment: PAYMENT.find((p) => p.id === payment),
      shipDate,
      total,
    })
    setTimeout(() => {
      setSubmitting(false)
      toast(`Заказ ${number} оформлен`)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 500)
  }

  const orderItems = useMemo(() => (order ? order.items : items), [order, items])

  if (order) {
    return (
      <div className="mx-auto max-w-[820px] px-5 py-16 md:px-8 md:py-24">
        <div className="animate-fade-up border border-line bg-white p-7 md:p-12">
          <Eyebrow>Заказ оформлен</Eyebrow>
          <h1 className="mt-4 text-[30px] leading-tight tracking-tightest md:text-[40px]">
            Спасибо, {order.form.name.split(' ')[0] || 'друг'}.
            <br />
            <span className="text-ink/35">Заказ {order.number}</span>
          </h1>
          <p className="mt-5 max-w-lg text-[13.5px] leading-relaxed text-ink/60">
            Мы отправили письмо на {order.form.email} с подтверждением. Вещь уйдёт в раскрой
            в течение рабочего дня. Ожидаемая отправка — {order.shipDate}.
          </p>

          <dl className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-3">
            {[
              ['Сумма', formatPrice(order.total)],
              ['Доставка', order.delivery?.name],
              ['Оплата', order.payment?.name],
            ].map(([k, v]) => (
              <div key={k} className="bg-white p-4">
                <dt className="text-[10.5px] uppercase tracking-[0.12em] text-ink/40">{k}</dt>
                <dd className="mt-1.5 text-[13px] leading-snug">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 border-t border-line pt-6">
            <p className="text-[11px] uppercase tracking-[0.14em] text-ink/40">В заказе</p>
            <ul className="mt-4 space-y-3">
              {orderItems.map((it) => {
                const { title, parts } = summarize(it.config)
                return (
                  <li key={it.id} className="flex items-start justify-between gap-4 text-[13px]">
                    <span>
                      {title} <span className="text-ink/45">× {it.qty}</span>
                      <span className="mt-0.5 block text-[11.5px] text-ink/45">{parts.join(' · ')}</span>
                    </span>
                    <span className="shrink-0 tabular-nums">{formatPrice(priceOf(it.config) * it.qty)}</span>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/builder"><Button>Собрать ещё одну вещь</Button></Link>
            <Button variant="secondary" onClick={() => setOrder(null)}>Сделать новый заказ</Button>
          </div>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-[620px] px-5 py-24 text-center md:px-8">
        <Eyebrow>Оформление</Eyebrow>
        <h1 className="mt-4 text-[30px] tracking-tightest md:text-[38px]">Корзина пуста</h1>
        <p className="mx-auto mt-4 max-w-sm text-[13.5px] leading-relaxed text-ink/55">
          Сначала соберите вещь в конструкторе или выберите готовый пресет, а потом вернитесь сюда.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/builder"><Button>В конструктор</Button></Link>
          <Link to="/catalog"><Button variant="secondary">Готовые модели</Button></Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1500px] px-5 py-10 md:px-8 md:py-14">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-3">
        <div>
          <Eyebrow>Оформление</Eyebrow>
          <h1 className="mt-3 text-[30px] leading-tight tracking-tightest md:text-[40px]">Оформление заказа</h1>
        </div>
        <p className="text-[11.5px] uppercase tracking-[0.12em] text-ink/40">
          Отправка: {shipDate}
        </p>
      </div>

      <form onSubmit={onSubmit} className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
        <div className="space-y-10">
          <fieldset>
            <legend className="mb-4 text-[12px] uppercase tracking-[0.16em]">1. Контакты</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Имя и фамилия" error={errors.name}>
                <input value={form.name} onChange={set('name')} placeholder="Анна Ковалёва" className="h-11 w-full border border-line bg-white px-3 text-[13.5px] outline-none focus:border-ink" />
              </Field>
              <Field label="Телефон" error={errors.phone}>
                <input value={form.phone} onChange={set('phone')} placeholder="+7 900 000-00-00" inputMode="tel" className="h-11 w-full border border-line bg-white px-3 text-[13.5px] outline-none focus:border-ink" />
              </Field>
              <Field label="E-mail" error={errors.email} className="sm:col-span-2">
                <input value={form.email} onChange={set('email')} placeholder="you@mail.ru" inputMode="email" className="h-11 w-full border border-line bg-white px-3 text-[13.5px] outline-none focus:border-ink" />
              </Field>
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-4 text-[12px] uppercase tracking-[0.16em]">2. Доставка</legend>
            <div className="space-y-2">
              {DELIVERY.map((d) => (
                <label
                  key={d.id}
                  className={`flex cursor-pointer items-start gap-3 border p-4 transition-colors ${
                    delivery === d.id ? 'border-ink bg-white' : 'border-line bg-white/40 hover:border-ink/30'
                  }`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    checked={delivery === d.id}
                    onChange={() => setDelivery(d.id)}
                    className="mt-0.5 h-3.5 w-3.5 accent-ink"
                  />
                  <span className="flex-1">
                    <span className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-[13.5px]">{d.name}</span>
                      <span className="text-[12.5px] tabular-nums">{d.price ? formatPrice(d.price) : 'бесплатно'}</span>
                    </span>
                    <span className="mt-1 block text-[11.5px] text-ink/45">{d.note}</span>
                  </span>
                </label>
              ))}
            </div>

            {delivery !== 'pickup' && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Field label="Город" error={errors.city}>
                  <input value={form.city} onChange={set('city')} className="h-11 w-full border border-line bg-white px-3 text-[13.5px] outline-none focus:border-ink" />
                </Field>
                <Field label="Адрес / пункт выдачи" error={errors.address}>
                  <input value={form.address} onChange={set('address')} placeholder="ул. Ленина, 12, кв. 3" className="h-11 w-full border border-line bg-white px-3 text-[13.5px] outline-none focus:border-ink" />
                </Field>
              </div>
            )}
          </fieldset>

          <fieldset>
            <legend className="mb-4 text-[12px] uppercase tracking-[0.16em]">3. Оплата</legend>
            <div className="grid gap-2 sm:grid-cols-3">
              {PAYMENT.map((p) => (
                <label
                  key={p.id}
                  className={`cursor-pointer border p-4 transition-colors ${
                    payment === p.id ? 'border-ink bg-white' : 'border-line bg-white/40 hover:border-ink/30'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="payment"
                      checked={payment === p.id}
                      onChange={() => setPayment(p.id)}
                      className="h-3.5 w-3.5 accent-ink"
                    />
                    <span className="text-[13px]">{p.name}</span>
                  </span>
                  <span className="mt-1.5 block text-[11px] leading-snug text-ink/45">{p.note}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-4 text-[12px] uppercase tracking-[0.16em]">4. Комментарий</legend>
            <textarea
              value={form.comment}
              onChange={set('comment')}
              rows={3}
              placeholder="Пожелания по посадке, дата, если нужен подарок"
              className="w-full resize-none border border-line bg-white px-3 py-2.5 text-[13.5px] outline-none focus:border-ink"
            />
          </fieldset>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="border border-line bg-white">
            <div className="border-b border-line px-5 py-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-ink/45">Ваш заказ</p>
            </div>
            <ul className="divide-y divide-line">
              {items.map((it) => {
                const { title, parts } = summarize(it.config)
                return (
                  <li key={it.id} className="flex gap-3 px-5 py-4">
                    <div className="w-16 shrink-0 bg-[#f1f0ec]">
                      <GarmentPreview config={it.config} className="h-full w-full" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-[13px] leading-snug">{title}</p>
                        <span className="text-[12.5px] tabular-nums">
                          {formatPrice(priceOf(it.config) * it.qty)}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-ink/45">
                        {parts.join(' · ')} · × {it.qty}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
            <div className="space-y-2 border-t border-line px-5 py-4 text-[12.5px]">
              <div className="flex justify-between text-ink/60">
                <span>Товары</span>
                <span className="tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-ink/60">
                <span>Доставка</span>
                <span className="tabular-nums">{deliveryPrice ? formatPrice(deliveryPrice) : 'бесплатно'}</span>
              </div>
              <div className="flex items-baseline justify-between border-t border-line pt-3 text-[15px]">
                <span>Итого</span>
                <span className="tabular-nums">{formatPrice(total)}</span>
              </div>
            </div>
            <div className="px-5 pb-5">
              <Button type="submit" disabled={submitting} className="w-full">
                {submitting ? 'Оформляем…' : 'Подтвердить заказ'}
              </Button>
              <p className="mt-3 text-center text-[10.5px] leading-relaxed text-ink/40">
                Нажимая кнопку, вы соглашаетесь с условиями пошива и возврата.
              </p>
            </div>
          </div>
          <Link to="/builder" className="mt-4 block text-center text-[11.5px] uppercase tracking-[0.12em] text-ink/45 hover:text-ink">
            ← Вернуться в конструктор
          </Link>
        </aside>
      </form>
    </div>
  )
}

function Field({ label, error, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-[11px] uppercase tracking-[0.1em] text-ink/45">{label}</span>
      {children}
      {error && <span className="mt-1 block text-[11px] text-[#A85F46]">{error}</span>}
    </label>
  )
}
