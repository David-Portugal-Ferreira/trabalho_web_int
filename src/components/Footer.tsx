import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()
  const h = 'text-sm tracking-widest text-gold uppercase'
  return (
    <footer className="flex flex-col gap-12 bg-navy-900 px-[6vw] pb-8 pt-20 text-[#c9d6e2]">
      <div className="flex flex-wrap gap-12">
        <div className="flex flex-1 basis-72 flex-col gap-3.5">
          <div className="font-display text-3xl font-bold text-white">Casa Norte</div>
          <p className="max-w-80 leading-7">{t('footer.about')}</p>
        </div>
        <div className="flex flex-1 basis-56 flex-col gap-2.5">
          <div className={h}>{t('nav.contacts')}</div>
          <div className="leading-8">[MORADA DA LOJA]<br />[CÓDIGO POSTAL, CIDADE]<br />[EMAIL]<br />[TELEMÓVEL]</div>
        </div>
        <div className="flex flex-1 basis-52 flex-col gap-1.5">
          <div className={h}>{t('nav.properties')}</div>
          <Link to="/imoveis" className="py-1.5">{t('cats.Moradia')} / {t('cats.Apartamento')}</Link>
          <Link to="/imoveis" className="py-1.5">{t('cats.Terreno')}</Link>
          <Link to="/imoveis" className="py-1.5">{t('cats.Ruina')}</Link>
        </div>
      </div>
      <div className="border-t border-white/10 pt-6 text-sm opacity-80">© 2026 Casa Norte. {t('footer.rights')}</div>
    </footer>
  )
}
