import { Sidebar } from "../../Components/Siderbar";
// import {
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Typography,
// } from "@mui/material";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useEffect, useState } from "react";
import axios from "axios";
import type { Usuario } from "../../Types/Usuario";
import "./styles.scss";

export function Usuarios() {
  const [sidebarAberta, setSidebarAberta] = useState(true);
  const [pesquisa, setPesquisa] = useState("");
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [usuarioSelecionado, setUsuarioSelecionado] = useState<Usuario | null>(
    null,
  );
  const [usuarioEditando, setUsuarioEditando] = useState<Usuario | null>(null);
  const [usuarioExcluindo, setUsuarioExcluindo] = useState<Usuario | null>(
    null,
  );

  // Paginação
  const [paginaAtual, setPaginaAtual] = useState(1);
  const usuariosPorPagina = 8;

  // Normaliza o texto para facilitar a pesquisa
  function normalizarTexto(texto: string) {
    return texto
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  // Filtra os usuarios
  const usuariosFiltrados = usuarios.filter((usuario) => {
    const termoPesquisa = normalizarTexto(pesquisa);

    return (
      normalizarTexto(usuario.Nome).includes(termoPesquisa) ||
      normalizarTexto(usuario.Sobrenome).includes(termoPesquisa) ||
      normalizarTexto(usuario.Email).includes(termoPesquisa)
    );
  });

  // Total de páginas
  const totalPaginas = Math.max(
    1,
    Math.ceil(usuariosFiltrados.length / usuariosPorPagina),
  );

  const indiceInicial = (paginaAtual - 1) * usuariosPorPagina;

  const usuariosPagina = usuariosFiltrados.slice(
    indiceInicial,
    indiceInicial + usuariosPorPagina,
  );

  // Volta para a primeira página quando a pesquisa mudar
  useEffect(() => {
    setPaginaAtual(1);
  }, [pesquisa]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSidebarAberta(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  async function buscarUsuarios() {
    try {
      const url =
        window.location.hostname === "localhost"
          ? "http://localhost:3001/usuarios"
          : "/api/usuarios";

      const resposta = await axios.get(url);

      setUsuarios(resposta.data);
    } catch (erro) {
      console.error("Erro ao buscar usuários:", erro);
      alert("Não foi possível carregar os usuários.");
    }
  }

  useEffect(() => {
    buscarUsuarios();
  }, []);

  return (
    <div className="container-usuarios-page">
      <Sidebar aberta={sidebarAberta} setAberta={setSidebarAberta} />

      <div
        className={`container-usuarios ${
          sidebarAberta ? "menu-aberto" : "menu-fechado"
        }`}
      >
        <div className="usuarios-header">
          <h2>Usuarios</h2>

          <Button
            className="add-usuario"
            variant="contained"
            href="./Registrar-usuario"
          >
            + Novo Usuario
          </Button>
        </div>

        <div className="usuario-pesquisa">
          <input
            type="text"
            placeholder="Pesquisar usuario ou cargo..."
            value={pesquisa}
            onChange={(e) => setPesquisa(e.target.value)}
          />
        </div>

        <div className="usuarios-tabela">
          <table>
            <thead>
              <tr>
                <th className="coluna-id">Id</th>
                <th className="coluna-nome">Nome</th>
                <th className="coluna-email">Email</th>
                <th className="coluna-cargo">Cargo</th>
                <th className="coluna-acoes">Ações</th>
              </tr>
            </thead>

            <tbody>
              {usuariosPagina.length > 0 ? (
                usuariosPagina.map((usuario) => (
                  // <tr key={usuario.idUsuarios}>

                  <tr>
                    <td className="coluna-id">
                      <span>{usuario.idUsuarios}</span>
                    </td>

                    <td className="coluna-nome">
                      <span>{usuario.Nome} {usuario.Sobrenome}</span>
                    </td>

                    <td className="coluna-email">
                      <span>{usuario.Email}</span>
                    </td>

                    <td className="coluna-cargo">
                      <span>{usuario.Cargo}</span>
                    </td>

                    <td className="coluna-acoes">
                      <div className="acoes-container">
                        <Tooltip title="Visualizar produto" arrow>
                          <Button
                            className="acao-visualizar"
                            variant="contained"
                            aria-label="Visualizar produto"
                            onClick={() => setUsuarioSelecionado(usuario)}
                          >
                            <VisibilityIcon />
                          </Button>
                        </Tooltip>

                        <Tooltip title="Editar produto" arrow>
                          <Button
                            className="acao-editar"
                            variant="contained"
                            aria-label="Editar produto"
                            onClick={() => setUsuarioSelecionado(usuario)}
                          >
                            <EditIcon />
                          </Button>
                        </Tooltip>

                        <Tooltip title="Excluir produto" arrow>
                          <Button
                            className="acao-excluir"
                            variant="contained"
                            aria-label="Excluir produto"
                            onClick={() => setUsuarioSelecionado(usuario)}
                          >
                            <DeleteIcon />
                          </Button>
                        </Tooltip>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                // usuariosPagina.map((usuario) => (
                //   <tr key={usuario.idUsuarios}>
                //     <td className="coluna-nome">
                //       <span>{usuario.Nome}</span>
                //     </td>

                //     <td className="coluna-sobrenome">
                //       <span>{usuario.Sobrenome}</span>
                //     </td>

                //     <td className="coluna-email">
                //       <span>{usuario.Email || "E-mail não informado."}</span>
                //     </td>

                //     {/* <td className="coluna-descricao">
                //       <span>
                //         {usuario.Descricao || "usuario sem descrição."}
                //       </span>
                //     </td>

                //     <td className="coluna-categoria">{usuario.Categoria}</td>

                //     <td className="coluna-preco">
                //       {Number(usuario.Preco).toLocaleString("pt-BR", {
                //         style: "currency",
                //         currency: "BRL",
                //       })}
                //     </td>

                //     <td className="coluna-estoque">{usuario.Estoque}</td>

                //     <td className="coluna-status">
                //       <span
                //         className={`status-usuario ${
                //           usuario.Status === "Ativo" ? "ativo" : "inativo"
                //         }`}
                //       >
                //         {usuario.Status}
                //       </span>
                //     </td> */}

                //     <td className="coluna-acoes">
                //       <div className="acoes-container">
                //         <Tooltip title="Visualizar usuario" arrow>
                //           <Button
                //             className="acao-visualizar"
                //             variant="contained"
                //             aria-label="Visualizar usuario"
                //             onClick={() => setUsuarioSelecionado(usuario)}
                //           >
                //             <VisibilityIcon />
                //           </Button>
                //         </Tooltip>

                //         <Tooltip title="Editar usuario" arrow>
                //           <Button
                //             className="acao-editar"
                //             variant="contained"
                //             aria-label="Editar usuario"
                //             onClick={() => setUsuarioEditando(usuario)}
                //           >
                //             <EditIcon />
                //           </Button>
                //         </Tooltip>

                //         <Tooltip title="Excluir usuario" arrow>
                //           <Button
                //             className="acao-excluir"
                //             variant="contained"
                //             aria-label="Excluir usuario"
                //             onClick={() => setUsuarioExcluindo(usuario)}
                //           >
                //             <DeleteIcon />
                //           </Button>
                //         </Tooltip>
                //       </div>
                //     </td>
                //   </tr>
                // ))
                <tr>
                  <td colSpan={5} className="nenhum-usuario">
                    {pesquisa.trim()
                      ? "Nenhum usuario encontrado."
                      : "Nenhum usuario cadastrado."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="usuarios-paginacao">
            <span>
              {usuariosFiltrados.length === 0
                ? "Nenhum usuario encontrado"
                : `Exibindo ${indiceInicial + 1}–${Math.min(
                    indiceInicial + usuariosPorPagina,
                    usuariosFiltrados.length,
                  )} de ${usuariosFiltrados.length} usuarios`}
            </span>

            <div className="paginacao-controles">
              <Button
                variant="outlined"
                disabled={paginaAtual === 1}
                onClick={() => setPaginaAtual((pagina) => pagina - 1)}
              >
                Anterior
              </Button>

              <span>
                Página {paginaAtual} de {totalPaginas}
              </span>

              <Button
                variant="outlined"
                disabled={paginaAtual === totalPaginas}
                onClick={() => setPaginaAtual((pagina) => pagina + 1)}
              >
                Próxima
              </Button>
            </div>
          </div>
        </div>

        {/* <DialogVisualizarusuario
          usuario={usuarioSelecionado}
          onClose={() => setusuarioSelecionado(null)}
        />

        <DialogEditarusuario
          usuario={usuarioEditando}
          onClose={() => setusuarioEditando(null)}
          onSave={handleSalvarEdicao}
        />

        <Dialog
          open={usuarioExcluindo !== null}
          onClose={() => setusuarioExcluindo(null)}
          fullWidth
          maxWidth="xs"
        >
          <DialogTitle>Excluir usuario</DialogTitle>

          <DialogContent>
            <Typography>
              Tem certeza de que deseja excluir o usuario{" "}
              <strong>{usuarioExcluindo?.Nome}</strong>?
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Essa ação não poderá ser desfeita.
            </Typography>
          </DialogContent>

          <DialogActions>
            <Button onClick={() => setusuarioExcluindo(null)} color="inherit">
              Cancelar
            </Button>

            <Button
              onClick={handleExcluirusuario}
              color="error"
              variant="contained"
            >
              Excluir
            </Button>
          </DialogActions>
        </Dialog> */}
      </div>
    </div>
  );
}
