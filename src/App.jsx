import { useState } from 'react'
import Cabecalho from './components/Cabecalho'
import EventoCard from './components/EventoCard'
import Rodape from './components/Rodape'
import { eventos, categorias } from './dados/eventos'
import './App.css'

function App() {
  const [categoriaAtiva, setCategoriaAtiva] = useState('Todos')
  const eventosVisiveis = categoriaAtiva === 'Todos' ? eventos : eventos.filter((evento) => evento.categoria === categoriaAtiva)

  return <div className="aplicacao" id="inicio">
    <Cabecalho />
    <main>
      <section className="hero">
        <div className="hero-conteudo">
          <h1>Cultura e eventos<br />em Corrente.</h1>
          <p>Confira os próximos eventos da cidade.</p>
          <a className="botao-principal" href="#agenda">Ver programação</a>
        </div>
      </section>
      <section className="agenda-secao" id="agenda">
        <div className="agenda-cabecalho">
          <h2>Eventos</h2>
        </div>
        <div className="filtros">
          {categorias.map((categoria) => <button key={categoria} className={`filtro ${categoriaAtiva === categoria ? 'ativo' : ''}`} onClick={() => setCategoriaAtiva(categoria)}>{categoria}</button>)}
        </div>
        <div className="grade-eventos">
          {eventosVisiveis.map((evento) => <EventoCard key={evento.id} titulo={evento.titulo} categoria={evento.categoria} data={evento.data} dia={evento.dia} mes={evento.mes} local={evento.local} horario={evento.horario} cor={evento.cor} numero={evento.numero} />)}
        </div>
      </section>
    </main>
    <Rodape />
  </div>
}

export default App