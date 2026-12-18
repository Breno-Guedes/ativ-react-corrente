const integrantes = [
  'Breno de Souza Guedes',
  'Marina Alves dos Santos',
  'Vinicius Vieira Romão',
];

function Rodape() {
  return (
    <footer className="rodape" id="sobre">
      <div className="rodape-topo">
        <a className="marca marca-clara" href="#inicio">
          <span className="marca-simbolo">C</span>

          <span>
            CIRCUITO
            <span className="marca-ponto">.</span>
            <small>AGENDA CULTURAL</small>
          </span>
        </a>
      </div>

      <div className="rodape-base">
        <span>© 2026 CIRCUITO CULTURAL · CORRENTE, PI</span>

        <span className="integrantes">
          INTEGRANTES: {integrantes.join(' · ')}
        </span>
      </div>
    </footer>
  );
}

export default Rodape;