function Cabecalho() {
  return (
    <header className="cabecalho">
      <a className="marca" href="#inicio">
        <span className="marca-simbolo">C</span>
        CIRCUITO.
      </a>

      <nav className="navegacao">
        <a href="#agenda">Programação</a>
        <a href="#sobre">Sobre o projeto</a>
      </nav>

      <a className="cabecalho-acao" href="#agenda">
        Ver agenda
      </a>
    </header>
  );
}

export default Cabecalho;