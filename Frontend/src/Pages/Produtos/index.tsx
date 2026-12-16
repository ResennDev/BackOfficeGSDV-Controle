import { Sidebar } from "../../Components/Siderbar";
import { DialogVisualizarProduto } from "../../Components/DialogVisualizarProduto";
import { DialogEditarProduto } from "../../Components/DialogEditarProduto";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
} from "@mui/material";

import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";

import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { useEffect, useState } from "react";
import axios from "axios";

import type { Produto } from "../../Types/Produto";

import "./styles.scss";

// Campos que podem ser utilizados para ordenação
type CampoOrdenacao = "Nome" | "Categoria" | "Preco" | "Estoque" | "Status";

export function Produtos() {
  const [sidebarAberta, setSidebarAberta] = useState(true);
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [produtoSelecionado, setProdutoSelecionado] = useState<Produto | null>(
    null,
  );
  const [produtoEditando, setProdutoEditando] = useState<Produto | null>(null);
  const [produtoExcluindo, setProdutoExcluindo] = useState<Produto | null>(
    null,
  );
  const [pesquisa, setPesquisa] = useState("");

  // Paginação
  const [paginaAtual, setPaginaAtual] = useState(1);
  const produtosPorPagina = 8;

  // Ordenação dos produtos
  const [ordenacao, setOrdenacao] = useState<{
    campo: CampoOrdenacao | null;
    direcao: "asc" | "desc";
  }>({
    campo: null,
    direcao: "asc",
  });

  // Normaliza o texto para facilitar a pesquisa
  function normalizarTexto(texto: string) {
    return texto
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  // Filtra os produtos
  const produtosFiltrados = produtos.filter((produto) => {
    const termoPesquisa = normalizarTexto(pesquisa);

    return (
      normalizarTexto(produto.Nome).includes(termoPesquisa) ||
      normalizarTexto(produto.Categoria).includes(termoPesquisa) ||
      normalizarTexto(produto.Descricao || "").includes(termoPesquisa)
    );
  });

  // Ordena os produtos conforme a coluna selecionada
  const produtosOrdenados = [...produtosFiltrados];

  const campoOrdenacao = ordenacao.campo;

  if (campoOrdenacao !== null) {
    produtosOrdenados.sort((a, b) => {
      const direcao = ordenacao.direcao;

      let comparacao = 0;

      if (campoOrdenacao === "Preco" || campoOrdenacao === "Estoque") {
        comparacao = Number(a[campoOrdenacao]) - Number(b[campoOrdenacao]);
      } else {
        comparacao = String(a[campoOrdenacao]).localeCompare(
          String(b[campoOrdenacao]),
          "pt-BR",
          {
            sensitivity: "base",
          },
        );
      }

      return direcao === "asc" ? comparacao : -comparacao;
    });
  }

  // Define a coluna e a direção da ordenação
  function ordenarPor(campo: CampoOrdenacao) {
    setOrdenacao((atual) => {
      // Se clicar em outra coluna, começa pela ordem crescente
      if (atual.campo !== campo) {
        return { campo, direcao: "asc" };
      }

      // Se estiver crescente, muda para decrescente
      if (atual.direcao === "asc") {
        return { campo, direcao: "desc" };
      }

      // Se estiver decrescente, remove a ordenação
      return { campo: null, direcao: "asc" };
    });

    setPaginaAtual(1);
  }

  // Exibe o indicador de ordenação
  function indicadorOrdenacao(campo: CampoOrdenacao) {
    if (ordenacao.campo !== campo) return "↕";

    return ordenacao.direcao === "asc" ? "↑" : "↓";
  }

  // Total de páginas
  const totalPaginas = Math.max(
    1,
    Math.ceil(produtosOrdenados.length / produtosPorPagina),
  );

  // Índice inicial da página
  const indiceInicial = (paginaAtual - 1) * produtosPorPagina;

  // Produtos exibidos na página atual
  const produtosPagina = produtosOrdenados.slice(
    indiceInicial,
    indiceInicial + produtosPorPagina,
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

  async function buscarProdutos() {
    try {
      const url =
        window.location.hostname === "localhost"
          ? "http://localhost:3001/produtos"
          : "/api/produtos";

      const resposta = await axios.get(url);

      setProdutos(resposta.data);
    } catch (erro) {
      console.error("Erro ao buscar produtos:", erro);
      alert("Não foi possível carregar os produtos.");
    }
  }

  useEffect(() => {
    buscarProdutos();
  }, []);

  // Ajusta a página caso a quantidade de produtos diminua
  useEffect(() => {
    if (paginaAtual > totalPaginas) {
      setPaginaAtual(totalPaginas);
    }
  }, [paginaAtual, totalPaginas]);

  async function handleSalvarEdicao(produtoAtualizado: Produto) {
    try {
      const url =
        window.location.hostname === "localhost"
          ? `http://localhost:3001/produtos/${produtoAtualizado.idProdutos}`
          : `/api/produtos/${produtoAtualizado.idProdutos}`;

      const dadosAtualizados = {
        nome: produtoAtualizado.Nome,
        descricao: produtoAtualizado.Descricao,
        idCategorias: produtoAtualizado.idCategorias,
        preco: Number(produtoAtualizado.Preco),
        estoque: Number(produtoAtualizado.Estoque),
        status: produtoAtualizado.Status,
      };

      await axios.put(url, dadosAtualizados);

      alert("Produto atualizado com sucesso!");

      await buscarProdutos();

      setProdutoEditando(null);
    } catch (erro) {
      console.error("Erro ao atualizar produto:", erro);
      alert("Não foi possível atualizar o produto.");
    }
  }

  async function handleExcluirProduto() {
    if (!produtoExcluindo) return;

    try {
      const url =
        window.location.hostname === "localhost"
          ? `http://localhost:3001/produtos/${produtoExcluindo.idProdutos}`
          : `/api/produtos/${produtoExcluindo.idProdutos}`;

      await axios.delete(url);

      alert("Produto excluído com sucesso!");

      await buscarProdutos();

      setProdutoExcluindo(null);
    } catch (erro) {
      console.error("Erro ao excluir produto:", erro);
      alert("Não foi possível excluir o produto.");
    }
  }

  return (
    <div className="container-produtos-page">
      <Sidebar aberta={sidebarAberta} setAberta={setSidebarAberta} />

      <div
        className={`container-produtos ${
          sidebarAberta ? "menu-aberto" : "menu-fechado"
        }`}
      >
        <div className="produtos-header">
          <h2>Produtos</h2>

          <Button
            className="add-produto"
            variant="contained"
            href="./Registrar-produto"
          >
            + Novo Produto
          </Button>
        </div>

        <div className="produtos-pesquisa">
          <input
            type="text"
            placeholder="Pesquisar por nome, categoria ou descrição..."
            value={pesquisa}
            onChange={(e) => setPesquisa(e.target.value)}
          />
        </div>

        <div className="produtos-tabela">
          <table>
            <thead>
              <tr>
                <th className="coluna-nome">
                  <button
                    className="ordenacao-coluna"
                    onClick={() => ordenarPor("Nome")}
                  >
                    Nome
                    <span className="indicador-ordenacao">
                      {indicadorOrdenacao("Nome")}
                    </span>
                  </button>
                </th>

                <th className="coluna-descricao">Descrição</th>

                <th className="coluna-categoria">
                  <button
                    className="ordenacao-coluna"
                    onClick={() => ordenarPor("Categoria")}
                  >
                    Categoria
                    <span className="indicador-ordenacao">
                      {indicadorOrdenacao("Categoria")}
                    </span>
                  </button>
                </th>

                <th className="coluna-preco">
                  <button
                    className="ordenacao-coluna"
                    onClick={() => ordenarPor("Preco")}
                  >
                    Preço
                    <span className="indicador-ordenacao">
                      {indicadorOrdenacao("Preco")}
                    </span>
                  </button>
                </th>

                <th className="coluna-estoque">
                  <button
                    className="ordenacao-coluna"
                    onClick={() => ordenarPor("Estoque")}
                  >
                    Estoque
                    <span className="indicador-ordenacao">
                      {indicadorOrdenacao("Estoque")}
                    </span>
                  </button>
                </th>

                <th className="coluna-status">
                  <button
                    className="ordenacao-coluna"
                    onClick={() => ordenarPor("Status")}
                  >
                    Status
                    <span className="indicador-ordenacao">
                      {indicadorOrdenacao("Status")}
                    </span>
                  </button>
                </th>

                <th className="coluna-acoes">Ações</th>
              </tr>
            </thead>

            <tbody>
              {produtosPagina.length > 0 ? (
                produtosPagina.map((produto) => (
                  <tr key={produto.idProdutos}>
                    <td className="coluna-nome">
                      <span>{produto.Nome}</span>
                    </td>

                    <td className="coluna-descricao">
                      <span>
                        {produto.Descricao || "Produto sem descrição."}
                      </span>
                    </td>

                    <td className="coluna-categoria">{produto.Categoria}</td>

                    <td className="coluna-preco">
                      {Number(produto.Preco).toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </td>

                    <td className="coluna-estoque">{produto.Estoque}</td>

                    <td className="coluna-status">
                      <span
                        className={`status-produto ${
                          produto.Status === "Ativo" ? "ativo" : "inativo"
                        }`}
                      >
                        {produto.Status}
                      </span>
                    </td>

                    <td className="coluna-acoes">
                      <div className="acoes-container">
                        <Tooltip title="Visualizar produto" arrow>
                          <Button
                            className="acao-visualizar"
                            variant="contained"
                            aria-label="Visualizar produto"
                            onClick={() => setProdutoSelecionado(produto)}
                          >
                            <VisibilityIcon />
                          </Button>
                        </Tooltip>

                        <Tooltip title="Editar produto" arrow>
                          <Button
                            className="acao-editar"
                            variant="contained"
                            aria-label="Editar produto"
                            onClick={() => setProdutoEditando(produto)}
                          >
                            <EditIcon />
                          </Button>
                        </Tooltip>

                        <Tooltip title="Excluir produto" arrow>
                          <Button
                            className="acao-excluir"
                            variant="contained"
                            aria-label="Excluir produto"
                            onClick={() => setProdutoExcluindo(produto)}
                          >
                            <DeleteIcon />
                          </Button>
                        </Tooltip>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="nenhum-produto">
                    {pesquisa.trim()
                      ? "Nenhum produto encontrado."
                      : "Nenhum produto cadastrado."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="produtos-paginacao">
            <span>
              {produtosOrdenados.length === 0
                ? "Nenhum produto encontrado"
                : `Exibindo ${indiceInicial + 1}–${Math.min(
                    indiceInicial + produtosPorPagina,
                    produtosOrdenados.length,
                  )} de ${produtosOrdenados.length} produtos`}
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

        <DialogVisualizarProduto
          produto={produtoSelecionado}
          onClose={() => setProdutoSelecionado(null)}
        />

        <DialogEditarProduto
          produto={produtoEditando}
          onClose={() => setProdutoEditando(null)}
          onSave={handleSalvarEdicao}
        />

        <Dialog
          open={produtoExcluindo !== null}
          onClose={() => setProdutoExcluindo(null)}
          fullWidth
          maxWidth="xs"
        >
          <DialogTitle>Excluir produto</DialogTitle>

          <DialogContent>
            <Typography>
              Tem certeza de que deseja excluir o produto{" "}
              <strong>{produtoExcluindo?.Nome}</strong>?
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Essa ação não poderá ser desfeita.
            </Typography>
          </DialogContent>

          <DialogActions>
            <Button onClick={() => setProdutoExcluindo(null)} color="inherit">
              Cancelar
            </Button>

            <Button
              onClick={handleExcluirProduto}
              color="error"
              variant="contained"
            >
              Excluir
            </Button>
          </DialogActions>
        </Dialog>
      </div>
    </div>
  );
}
