function Conquistas({ conquistas, conquistaDesbloqueada }) {
  return (
    <section className="conquistas">
      <h2 className="titulo-conquistas">🏆 Conquistas</h2>

      <p className="subtitulo-conquistas">
        Continue estudando para desbloquear novos marcos da sua jornada.
      </p>

      <div className="lista-conquistas">
        {conquistas.map((conquista) => {
          const desbloqueada = conquistaDesbloqueada(conquista);

          return (
            <div
              className={`card-conquista ${
                desbloqueada ? "conquista-ok" : "conquista-bloqueada"
              }`}
              key={conquista.titulo}
            >
              <div className="icone-conquista">
                {desbloqueada ? conquista.icone : "🔒"}
              </div>

              <div>
                <h3>{desbloqueada ? conquista.titulo : "???"}</h3>
                <p>
                  {desbloqueada
                    ? conquista.descricao
                    : "Continue estudando para desbloquear."}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Conquistas;