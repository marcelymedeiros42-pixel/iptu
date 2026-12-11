import { useState, useEffect } from 'react'
import { supabase } from './supabase'

import Login from './pages/Login'
import Cabecalho from './components/Cabecalho'
import MenuLateral from './components/MenuLateral'
import Dashboard from './pages/Dashboard'
import Contribuintes from './pages/Contribuintes'
import AreasContribuicao from './pages/AreasContribuicao'

import './App.css'

function App() {
  const [sessao, setSessao] = useState(null)
  const [paginaAtual, setPaginaAtual] = useState('dashboard')
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSessao(data.session)
      setCarregando(false)
    })

    const { data } = supabase.auth.onAuthStateChange(
      (_evento, session) => {
        setSessao(session)
      }
    )

    return () => data.subscription.unsubscribe()
  }, [])

  if (carregando) return <p>Carregando...</p>

  if (!sessao) {
    return <Login />
  }

  return (
    <div>
      <Cabecalho />
      <div className="conteudo">
        <MenuLateral onSelecionarPagina={setPaginaAtual} />

        {paginaAtual === 'dashboard' && <Dashboard />}
        {paginaAtual === 'contribuintes' && <Contribuintes />}
        {paginaAtual === 'areas' && <AreasContribuicao />}
      </div>
    </div>
  )
}

export default App