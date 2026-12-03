import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { properties, categoryGradient, Category } from '../data/properties'

const cats: Category[] = ['Moradia', 'Terreno', 'Apartamento', 'Ruina']

export default function Home() {
  const { t } = useTranslation()
  const h2 = 'font-display text-5xl font-medium leading-[1.1]'

  return (
    <>
      <section id="inicio" className="flex min-h-[760px] flex-col justify-center px-[6vw] pb-24 pt-40 text-white"
        style={{ background: 'radial-gradient(circle at 82% 18%,rgba(240,201,135,.4),transparent 42%),linear-gradient(135deg,#0e2238,#2a6399 70%,#5b8cbc)' }}>
        <div className="flex max-w-3xl flex-col gap-7">
          <div className="text-sm tracking-[.2em] text-gold uppercase">{t('hero.kicker')}</div>
          <h1 className="font-display text-5xl leading-[1.02] font-medium md:text-7xl">{t('hero.title')}</h1>
          <p className="max-w-xl text-lg leading-relaxed opacity-90">{t('hero.text')}</p>
          <Link to="/imoveis" className="self-start rounded-full bg-gold px-8 py-4 font-semibold text-navy-800 shadow-xl">{t('hero.cta')}</Link>
        </div>
      </section>

      <section id="oque" className="flex flex-col gap-14 px-[6vw] py-28">
        <h2 className={`${h2} max-w-2xl`}>{t('services.title')}</h2>
        <div className="grid gap-8 [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
          {(['s1', 's2', 's3'] as const).map(k => (
            <div key={k} className="flex flex-col gap-3 border-t-2 border-brand pt-6">
              <h3 className="text-xl font-semibold">{t(`services.${k}`)}</h3>
              <p className="leading-relaxed text-slate">{t(`services.${k}t`)}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="produtos" className="flex flex-col gap-14 bg-white px-[6vw] py-28 dark:bg-[#0f2033]">
        <h2 className={h2}>{t('cats.title')}</h2>
        <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))]">
          {cats.map(c => (
            <Link key={c} to={`/imoveis?cat=${c}`}
              className="group relative flex min-h-[400px] flex-col justify-end overflow-hidden rounded-3xl transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
              <div className="absolute inset-0 transition duration-700 group-hover:scale-105" style={{ background: categoryGradient[c] }} />
              <div className="relative flex flex-col gap-1.5 bg-gradient-to-t from-black/60 to-transparent p-7 text-white">
                <h3 className="font-display text-3xl font-medium">{t(`cats.${c}`)}</h3>
                <div className="text-sm opacity-90">{properties.filter(p => p.category === c).length} imóveis</div>
                <span className="mt-2 font-semibold">{t('cats.explore')} →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="contactos" className="flex flex-wrap gap-16 bg-navy-800 px-[6vw] py-28 text-white">
        <div className="flex flex-1 basis-80 flex-col gap-5">
          <h2 className={h2}>Vamos falar sobre o seu próximo lar.</h2>
          <div className="leading-8 opacity-90">[MORADA DA LOJA]<br />[TELEFONE]<br />[EMAIL]<br />[HORÁRIO]</div>
        </div>
        <form className="flex flex-1 basis-96 flex-col gap-4" onSubmit={e => e.preventDefault()}>
          {['Nome', 'Email'].map(l => (
            <label key={l} className="flex flex-col gap-2 text-sm">{l}
              <input type={l === 'Email' ? 'email' : 'text'} className="rounded-xl bg-white p-3.5 text-base text-ink" /></label>
          ))}
          <label className="flex flex-col gap-2 text-sm">Mensagem
            <textarea rows={4} className="rounded-xl bg-white p-3.5 text-base text-ink" /></label>
          <button className="min-h-12 self-start rounded-full bg-gold px-8 font-semibold text-navy-800">Enviar mensagem</button>
        </form>
      </section>
    </>
  )
}
