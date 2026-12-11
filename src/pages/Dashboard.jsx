import { useState, useEffect } from 'react'
import CartaoIndicador from '../components/CartaoIndicador'
import './Dashboard.css'

function Dashboard() {

  const [totalContribuintes, setTotalContribuintes] = useState(0)
  const [totalAreas, setTotalAreas] = useState(0)
  const [ultimosContribuintes, setUltimosContribuintes] = useState([])
  const [ultimasAreas, setUltimasAreas] = useState([])
  useEffect(() => {
  const contribuintesSalvos = JSON.parse(
    localStorage.getItem('contribuintes')
  ) || []

  const areasSalvas = JSON.parse(
    localStorage.getItem('areas')
  ) || []

  setTotalContribuintes(contribuintesSalvos.length)
  setTotalAreas(areasSalvas.length)
  setUltimosContribuintes([...contribuintesSalvos].reverse().slice(0, 3))
  setUltimasAreas([...areasSalvas].reverse().slice(0, 3))

  }, [])

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <p>Bem-vindo ao Sistema do IPTU!</p>
    <div className="cartoes">
      <CartaoIndicador titulo="Contribuintes" valor={totalContribuintes} />
      <CartaoIndicador titulo="Pendências" valor={12} />
      <CartaoIndicador titulo="Áreas cadastradas" valor={totalAreas} />
    </div>
    <div className="informacoes-recentes">
  <h2>Informações recentes</h2>
  <hr />

  <h3>Últimos contribuintes</h3>
  <ul>
    {ultimosContribuintes.map((contribuinte) => (
      <li key={contribuinte.id || contribuinte.cpf}>
        {contribuinte.nome}
      </li>
    ))}
  </ul>

  <h3>Últimas áreas cadastradas</h3>
  <ul>
    {ultimasAreas.map((area) => (
      <li key={area.id}>
        {area.nome}
      </li>
    ))}
  </ul>
</div>
    </div>
  )
}

export default Dashboard