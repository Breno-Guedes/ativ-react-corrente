function EventoCard({ titulo, categoria, data, dia, mes, local, horario, cor, numero }) {
  return (
    <article className="evento-card">
      <div className={`evento-arte ${cor}`}>
        <span className="evento-numero">C. / {numero}</span>
        <div className="arte-forma" aria-hidden="true"><span /><i /></div>
        <span className="arte-tipo">{categoria}</span>
      </div>
      <div className="evento-info">
        <div className="evento-meta"><span>{data}</span><span className="meta-separador">/</span><span>{horario}</span></div>
        <h3>{titulo}</h3>
        <div className="evento-local"><span className="local-icone" aria-hidden="true">⌖</span>{local}</div>
        <div className="evento-baixo"><span className="evento-tag">{categoria}</span><div className="data-mini"><b>{dia}</b><span>{mes}</span></div></div>
      </div>
    </article>
  )
}
export default EventoCard
