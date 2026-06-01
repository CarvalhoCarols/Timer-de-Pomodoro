import { useState, useEffect } from "react";
import "./App.css";

import usaesse from "./assets/usaesse.gif";
import avatarHistorico from "./assets/avatarHistorico.gif";

import Timer from "./components/Timer.jsx";
import Historico from "./components/Historico.jsx";
import Biblioteca from "./components/Biblioteca.jsx";
import Conquistas from "./components/Conquistas.jsx";
import Estatisticas from "./components/Estatisticas.jsx";

import { livros } from "./data/livros.js";

const conquistas = [
  {
    icone: "🌱",
    titulo: "Primeira Página",
    descricao: "Complete sua primeira sessão.",
    requisito: 1,
    tipo: "sessoes",
  },
  {
    icone: "📚",
    titulo: "Leitor Iniciante",
    descricao: "Desbloqueie 10 livros.",
    requisito: 10,
    tipo: "livros",
  },
  {
    icone: "⏰",
    titulo: "Maratona",
    descricao: "Estude 10 horas.",
    requisito: 600,
    tipo: "minutos",
  },
  {
    icone: "🔥",
    titulo: "Sequência de Fogo",
    descricao: "Complete 7 sessões de estudo.",
    requisito: 7,
    tipo: "sessoes",
  },
  {
    icone: "👑",
    titulo: "Guardiã da Biblioteca",
    descricao: "Desbloqueie 100 livros.",
    requisito: 100,
    tipo: "livros",
  },
];

function App() {
  const [pagina, setPagina] = useState("timer");
  const [tempo, setTempo] = useState(25 * 60);
  const [rodando, setRodando] = useState(false);
  const [materia, setMateria] = useState("");
  const [livroSelecionado, setLivroSelecionado] = useState(null);

  const [historico, setHistorico] = useState(() => {
    const salvo = localStorage.getItem("historicoPomodoro");
    return salvo ? JSON.parse(salvo) : [];
  });

  useEffect(() => {
    localStorage.setItem("historicoPomodoro", JSON.stringify(historico));
  }, [historico]);

  useEffect(() => {
    let intervalo;

    if (rodando && tempo > 0) {
      intervalo = setInterval(() => {
        setTempo((anterior) => anterior - 1);
      }, 1000);
    }

    if (tempo === 0) {
      finalizarSessao();
    }

    return () => clearInterval(intervalo);
  }, [rodando, tempo]);

  function dividirEmPrateleiras(lista, tamanho) {
    const prateleiras = [];

    for (let i = 0; i < lista.length; i += tamanho) {
      prateleiras.push(lista.slice(i, i + tamanho));
    }

    return prateleiras;
  }

  const prateleiras = dividirEmPrateleiras(livros, 5);

  function conquistaDesbloqueada(conquista) {
    if (conquista.tipo === "sessoes") {
      return historico.length >= conquista.requisito;
    }

    if (conquista.tipo === "livros") {
      return historico.length >= conquista.requisito;
    }

    if (conquista.tipo === "minutos") {
      return historico.length * 25 >= conquista.requisito;
    }

    return false;
  }

  function formatarTempo() {
    const minutos = Math.floor(tempo / 60);
    const segundos = tempo % 60;

    return `${String(minutos).padStart(2, "0")}:${String(segundos).padStart(
      2,
      "0"
    )}`;
  }

  function reiniciar() {
    setTempo(25 * 60);
    setRodando(false);
  }

  function finalizarSessao() {
    setRodando(false);

    const livrosDesbloqueados = historico.map(
  (sessao) => sessao.livro
);

const livrosDisponiveis = livros.filter(
  (livro) => !livrosDesbloqueados.includes(livro.titulo)
);

if (livrosDisponiveis.length === 0) {
  return;
}

const livroGanho =
  livros[Math.floor(Math.random() * livros.length)];

    const novaSessao = {
      id: Date.now(),
      materia: materia || "Estudo livre",
      tempo: "25 minutos",
      livro: livroGanho.titulo,
      data: new Date().toLocaleString("pt-BR"),
    };

    setHistorico([novaSessao, ...historico]);
    setTempo(25 * 60);
  }

  function simularSessao() {
    finalizarSessao();
  }

  function removerSessao(id) {
    const novoHistorico = historico.filter((sessao) => sessao.id !== id);
    setHistorico(novoHistorico);
  }

  function limparHistorico() {
    const confirmar = window.confirm(
      "Tem certeza que deseja apagar todo o histórico?"
    );

    if (confirmar) {
      setHistorico([]);
    }
  }

  return (
    <main className="app">
      <section className="container">
        <h1 className="titulo">
          <span>📚</span> Biblioteca Pomodoro <span>✨</span>
        </h1>

        <div className="menu">
          <button onClick={() => setPagina("timer")}>Timer</button>
          <button onClick={() => setPagina("historico")}>Histórico</button>
          <button onClick={() => setPagina("biblioteca")}>Biblioteca</button>
          <button onClick={() => setPagina("conquistas")}>Conquistas</button>
          <button onClick={() => setPagina("estatisticas")}>
            Estatísticas
          </button>
        </div>

        {pagina === "timer" && (
          <Timer
            usaesse={usaesse}
            tempo={tempo}
            rodando={rodando}
            setRodando={setRodando}
            materia={materia}
            setMateria={setMateria}
            historico={historico}
            formatarTempo={formatarTempo}
            reiniciar={reiniciar}
            simularSessao={simularSessao}
          />
        )}

        {pagina === "historico" && (
          <Historico
            historico={historico}
            avatarHistorico={avatarHistorico}
            removerSessao={removerSessao}
            limparHistorico={limparHistorico}
          />
        )}

        {pagina === "biblioteca" && (
          <Biblioteca
            livros={livros}
            historico={historico}
            livroSelecionado={livroSelecionado}
            setLivroSelecionado={setLivroSelecionado}
            prateleiras={prateleiras}
          />
        )}

        {pagina === "conquistas" && (
          <Conquistas
            conquistas={conquistas}
            conquistaDesbloqueada={conquistaDesbloqueada}
          />
        )}

        {pagina === "estatisticas" && (
          <Estatisticas
            historico={historico}
            conquistas={conquistas}
            conquistaDesbloqueada={conquistaDesbloqueada}
          />
        )}
      </section>
    </main>
  );
}

export default App;