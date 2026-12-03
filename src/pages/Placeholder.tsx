// Páginas das próximas fases (listagem, detalhe, perfil)
export default function Placeholder({ title }: { title: string }) {
  return (
    <section className="px-[6vw] pb-24 pt-40">
      <h1 className="font-display text-5xl">{title}</h1>
      <p className="mt-4 text-slate">Em construção — próxima fase.</p>
    </section>
  )
}
