import avatarBiblioteca from "../assets/avatarBiblioteca.gif";

function Biblioteca({
  livros,
  historico,
  livroSelecionado,
  setLivroSelecionado,
  prateleiras,
}) {
  return (
    <section className="biblioteca">
      <h2 className="titulo-biblioteca">📖 Minha Biblioteca</h2>

      <p className="subtitulo-biblioteca">
        A cada sessão concluída, um novo livro entra na sua estante.
      </p>

      <img
        src={avatarBiblioteca}
        alt="Avatar da biblioteca"
        className="avatar-biblioteca"
      />

      <div className="estantes">
        {prateleiras.map((prateleira, numeroPrateleira) => (
          <div className="estante" key={numeroPrateleira}>
            <h3 className="nome-prateleira">
              Prateleira {numeroPrateleira + 1}
            </h3>

            <div className="livros-prateleira">
              {prateleira.map((livro) => {
                const desbloqueado = historico.some(
                  (sessao) => sessao.livro === livro.titulo
                );

                return (
                  <button
                    key={livro.titulo}
                    className={`livro ${livro.cor} ${
                      desbloqueado ? "desbloqueado" : "bloqueado"
                    }`}
                    onClick={() =>
                      desbloqueado && setLivroSelecionado(livro)
                    }
                  >
                    {livro.capa ? (
  <img
    src={livro.capa}
    alt={desbloqueado ? livro.titulo : "Livro bloqueado"}
    className="capa-mini"
  />
) : (
  <span>{desbloqueado ? livro.titulo : "???"}</span>
)}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {livroSelecionado && (
        <div className="popup-fundo" onClick={() => setLivroSelecionado(null)}>
          <div className="popup-livro" onClick={(e) => e.stopPropagation()}>
            <button
              className="fechar-popup"
              onClick={() => setLivroSelecionado(null)}
            >
              ✕
            </button>

            <div className={`capa-popup ${livroSelecionado.cor}`}>
              <img
                src={livroSelecionado.capa || "/capas/literatura.jpg"}
                alt={livroSelecionado.titulo}
                className="capa-livro"
              />
            </div>

            <div className="info-popup">
              <h3>{livroSelecionado.titulo}</h3>
              <p className="autor-popup">{livroSelecionado.autor}</p>
              <p>{livroSelecionado.sinopse}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Biblioteca;