function Estatisticas({ historico, conquistas, conquistaDesbloqueada }) {
  const totalSessoes = historico.length;
  const totalMinutos = totalSessoes * 25;
  const horas = Math.floor(totalMinutos / 60);
  const minutos = totalMinutos % 60;

  const conquistasObtidas = conquistas.filter((conquista) =>
    conquistaDesbloqueada(conquista)
  ).length;

  const ultimoLivro =
    historico.length > 0 ? historico[0].livro : "Nenhum ainda";

  const diasSemana = [
    "domingo",
    "segunda-feira",
    "terça-feira",
    "quarta-feira",
    "quinta-feira",
    "sexta-feira",
    "sábado",
  ];

  const progressoSemana = diasSemana.map((dia) => {
    const sessoesDoDia = historico.filter((sessao) => {
      const dataSessao = new Date(sessao.id);
      const diaSessao = diasSemana[dataSessao.getDay()];
      return diaSessao === dia;
    });

    return {
      dia,
      sessoes: sessoesDoDia.length,
    };
  });

  const maiorQuantidade = Math.max(
    ...progressoSemana.map((item) => item.sessoes),
    1
  );

  return (
    <section className="estatisticas">
      <h2 className="titulo-estatisticas">📊 Estatísticas</h2>

      <p className="subtitulo-estatisticas">
        Seu progresso na Biblioteca Pomodoro.
      </p>

      <div className="cards-estatisticas">
        <div className="card-estatistica">
          <span>📚</span>
          <h3>{totalSessoes}</h3>
          <p>Livros desbloqueados</p>
        </div>

        <div className="card-estatistica">
          <span>⏰</span>
          <h3>
            {horas}h {minutos}m
          </h3>
          <p>Tempo estudado</p>
        </div>

        <div className="card-estatistica">
          <span>🔥</span>
          <h3>{totalSessoes}</h3>
          <p>Sessões concluídas</p>
        </div>

        <div className="card-estatistica">
          <span>🏆</span>
          <h3>{conquistasObtidas}</h3>
          <p>Conquistas obtidas</p>
        </div>
      </div>

      <div className="ultimo-livro">
        <h3>📖 Último livro descoberto</h3>
        <p>{ultimoLivro}</p>
      </div>

      <div className="grafico-progresso">
        <h3>📊 Progresso da semana</h3>

        {progressoSemana.map((item) => (
          <div className="linha-grafico" key={item.dia}>
            <span className="dia-grafico">{item.dia}</span>

            <div className="barra-fundo">
              <div
                className="barra-preenchida"
                style={{
                  width: `${(item.sessoes / maiorQuantidade) * 100}%`,
                }}
              ></div>
            </div>

            <span className="qtd-grafico">{item.sessoes}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Estatisticas;