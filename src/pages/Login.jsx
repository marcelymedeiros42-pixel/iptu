import { useState } from 'react'
import { supabase } from '../supabase'
import './Login.css'
import fundoLogin from '../assets/fundo.png'

function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')

  async function fazerLogin(event) {
    event.preventDefault()
    setErro('')

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: senha
    })

    if (error) {
      setErro('E-mail ou senha incorretos.')
    }
  }

  return (
    <div
        className="tela-login"
        style={{
            backgroundImage: `url(${fundoLogin})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
        }}
        >
      <form onSubmit={fazerLogin}>
        <h1>Sistema IPTU</h1>
        <h2>Entrar</h2>

        <input
          type="email"
          placeholder="Seu e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Sua senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />

        {erro && <p>{erro}</p>}

        <button type="submit">Entrar</button>
      </form>
    </div>
  )
}

export default Login