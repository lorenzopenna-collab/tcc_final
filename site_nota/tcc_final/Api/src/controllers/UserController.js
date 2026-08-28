/* =========================
   NOTAS - MODELO SIGE
========================= */

function Notas({
  aluno,
  tipo,
  alunos,
  setAlunos,
}) {
  const [aberta, setAberta] = useState("Matemática");

  const materias = [
    "História",
    "Língua Portuguesa",
    "Matemática",
    "Ciências",
    "Geografia",
  ];

  const trimestres = [
    "1º Trimestre",
    "2º Trimestre",
    "3º Trimestre",
  ];

  function adicionarNota(materia, trimestre) {
    const valor = prompt(
      `Digite a nota de ${materia} - ${trimestre}`
    );

    if (valor === null) return;

    const numero = Number(valor);

    if (isNaN(numero) || numero < 0 || numero > 10) {
      alert("Digite uma nota entre 0 e 10.");
      return;
    }

    setAlunos(
      alunos.map((item) => {
        if (item.id !== aluno.id) return item;

        return {
          ...item,
          notas: [
            ...item.notas,
            {
              materia,
              trimestre,
              nota: numero,
            },
          ],
        };
      })
    );
  }

  function pegarNota(materia, trimestre) {
    const nota = aluno.notas
      .slice()
      .reverse()
      .find(
        (item) =>
          item.materia === materia &&
          item.trimestre === trimestre
      );

    return nota ? nota.nota : "-";
  }

  return (
    <div className="notas-page">

      <div className="page-title">
        <h1>Notas</h1>
        <p>
          {tipo === "professor"
            ? `Lançamento de notas — ${aluno.nome}`
            : "Consulte suas notas por disciplina."}
        </p>
      </div>

      <div className="notas-container">

        {materias.map((materia) => {

          const abertaAgora =
            aberta === materia;

          return (
            <div
              className="materia-box"
              key={materia}
            >

              <button
                className="materia-header"
                onClick={() =>
                  setAberta(
                    abertaAgora
                      ? ""
                      : materia
                  )
                }
              >
                <strong>{materia}</strong>

                <span>
                  {abertaAgora ? "⌃" : "⌄"}
                </span>
              </button>

              {abertaAgora && (
                <div className="materia-content">

                  <div className="nota-table-head">
                    <span>Período</span>
                    <span>Nota</span>
                    <span>Faltas</span>
                  </div>

                  {trimestres.map(
                    (trimestre) => {

                      const nota =
                        pegarNota(
                          materia,
                          trimestre
                        );

                      const faltas =
                        aluno.frequencia.filter(
                          (f) =>
                            f.materia ===
                              materia &&
                            f.status === "F"
                        ).length;

                      return (
                        <div
                          className="nota-table-row"
                          key={trimestre}
                        >

                          <span>
                            {trimestre}
                          </span>

                          <span>
                            {nota === "-"
                              ? "-"
                              : (
                                  <strong className="nota-pill">
                                    {nota.toFixed(1)}
                                  </strong>
                                )}
                          </span>

                          <span>
                            {faltas}
                          </span>

                          {tipo ===
                            "professor" && (
                            <button
                              className="editar-nota"
                              onClick={() =>
                                adicionarNota(
                                  materia,
                                  trimestre
                                )
                              }
                            >
                              +
                            </button>
                          )}

                        </div>
                      );
                    }
                  )}

                  <div className="frequencia-resumo">

                    <div>
                      <small>
                        Frequência
                      </small>

                      <strong>
                        {calcularFrequencia(
                          aluno
                        )}%
                      </strong>
                    </div>

                    <div className="circulo-frequencia">
                      {calcularFrequencia(
                        aluno
                      )}%
                    </div>

                  </div>

                </div>
              )}

            </div>
          );
        })}

      </div>
    </div>
  );
}


/* =========================
   CALCULAR FREQUÊNCIA
========================= */

function calcularFrequencia(aluno) {
  const total =
    aluno.frequencia.length;

  if (total === 0) return 100;

  const presentes =
    aluno.frequencia.filter(
      (f) => f.status === "P"
    ).length;

  return Math.round(
    (presentes / total) * 100
  );
}


/* =========================
   FALTAS - MODELO SIGE
========================= */

