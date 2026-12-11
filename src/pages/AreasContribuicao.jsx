import { useState, useEffect } from 'react'
import './AreasContribuicao.css'
function AreasContribuicao() {

      const [nome, setNome] = useState('')
      const [descricao, setDescricao] = useState('')
      const [aliquota, setAliquota] = useState('')
      const [editandoId, setEditandoId] = useState(null)
      const [areas, setAreas] = useState(() => {
      const areasSalvas = localStorage.getItem('areas')
        return areasSalvas ? JSON.parse(areasSalvas) : []
        })
      
      useEffect(() => {
        localStorage.setItem('areas', JSON.stringify(areas))
        }, [areas])
      
  function cadastrarArea(event) {
    event.preventDefault()

    if (editandoId !== null) {
      setAreas(areas.map((area) =>
        area.id === editandoId
          ? { ...area, nome, descricao, aliquota }
          : area
      ))

      setEditandoId(null)

    } else {
      const novaArea = {
        id: Date.now(),
        nome: nome,
        descricao: descricao,
        aliquota: aliquota
      }

      setAreas([...areas, novaArea])
    }

    setNome('')
    setDescricao('')
    setAliquota('')

    
}

  function excluirArea(id) {
  setAreas(areas.filter((area) => area.id !== id))
  }

  function editarArea(area) {
    setNome(area.nome)
    setDescricao(area.descricao)
    setAliquota(area.aliquota)
    setEditandoId(area.id)
}

  return (
    <div className="pagina-contribuicao">
      <h1>Áreas de Contribuição</h1>

      <p>
        Gerenciamento das áreas de contribuição do município.
      </p>

      <form onSubmit={cadastrarArea}>
  <input
    type="text"
    placeholder="Nome da área"
    value={nome}
    onChange={(event) => setNome(event.target.value)}
    required
  />

  <input
    type="text"
    placeholder="Descrição"
    value={descricao}
    onChange={(event) => setDescricao(event.target.value)}
    required
  />

  <input
    type="number"
    placeholder="Alíquota do IPTU (%)"
    value={aliquota}
    onChange={(event) => setAliquota(event.target.value)}
    required
  />

  <button type="submit">
  {editandoId !== null ? 'Salvar alterações' : 'Cadastrar área'}
  </button>
</form>

      <div className="lista-areas">
        <h2>Áreas cadastradas</h2>

        {areas.length === 0 ? (
            <p>Nenhuma área cadastrada ainda.</p>
        ) : (
            areas.map((area) => (
            <div key={area.id}>
                <h3>{area.nome}</h3>
                <p>{area.descricao}</p>
                <p>Alíquota: {area.aliquota}%</p>

                <div className="botoes-acoes">
                  <button onClick={() => editarArea(area)}>
                    Editar
                  </button>

                  <button onClick={() => excluirArea(area.id)}>
                    Excluir
                  </button>
               </div>
            </div>
            ))
        )}
        </div>
    </div>
  )
}

export default AreasContribuicao
