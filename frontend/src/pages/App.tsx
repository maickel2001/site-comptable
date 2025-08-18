import { Outlet, Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import AuthModal from '@/components/AuthModal'
import { getLocale, setLocale, t } from '@/i18n'

function useTheme() {
  useEffect(() => {
    const saved = localStorage.getItem('theme')
    const isDark = saved ? saved === 'dark' : true
    document.documentElement.classList.toggle('dark', isDark)
  }, [])
  const toggle = () => {
    const isDark = document.documentElement.classList.toggle('dark')
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }
  return { toggle }
}

export default function App() {
  const { toggle } = useTheme()
  const location = useLocation()
  const { user, logout, login, register } = useAuth()
  const [authOpen, setAuthOpen] = useState(false)
  const [locale, setLoc] = useState(getLocale())

  useEffect(() => {
    // SEO: simple per-route title
    const titles: Record<string, string> = {
      '/': 'Premium Accounting',
      '/about': 'About',
      '/services': 'Services',
      '/portfolio': 'Portfolio',
      '/blog': 'Blog',
      '/contact': 'Contact',
      '/client': 'Client Dashboard',
      '/admin': 'Admin Panel',
    }
    document.title = titles[location.pathname] || 'Premium Accounting'
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-deep text-white bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.07),transparent_40%),radial-gradient(ellipse_at_bottom_right,rgba(249,115,22,0.12),transparent_45%)]">
      <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl">A&D</Link>
        <nav className="flex gap-5 text-silver">
          <Link to="/services">{t('services', locale)}</Link>
          <Link to="/portfolio">{t('portfolio', locale)}</Link>
          <Link to="/blog">{t('blog', locale)}</Link>
          <Link to="/about">{t('about', locale)}</Link>
          <Link to="/contact">{t('contact', locale)}</Link>
          <Link to="/client">{t('client', locale)}</Link>
          <Link to="/admin">{t('admin', locale)}</Link>
          <button onClick={toggle} className="ml-2 glass px-3 py-1">🌙</button>
          <select
            value={locale}
            onChange={(e) => {
              const v = e.target.value as 'en' | 'fr'
              setLoc(v)
              setLocale(v)
            }}
            className="glass px-2"
          >
            <option value="en">EN</option>
            <option value="fr">FR</option>
          </select>
          {user ? (
            <button className="glass px-3" onClick={() => logout()}>{t('logout', locale)}</button>
          ) : (
            <button className="glass px-3" onClick={() => setAuthOpen(true)}>{t('login', locale)}</button>
          )}
        </nav>
      </header>
      <main className="max-w-7xl mx-auto px-6 pb-20">
        <Outlet />
      </main>
      <footer className="max-w-7xl mx-auto px-6 py-10 text-silver">
        <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} Accountant & Developer</div>
          <NewsletterForm locale={locale} />
        </div>
      </footer>
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} onLogin={login} onRegister={register} />
    </div>
  )
}

import { FormEvent, useState as useSt } from 'react'
import { api } from '@/config'

function NewsletterForm({ locale }: { locale: 'en' | 'fr' }) {
  const [email, setEmail] = useSt('')
  const [msg, setMsg] = useSt('')
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setMsg('')
    try {
      await api('/newsletter/subscribe.php', { method: 'POST', body: JSON.stringify({ email }) })
      setMsg('✓')
      setEmail('')
    } catch (e: any) {
      setMsg(e.message)
    }
  }
  return (
    <form onSubmit={submit} className="flex gap-2">
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t('email', locale)} className="glass px-3 py-1" />
      <button className="btn-glass" type="submit">{t('subscribe', locale)}</button>
      {msg && <span className="text-accent">{msg}</span>}
    </form>
  )
}

