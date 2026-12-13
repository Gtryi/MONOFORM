import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { CartProvider } from './store/CartContext.jsx'
import { ToastProvider } from './components/ui.jsx'
import { CartDrawer, Footer, Header } from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Builder from './pages/Builder.jsx'
import Catalog from './pages/Catalog.jsx'
import Checkout from './pages/Checkout.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <CartProvider>
      <ToastProvider>
        <div className="flex min-h-dvh flex-col">
          <ScrollToTop />
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/builder" element={<Builder />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route
                path="*"
                element={
                  <div className="mx-auto max-w-xl px-6 py-24 text-center">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-ink/40">404</p>
                    <h1 className="mt-4 text-[32px] tracking-tightest">Страница не найдена</h1>
                    <Link to="/" className="mt-6 inline-block border border-ink px-6 py-3 text-[11px] uppercase tracking-[0.14em]">
                      На главную
                    </Link>
                  </div>
                }
              />
            </Routes>
          </main>
          <Footer />
          <CartDrawer />
        </div>
      </ToastProvider>
    </CartProvider>
  )
}
