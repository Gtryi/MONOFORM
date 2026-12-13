import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

/* ---------- Кнопки ---------- */

const baseBtn =
  'inline-flex items-center justify-center gap-2 text-[12px] font-medium uppercase tracking-[0.14em] transition-colors duration-200 disabled:opacity-40 disabled:pointer-events-none select-none'

export function Button({ variant = 'primary', className = '', as: As = 'button', ...props }) {
  const styles = {
    primary: 'bg-ink text-white hover:bg-graphite px-6 py-4',
    secondary: 'border border-ink/25 text-ink hover:border-ink hover:bg-ink/[0.03] px-6 py-4',
    ghost: 'text-ink/60 hover:text-ink px-0 py-0 normal-case tracking-normal',
    light: 'bg-white text-ink hover:bg-mist px-6 py-4',
  }
  return <As className={`${baseBtn} ${styles[variant]} ${className}`} {...props} />
}

/* ---------- Тост ---------- */

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const timers = useRef([])

  const toast = useCallback((message) => {
    const id = Math.random().toString(36).slice(2)
    setToasts((t) => [...t, { id, message }])
    const timer = setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id))
    }, 3000)
    timers.current.push(timer)
  }, [])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="pointer-events-none fixed bottom-6 left-1/2 z-[100] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 flex-col gap-2 md:bottom-8">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className="animate-toast pointer-events-auto flex items-center gap-3 border border-white/10 bg-ink px-4 py-3 text-[13px] text-white shadow-[0_12px_40px_rgba(0,0,0,0.25)]"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2.5 8.5L6 12l7.5-8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast должен использоваться внутри ToastProvider')
  return ctx
}

/* ---------- Подсказка ---------- */

export function Info({ text, label = 'Подробнее' }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <span className="relative inline-flex" ref={ref}>
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={(e) => { e.stopPropagation(); setOpen((v) => !v) }}
        className={`flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full border text-[10px] font-semibold leading-none transition-colors ${
          open ? 'border-ink bg-ink text-white' : 'border-ink/30 text-ink/55 hover:border-ink hover:text-ink'
        }`}
      >
        i
      </button>
      {open && (
        <span
          role="tooltip"
          className="animate-fade-up absolute left-1/2 top-[calc(100%+8px)] z-40 w-64 -translate-x-1/2 border border-line bg-white p-3.5 text-[12px] font-normal normal-case leading-relaxed tracking-normal text-graphite shadow-[0_16px_44px_rgba(0,0,0,0.14)]"
        >
          {text}
        </span>
      )}
    </span>
  )
}

/* ---------- Заголовок секции ---------- */

export function Eyebrow({ children, className = '' }) {
  return (
    <span className={`block text-[11px] uppercase tracking-[0.22em] text-ink/45 ${className}`}>
      {children}
    </span>
  )
}

/* ---------- Модальное окно ---------- */

export function Modal({ open, onClose, title, children, wide = false }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center md:items-center">
      <button
        aria-label="Закрыть"
        onClick={onClose}
        className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`animate-fade-up relative max-h-[90vh] w-full overflow-y-auto border border-line bg-white p-6 md:p-8 ${
          wide ? 'md:max-w-2xl' : 'md:max-w-lg'
        }`}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <h3 className="text-lg tracking-tight">{title}</h3>
          <button
            onClick={onClose}
            aria-label="Закрыть"
            className="text-ink/50 transition-colors hover:text-ink"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

/* ---------- Пилюля-опция ---------- */

export function OptionPill({ active, onClick, children, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`border px-3.5 py-2.5 text-left text-[12.5px] transition-colors ${
        active
          ? 'border-ink bg-ink text-white'
          : 'border-line bg-white text-ink hover:border-ink/40'
      } ${className}`}
    >
      {children}
    </button>
  )
}

export function formatShort(config) {
  const parts = [
    config.model === 'hoodie' ? 'Худи'
      : config.model === 'zip' ? 'Зип-худи'
        : config.model === 'sweatshirt' ? 'Свитшот' : 'Футболка',
    config.fit === 'classic' ? 'Classic' : config.fit === 'relaxed' ? 'Relaxed' : 'Boxy',
    config.size,
  ]
  return parts.join(' · ')
}
