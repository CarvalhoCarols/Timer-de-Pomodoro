function Narradora({ usaesse, historico }) {
  const totalSessoes = historico.length;
  const totalMinutos = totalSessoes * 25;
  const horas = Math.floor(totalMinutos / 60);
  const minutos = totalMinutos % 60;
  const minutosParaLivro = 60 - (totalMinutos % 60);
  const ultimoLivro = historico.length > 0 ? historico[0].livro : null;

  function mensagemNarradora() {
    if (totalSessoes === 0) {
      return "Carol, sua biblioteca ainda está silenciosa. Comece a primeira sessão e vamos acordar essas estantes.";
    }

    if (minutosParaLivro <= 10 && minutosParaLivro !== 60) {
      return `Tá quase! Faltam só ${minutosParaLivro} min para descobrir um novo livro. Não larga agora, hein.`;
    }

    if (totalSessoes === 1) {
      return `Primeira sessão concluída! ${ultimoLivro} entrou para sua estante. O começo já virou história.`;
    }

    if (totalSessoes >= 100) {
      return `Carol, você virou lenda da biblioteca. São ${totalSessoes} sessões e ${horas}h de estudo. Isso aqui já é reinado.`;
    }

    if (totalSessoes >= 50) {
      return `Sua biblioteca está poderosa: ${totalSessoes} sessões concluídas. Cada livro aqui tem cheiro de esforço bonito.`;
    }

    if (totalSessoes >= 20) {
      return `A coleção está crescendo lindamente. Você já estudou ${horas}h ${minutos}min e desbloqueou ${totalSessoes} livros.`;
    }

    if (totalSessoes >= 10) {
      return `Você desbloqueou ${totalSessoes} livros. A estante já está começando a parecer uma biblioteca de respeito.`;
    }

    if (ultimoLivro) {
      return `Seu último livro descoberto foi "${ultimoLivro}". Continue estudando para chamar o próximo para a estante.`;
    }

    return "Continue. Uma biblioteca inteira está sendo construída, sessão por sessão.";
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