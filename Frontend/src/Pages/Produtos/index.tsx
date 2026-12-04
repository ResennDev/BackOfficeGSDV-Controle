import { Sidebar } from "../../Components/Siderbar";
import Button from "@mui/material/Button";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Tooltip from "@mui/material/Tooltip";
import { useEffect, useState } from "react";
import axios from "axios";
import "./styles.scss";

interface Produto {
  idProdutos: number;
  Nome: string;
  Descricao: string;
  Categoria: string;
  Preco: number;
  Estoque: number;
  Status: "Ativo" | "Inativo";
  DataCadastro: string;
  DataAtualizacao: string;
}

export function Produtos() {
  const [sidebarAberta, setSidebarAberta] = useState(true);
  const [produtos, setProdutos] = useState<Produto[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSidebarAberta(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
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
      }
    }

    buscarProdutos();
  }, []);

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
          <input type="text" placeholder="Pesquisar produto..." />
        </div>

        <div className="produtos-tabela">
          <table>
            <thead>
              <tr>
                <th className="coluna-nome">Nome</th>
                <th className="coluna-descricao">Descrição</th>
                <th>Categoria</th>
                <th>Preço</th>
                <th>Estoque</th>
                <th>Status</th>
                <th>Data de Cadastro</th>
                <th>Última Atualização</th>
                <th className="coluna-acoes">Ações</th>
              </tr>
            </thead>

            <tbody>
              {produtos.map((produto) => (
                <tr key={produto.idProdutos}>
                  <td className="coluna-nome">
                    <span>{produto.Nome}</span>
                  </td>

                  <td className="coluna-descricao">
                    <span>{produto.Descricao}</span>
                  </td>

                  <td>{produto.Categoria}</td>

                  <td>
                    {Number(produto.Preco).toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </td>

                  <td>{produto.Estoque}</td>

                  <td>{produto.Status}</td>

                  <td>
                    {new Date(produto.DataCadastro).toLocaleString("pt-BR")}
                  </td>

                  <td>
                    {new Date(produto.DataAtualizacao).toLocaleString("pt-BR")}
                  </td>

                  <td className="coluna-acoes">
                    <div className="acoes-container">
                      <Tooltip title="Visualizar produto" arrow>
                        <Button
                          className="acao-visualizar"
                          variant="contained"
                          aria-label="Visualizar produto"
                        >
                          <VisibilityIcon />
                        </Button>
                      </Tooltip>

                      <Tooltip title="Editar produto" arrow>
                        <Button
                          className="acao-editar"
                          variant="contained"
                          aria-label="Editar produto"
                        >
                          <EditIcon />
                        </Button>
                      </Tooltip>

                      <Tooltip title="Excluir produto" arrow>
                        <Button
                          className="acao-excluir"
                          variant="contained"
                          aria-label="Excluir produto"
                        >
                          <DeleteIcon />
                        </Button>
                      </Tooltip>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
