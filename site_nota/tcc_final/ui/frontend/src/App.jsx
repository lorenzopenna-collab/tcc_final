
import { useState } from "react";
import "./App.css";

function App() {
  const [usuario, setUsuario] = useState(null);
  const [pagina, setPagina] = useState("inicio");

  const [login, setLogin] = useState({
    email: "",
    senha: "",
    tipo: "aluno",
  });

  const [notas, setNotas] = useState([
    { materia: "Matemática", nota: 9.2 },
    { materia: "Português", nota: 8.7 },
    { materia: "História", nota: 7.9 },
    { materia: "Biologia", nota: 8.8 },
  ]);

  const [faltas, setFaltas] = useState([
    { materia: "Matemática", faltas: 2 },
    { materia: "História", faltas: 1 },
    { materia: "Biologia", faltas: 3 },
  ]);

  const aulas = [
    {
      horario: "07:00",
      materia: "Matemática",
      assunto: "Função quadrática",
      sala: "Sala 12",
    },
    {
      horario: "09:10",
      materia: "História",
      assunto: "Revolução Industrial",
      sala: "Sala 08",
    },
    {
      horario: "10:50",
      materia: "Biologia",
      assunto: "Genética",
      sala: "Laboratório",
    },
  ];

  // LOGIN
  function entrar(e) {
    e.preventDefault();

    if (!login.email || !login.senha) {
      alert("Preencha todos os campos!");
      return;
    }

    setUsuario({
      nome: login.tipo === "professor" ? "Professora Ana" : "Aluno",
      tipo: login.tipo,
    });

    setPagina("inicio");
  }

  function sair() {
    setUsuario(null);
    setLogin({
      email: "",
      senha: "",
      tipo: "aluno",
    });
  }

  // ALTERAR NOTA
  function alterarNota(index) {
    const novaNota = prompt(
      `Digite a nova nota de ${notas[index].materia}:`
    );

    if (novaNota === null) return;

    const valor = Number(novaNota);

    if (isNaN(valor) || valor < 0 || valor > 10) {
      alert("Digite uma nota entre 0 e 10.");
      return;
    }

    const novasNotas = [...notas];
    novasNotas[index].nota = valor;
    setNotas(novasNotas);
  }

  // ALTERAR FALTA
  function alterarFalta(index) {
    const novaFalta = prompt(
      `Digite o número de faltas em ${faltas[index].materia}:`
    );

    if (novaFalta === null) return;

    const valor = Number(novaFalta);

    if (isNaN(valor) || valor < 0) {
      alert("Digite um número válido.");
      return;
    }

    const novasFaltas = [...faltas];
    novasFaltas[index].faltas = valor;
    setFaltas(novasFaltas);
  }

  // ---------------- LOGIN ----------------

  if (!usuario) {
    return (
      <div className="login-page">
        <div className="login-card">

          <div className="login-logo">
            📚
          </div>

          <h1>StudyHub</h1>
          <p>Portal Escolar</p>

          <div className="tipo-login">
            <button
              className={login.tipo === "aluno" ? "selected" : ""}
              onClick={() =>
                setLogin({ ...login, tipo: "aluno" })
              }
            >
              👨‍🎓 Aluno
            </button>

            <button
              className={login.tipo === "professor" ? "selected" : ""}
              onClick={() =>
                setLogin({ ...login, tipo: "professor" })
              }
            >
              👩‍🏫 Professor
            </button>
          </div>

          <form onSubmit={entrar}>
            <label>E-mail</label>

            <input
              type="email"
              placeholder="Digite seu e-mail"
              value={login.email}
              onChange={(e) =>
                setLogin({
                  ...login,
                  email: e.target.value,
                })
              }
            />

            <label>Senha</label>

            <input
              type="password"
              placeholder="Digite sua senha"
              value={login.senha}
              onChange={(e) =>
                setLogin({
                  ...login,
                  senha: e.target.value,
                })
              }
            />

            <button className="login-button">
              Entrar
            </button>
          </form>

          <small>
            Acesso seguro ao portal escolar
          </small>
        </div>
      </div>
    );
  }

  // ---------------- SISTEMA ----------------

  return (
    <div className="app">

      <aside className="sidebar">

        <div className="logo">
          📚 <span>StudyHub</span>
        </div>

        <nav>

          <button
            className={pagina === "inicio" ? "active" : ""}
            onClick={() => setPagina("inicio")}
          >
            🏠 Início
          </button>

          <button
            className={pagina === "notas" ? "active" : ""}
            onClick={() => setPagina("notas")}
          >
            📝 Notas
          </button>

          <button
            className={pagina === "faltas" ? "active" : ""}
            onClick={() => setPagina("faltas")}
          >
            🚫 Faltas
          </button>

          <button
            className={pagina === "aulas" ? "active" : ""}
            onClick={() => setPagina("aulas")}
          >
            📚 Aulas
          </button>

          {usuario.tipo === "professor" && (
            <>
              <div className="menu-title">
                PROFESSOR
              </div>

              <button
                className={
                  pagina === "gerenciarNotas"
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setPagina("gerenciarNotas")
                }
              >
                ✏️ Gerenciar notas
              </button>

              <button
                className={
                  pagina === "gerenciarFaltas"
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setPagina("gerenciarFaltas")
                }
              >
                📋 Gerenciar faltas
              </button>
            </>
          )}

        </nav>

        <div className="profile">

          <div className="avatar">
            {usuario.tipo === "professor" ? "P" : "A"}
          </div>

          <div>
            <strong>{usuario.nome}</strong>

            <small>
              {usuario.tipo === "professor"
                ? "Professor"
                : "2º Ano • Turma A"}
            </small>
          </div>

          <button
            className="logout"
            onClick={sair}
            title="Sair"
          >
            🚪
          </button>

        </div>

      </aside>

      <main className="main">

        <header className="topbar">

          <div>
            <span className="hello">
              Olá, {usuario.nome} 👋
            </span>

            <h1>
              {pagina === "inicio" && "Seu painel"}
              {pagina === "notas" && "Minhas notas"}
              {pagina === "faltas" && "Minhas faltas"}
              {pagina === "aulas" && "Aulas de hoje"}
              {pagina === "gerenciarNotas" &&
                "Gerenciar notas"}
              {pagina === "gerenciarFaltas" &&
                "Gerenciar faltas"}
            </h1>
          </div>

          <div className="date">
            📅 28 de agosto
          </div>

        </header>

        {/* INÍCIO */}

        {pagina === "inicio" && (
          <>
            <section className="stats">

              <div className="stat-card">
                <div className="icon purple">📊</div>
                <div>
                  <span>Média geral</span>
                  <strong>8,4</strong>
                </div>
              </div>

              <div className="stat-card">
                <div className="icon green">✓</div>
                <div>
                  <span>Frequência</span>
                  <strong>92%</strong>
                </div>
              </div>

              <div className="stat-card">
                <div className="icon blue">📚</div>
                <div>
                  <span>Aulas hoje</span>
                  <strong>5</strong>
                </div>
              </div>

              <div className="stat-card">
                <div className="icon orange">📝</div>
                <div>
                  <span>Atividades</span>
                  <strong>3</strong>
                </div>
              </div>

            </section>

            <section className="grid">

              <div className="panel">

                <div className="panel-header">
                  <h2>📚 Aulas de hoje</h2>

                  <button
                    onClick={() => setPagina("aulas")}
                  >
                    Ver todas
                  </button>
                </div>

                {aulas.map((aula, index) => (
                  <div className="lesson" key={index}>

                    <div className="lesson-time">
                      {aula.horario}
                    </div>

                    <div className="lesson-info">
                      <strong>{aula.materia}</strong>

                      <span>
                        {aula.assunto} • {aula.sala}
                      </span>
                    </div>

                    {index === 0 && (
                      <span className="now">
                        Agora
                      </span>
                    )}

                  </div>
                ))}

              </div>

              <div className="panel">

                <div className="panel-header">
                  <h2>📝 Notas recentes</h2>

                  <button
                    onClick={() => setPagina("notas")}
                  >
                    Ver todas
                  </button>
                </div>

                {notas.map((item, index) => (
                  <div className="grade" key={index}>

                    <span>
                      {item.materia}
                    </span>

                    <strong
                      className={
                        item.nota >= 7
                          ? "good"
                          : "warning"
                      }
                    >
                      {item.nota.toFixed(1)}
                    </strong>

                  </div>
                ))}

              </div>

            </section>
          </>
        )}

        {/* NOTAS */}

        {pagina === "notas" && (
          <section className="panel page-panel">

            <h2>📊 Boletim</h2>

            {notas.map((item, index) => (
              <div className="big-grade" key={index}>

                <div>
                  <strong>{item.materia}</strong>
                  <span>2º trimestre</span>
                </div>

                <strong className="grade-number">
                  {item.nota.toFixed(1)}
                </strong>

              </div>
            ))}

          </section>
        )}

        {/* FALTAS */}

        {pagina === "faltas" && (
          <section className="panel page-panel">

            <h2>🚫 Controle de faltas</h2>

            <div className="attendance">

              <strong>92%</strong>

              <span>
                Frequência geral
              </span>

              <div className="progress">
                <div style={{ width: "92%" }} />
              </div>

            </div>

            {faltas.map((item, index) => (
              <div className="big-grade" key={index}>

                <span>
                  {item.materia}
                </span>

                <strong>
                  {item.faltas}{" "}
                  {item.faltas === 1
                    ? "falta"
                    : "faltas"}
                </strong>

              </div>
            ))}

          </section>
        )}

        {/* AULAS */}

        {pagina === "aulas" && (
          <section className="panel page-panel">

            <h2>📚 Cronograma de hoje</h2>

            {aulas.map((aula, index) => (
              <div className="big-grade" key={index}>

                <div>
                  <strong>{aula.materia}</strong>

                  <span>
                    {aula.horario} • {aula.sala}
                  </span>
                </div>

                <span>
                  {aula.assunto}
                </span>

              </div>
            ))}

          </section>
        )}

        {/* PROFESSOR - NOTAS */}

        {pagina === "gerenciarNotas" &&
          usuario.tipo === "professor" && (
            <section className="panel page-panel">

              <h2>✏️ Gerenciar notas dos alunos</h2>

              <p className="description">
                Clique em uma nota para alterar.
              </p>

              {notas.map((item, index) => (
                <div
                  className="big-grade teacher-row"
                  key={index}
                >

                  <div>
                    <strong>{item.materia}</strong>

                    <span>
                      Aluno • 2º Ano A
                    </span>
                  </div>

                  <button
                    className="edit-button"
                    onClick={() =>
                      alterarNota(index)
                    }
                  >
                    ✏️ {item.nota.toFixed(1)}
                  </button>

                </div>
              ))}

            </section>
          )}

        {/* PROFESSOR - FALTAS */}

        {pagina === "gerenciarFaltas" &&
          usuario.tipo === "professor" && (
            <section className="panel page-panel">

              <h2>📋 Gerenciar faltas</h2>

              <p className="description">
                Clique nas faltas para alterar.
              </p>

              {faltas.map((item, index) => (
                <div
                  className="big-grade teacher-row"
                  key={index}
                >

                  <div>
                    <strong>{item.materia}</strong>

                    <span>
                      Aluno • 2º Ano A
                    </span>
                  </div>

                  <button
                    className="edit-button"
                    onClick={() =>
                      alterarFalta(index)
                    }
                  >
                    ✏️ {item.faltas} faltas
                  </button>

                </div>
              ))}

            </section>
          )}

      </main>
    </div>
  );
}

export default App;

