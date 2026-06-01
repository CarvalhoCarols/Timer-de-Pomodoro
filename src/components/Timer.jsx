import Narradora from "./Narradora.jsx";

function Timer({
  usaesse,
  tempo,
  rodando,
  setRodando,
  materia,
  setMateria,
  historico,
  formatarTempo,
  reiniciar,
  simularSessao,
}) {
  return (
    <>
     <Narradora usaesse={usaesse} historico={historico} />

      <input
        className="input-materia"
        type="text"
        placeholder="O que você vai estudar?"
        value={materia}
        onChange={(e) => setMateria(e.target.value)}
      />

      <div className="area-timer">
        <img src={usaesse} alt="Avatar estudando" className="avatar" />

        <div className="timer-card">
          <p className="timer-label">✨ Sessão atual ✨</p>
          <h2 className="tempo">{formatarTempo()}</h2>

          <div className="decoracao">
            <span>❧</span>
            <span>💗</span>
            <span>❧</span>
          </div>
        </div>
      </div>

      <div className="botoes">
        <button className="botao iniciar" onClick={() => setRodando(!rodando)}>
          {rodando ? "⏸ Pausar" : "▶ Iniciar"}
        </button>

        <button className="botao reiniciar" onClick={reiniciar}>
          ↻ Reiniciar
        </button>

        <button className="botao teste" onClick={simularSessao}>
          + Sessão teste
        </button>
      </div>
    </>
  );
}

export default Timer;