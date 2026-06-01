function Narradora({ usaesse, historico }) {
  const totalMinutos = historico.length * 25;
  const horasEstudadas = Math.floor(totalMinutos / 60);
  const minutosParaLivro = 60 - (totalMinutos % 60);

  function mensagemNarradora() {
    if (historico.length === 0) {
      return "Carol, sua biblioteca está esperando a primeira página dessa jornada.";
    }

    if (minutosParaLivro <= 10 && minutosParaLivro !== 60) {
      return `Você está pertinho de descobrir um novo livro. Faltam só ${minutosParaLivro} min.`;
    }

    return `Carol, sua biblioteca cresceu. Você já acumulou ${horasEstudadas}h de estudo. Continue assim e um novo livro será descoberto.`;
  }

  return (
    <div className="narradora">
      <img src={usaesse} alt="Narradora" className="narradora-avatar" />

      <div className="balao-narradora">
        <p>💜 {mensagemNarradora()}</p>
      </div>
    </div>
  );
}

export default Narradora;