function Faltas({
  aluno,
  tipo,
  alunos,
  setAlunos,
}) {
  const [turma, setTurma] =
    useState("9º A");

  const [materia, setMateria] =
    useState("Matemática");

  const [dataInicial, setDataInicial] =
    useState("28/08/2026");

  const [dataFinal, setDataFinal] =
    useState("28/08/2026");

  const [dias, setDias] = useState([
    "28/08",
    "29/08",
    "30/08",
    "31/08",
    "01/09",
  ]);

  function listarFrequencia() {
    setDias([
      "28/08",
      "29/08",
      "30/08",
      "31/08",
      "01/09",
    ]);
  }

  function registrar(
    alunoId,
    data,
    status
  ) {
    setAlunos(
      alunos.map((item) => {

        if (item.id !== alunoId) {
          return item;
        }

        // Remove registro anterior
        const frequenciaSemDia =
          item.frequencia.filter(
            (f) =>
              !(
                f.data === data &&
                f.materia === materia
              )
          );

        return {
          ...item,

          frequencia: [
            ...frequenciaSemDia,

            {
              data,
              materia,
              status,
            },
          ],
        };
      })
    );
  }

  function statusAluno(
    alunoTabela,
    data
  ) {
    const registro =
      alunoTabela.frequencia.find(
        (f) =>
          f.data === data &&
          f.materia === materia
      );

    return registro
      ? registro.status
      : "";
  }

  return (
    <div className="faltas-page">

      <div className="page-title">
        <h1>
          Registro diário de frequências
        </h1>

        <p>
          Registre presença e falta dos
          alunos da turma.
        </p>
      </div>

      {/* FILTROS */}

      <section className="filtros-frequencia">

        <div>
          <label>Turma:</label>

          <select
            value={turma}
            onChange={(e) =>
              setTurma(e.target.value)
            }
          >
            <option>9º A</option>
            <option>9º B</option>
            <option>8º A</option>
            <option>8º B</option>
          </select>
        </div>

        <div>
          <label>Disciplina:</label>

          <select
            value={materia}
            onChange={(e) =>
              setMateria(e.target.value)
            }
          >
            <option>Matemática</option>
            <option>História</option>
            <option>Língua Portuguesa</option>
            <option>Ciências</option>
            <option>Geografia</option>
          </select>
        </div>

        <div>
          <label>Data inicial:</label>

          <input
            value={dataInicial}
            onChange={(e) =>
              setDataInicial(
                e.target.value
              )
            }
          />
        </div>

        <div>
          <label>Data final:</label>

          <input
            value={dataFinal}
            onChange={(e) =>
              setDataFinal(
                e.target.value
              )
            }
          />
        </div>

        <button
          className="listar-frequencia"
          onClick={listarFrequencia}
        >
          ☷ Listar frequência
        </button>

      </section>


      {/* LEGENDA */}

      <div className="legenda-faltas">

        <span>
          <b className="legenda-p">
            P
          </b>
          Presença
        </span>

        <span>
          <b className="legenda-f">
            F
          </b>
          Falta
        </span>

      </div>


      {/* TABELA */}

      <section className="frequencia-panel">

        <div className="tabela-wrapper">

          <table className="frequencia-table">

            <thead>

              <tr>

                <th className="ordem">
                  Ord.
                </th>

                <th>
                  ID
                </th>

                <th className="nome-coluna">
                  Nome
                </th>

                {dias.map((dia) => (
                  <th key={dia}>
                    {dia}
                  </th>
                ))}

                <th>
                  Faltas
                </th>

              </tr>

            </thead>

            <tbody>

              {alunos.map(
                (alunoTabela, index) => {

                  const quantidadeFaltas =
                    alunoTabela.frequencia.filter(
                      (f) =>
                        f.status === "F"
                    ).length;

                  return (
                    <tr
                      key={alunoTabela.id}
                    >

                      <td>
                        {index + 1}
                      </td>

                      <td>
                        {alunoTabela.id}
                      </td>

                      <td className="nome-aluno">
                        <strong>
                          {alunoTabela.nome}
                        </strong>

                        <small>
                          {alunoTabela.turma}
                        </small>
                      </td>

                      {dias.map(
                        (dia) => {

                          const status =
                            statusAluno(
                              alunoTabela,
                              dia
                            );

                          return (
                            <td
                              key={dia}
                              className="celula-presenca"
                            >

                              {tipo ===
                              "professor" ? (
                                <div className="botoes-pf">

                                  <button
                                    className={
                                      status ===
                                      "P"
                                        ? "pf p ativo"
                                        : "pf p"
                                    }
                                    onClick={() =>
                                      registrar(
                                        alunoTabela.id,
                                        dia,
                                        "P"
                                      )
                                    }
                                  >
                                    P
                                  </button>

                                  <button
                                    className={
                                      status ===
                                      "F"
                                        ? "pf f ativo"
                                        : "pf f"
                                    }
                                    onClick={() =>
                                      registrar(
                                        alunoTabela.id,
                                        dia,
                                        "F"
                                      )
                                    }
                                  >
                                    F
                                  </button>

                                </div>
                              ) : (
                                <span
                                  className={
                                    status ===
                                    "P"
                                      ? "status-p"
                                      : status ===
                                        "F"
                                      ? "status-f"
                                      : ""
                                  }
                                >
                                  {status || "-"}
                                </span>
                              )}

                            </td>
                          );
                        }
                      )}

                      <td>
                        <strong className="total-faltas">
                          {quantidadeFaltas}
                        </strong>
                      </td>

                    </tr>
                  );
                }
              )}

            </tbody>

          </table>

        </div>

      </section>

    </div>
  );
}