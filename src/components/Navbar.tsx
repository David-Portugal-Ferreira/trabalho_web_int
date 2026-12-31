import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useSession } from '../contexts/SessionContext'
import { useTheme } from '../contexts/ThemeContext'
import AuthModal from './AuthModal'

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const { user, displayName, logout } = useSession()
  const { theme, toggle } = useTheme()
  const [modal, setModal] = useState(false)
  const [menu, setMenu] = useState(false)
  const [imgError, setImgError] = useState(false)

  useEffect(() => { setImgError(false) }, [user?.picture])

  const link = 'py-3 font-semibold hover:text-copper'
  const ghost = 'grid size-11 place-items-center rounded-full border border-white/25 text-sm font-semibold hover:bg-white/10'

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between gap-4 bg-navy-900/90 px-[6vw] py-3.5 text-white backdrop-blur-md">
        <Link to="/" className="font-display text-2xl font-bold">Casa Norte</Link>
        <nav className="flex flex-wrap items-center gap-6 md:gap-8">
          <a href="/#oque" className={link}>{t('nav.about')}</a>
          <a href="/#produtos" className={link}>{t('nav.products')}</a>
          <a href="/#contactos" className={link}>{t('nav.contacts')}</a>
          <NavLink to="/imoveis" className={link}>{t('nav.properties')}</NavLink>

          <button onClick={() => i18n.changeLanguage(i18n.language === 'pt' ? 'en' : 'pt')} className={ghost}
            aria-label="Language">{i18n.language === 'pt' ? 'EN' : 'PT'}</button>
          <button onClick={toggle} className={ghost}
            aria-label={theme === 'dark' ? t('theme.toLight') : t('theme.toDark')}>{theme === 'dark' ? '☀' : '☾'}</button>

          {!user ? (
            <button onClick={() => setModal(true)} className="min-h-11 rounded-full bg-gold px-6 font-semibold text-navy-800">
              {t('nav.login')}
            </button>
          ) : (
            <div className="relative">
              <button onClick={() => setMenu(m => !m)} className="flex min-h-11 items-center gap-2.5 font-semibold">
                {user.picture && !imgError
                  ? <img src={user.picture} alt="" referrerPolicy="no-referrer" onError={() => setImgError(true)} className="size-10 rounded-full object-cover" />
                  : <span className="grid size-10 place-items-center rounded-full bg-gold font-bold text-navy-800">{(displayName || user.name || user.email || 'U').charAt(0).toUpperCase()}</span>}
                {(displayName || user.name || user.email || '').split(' ')[0]} ▾
              </button>
              {menu && (
                <div className="absolute right-0 top-14 flex min-w-56 flex-col rounded-2xl bg-white p-2 text-ink shadow-2xl dark:bg-[#12243a] dark:text-white" onClick={() => setMenu(false)}>
                  <Link to="/perfil" className="rounded-lg px-4 py-3.5 hover:bg-cream dark:hover:bg-white/10">{t('nav.profile')}</Link>
                  <Link to="/perfil#guardados" className="rounded-lg px-4 py-3.5 hover:bg-cream dark:hover:bg-white/10">{t('nav.saved')}</Link>
                  <Link to="/perfil#definicoes" className="rounded-lg px-4 py-3.5 hover:bg-cream dark:hover:bg-white/10">{t('nav.settings')}</Link>
                  <button onClick={logout} className="min-h-12 border-t border-line px-4 py-3.5 text-left font-semibold text-copper">{t('nav.logout')}</button>
                </div>
              )}
            </div>
          )}
        </nav>
      </header>
      {modal && <AuthModal onClose={() => setModal(false)} />}
    </>
  )
}
