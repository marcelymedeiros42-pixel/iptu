
import { useState, useEffect } from 'react'
import './Contribuintes.css'

function Contribuintes() {
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [nome, setNome] = useState('')
  const [cpf, setCpf] = useState('')
  const [endereco, setEndereco] = useState('')
  const [contribuintes, setContribuintes] = useState(() => {
  const dadosSalvos = localStorage.getItem('contribuintes')
  return dadosSalvos ? JSON.parse(dadosSalvos) : []
  })
  useEffect(() => {
  localStorage.setItem('contribuintes', JSON.stringify(contribuintes))
  }, [contribuintes])
  const [indiceEditando, setIndiceEditando] = useState(null)

  function cadastrarContribuinte(event) {
    event.preventDefault()

    const novoContribuinte = {
      nome,
      cpf,
      endereco
    }

    if (indiceEditando !== null) {
      const listaAtualizada = [...contribuintes]
      listaAtualizada[indiceEditando] = novoContribuinte
      setContribuintes(listaAtualizada)
    } else {
      setContribuintes([...contribuintes, novoContribuinte])
    }
    
    limparFormulario()
  }

  function editarContribuinte(contribuinte, index) {
    setNome(contribuinte.nome)
    setCpf(contribuinte.cpf)
    setEndereco(contribuinte.endereco)
    setIndiceEditando(index)
    setMostrarFormulario(true)
  }

  function limparFormulario() {
    setNome('')
    setCpf('')
    setEndereco('')
    setIndiceEditando(null)
    setMostrarFormulario(false)
  }

  return (
    <div className="pagina-contribuintes">
      <h1>Contribuintes</h1>
      <p>Cadastro e gerenciamento de contribuintes.</p>

      <button onClick={() => {
        limparFormulario()
        setMostrarFormulario(true)
      }}>
        Novo Contribuinte
      </button>

      {mostrarFormulario && (
  <div className="formulario-contribuinte">
          <h2>
            {indiceEditando !== null
              ? 'Editar Contribuinte'
              : 'Cadastro de Contribuinte'}
          </h2>

          <form onSubmit={cadastrarContribuinte}>
            <label>Nome completo</label>
            <input
              type="text"
              placeholder="Digite o nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />

            <label>CPF</label>
            <input
              type="text"
              placeholder="Digite o CPF"
              value={cpf}
              onChange={(e) => setCpf(e.target.value)}
              required
            />

            <label>Endereço</label>
            <input
              type="text"
              placeholder="Digite o endereço"
              value={endereco}
              onChange={(e) => setEndereco(e.target.value)}
              required
            />

            <button type="submit">
              {indiceEditando !== null ? 'Salvar Alterações' : 'Cadastrar'}
            </button>

            <button type="button" onClick={limparFormulario}>
              Cancelar
            </button>
          </form>
        </div>
      )}

      <h2>Lista de Contribuintes</h2>

      <div className="lista-contribuintes">
        {contribuintes.length === 0 && (
            <p>Nenhum contribuinte cadastrado.</p>
        )}
        {contribuintes.map((contribuinte, index) => (
          <div className="item-contribuinte" key={index}>
            <h3>{contribuinte.nome}</h3>
            <p>CPF: {contribuinte.cpf}</p>
            <p>Endereço: {contribuinte.endereco}</p>

            <div className="botoes-acoes">
              <button onClick={() => editarContribuinte(contribuinte, index)}>
                Editar
              </button>

              <button onClick={() => {
                setContribuintes(
                  contribuintes.filter((item, i) => i !== index)
                )

                window.dispatchEvent(new Event('dadosAtualizados'))
              }}>
                Excluir
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Contribuintes
