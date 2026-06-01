function Historico({ historico, avatarHistorico }) {
  return (
    <section className="historico">
      <div className="topo-historico">
        <img
          src={avatarHistorico}
          alt="Avatar Histórico"
          className="avatar-historico"
        />

        <div className="card-total">
          <p>⏰ Tempo total estudado</p>
          <h2>{historico.length * 25} min</h2>
          <span>{Math.floor((historico.length * 25) / 60)}h acumuladas</span>
        </div>
      </div>

      <h2 className="titulo-historico">📖 Estudos 📖</h2>

      {historico.length === 0 ? (
        <p className="vazio">Nenhuma sessão registrada ainda.</p>
      ) : (
        historico.map((sessao, index) => (
          <div className="sessao" key={sessao.id}>
            <div className="numero-sessao">
              🌸 Sessão #{historico.length - index}
            </div>

            <h3>{sessao.materia}</h3>

            <p>📚 Livro ganho: {sessao.livro}</p>
            <p>⏱ Tempo: {sessao.tempo}</p>
            <p>📅 {sessao.data}</p>
          </div>
        ))
      )}
    </section>
  );
}

export default Historico;