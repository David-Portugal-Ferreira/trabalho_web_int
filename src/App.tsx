import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Placeholder from './pages/Placeholder'

function ScrollToHash() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToHash />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/imoveis" element={<Placeholder title="Imóveis" />} />
          <Route path="/imoveis/:id" element={<Placeholder title="Detalhe do imóvel" />} />
          <Route path="/perfil" element={<Placeholder title="O meu perfil" />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
