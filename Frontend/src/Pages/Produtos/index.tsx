import { Sidebar } from "../../Components/Siderbar";
import Button from "@mui/material/Button";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useEffect, useState } from "react";
import "./styles.scss";

export function Produtos() {
  const [sidebarAberta, setSidebarAberta] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSidebarAberta(false);
    }, 2000);

    return () => clearTimeout(timer);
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
                <th>Nome</th>
                <th className="coluna-descricao">Descrição</th>
                <th>Categoria</th>
                <th>Preço</th>
                <th>Estoque</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Mouse Gamer</td>

                <td className="coluna-descricao">
                  Mouse gamer ergonômicoMouse gamer ergonômicoMouse gamer
                  ergonômicoMouse gamer ergonômicoMouse gamer ergonômicoMouse
                  gamer ergonômicoMouse gamer ergonômicoMouse gamer
                  ergonômicoMouse gamer ergonômicoMouse gamer ergonômicoMouse
                  gamer ergonômicoMouse gamer ergonômicoMouse gamer
                  ergonômicoMouse gamer ergonômicoMouse gamer ergonômicoMouse
                  gamer ergonômicoMouse gamer ergonômicoMouse gamer
                  ergonômicoMouse gamer ergonômicoMouse gamer ergonômicoMouse
                  gamer ergonômicoMouse gamer ergonômicoMouse gamer
                  ergonômicoMouse gamer ergonômicoMouse gamer ergonômicoMouse
                  gamer ergonômicoMouse gamer ergonômicoMouse gamer ergonômico
                </td>

                <td>Periféricos</td>

                <td>R$ 89,90</td>

                <td>25</td>

                <td>Ativo</td>

                <td>
                  <div className="acoes-container">
                    <Button
                      className="acao-visualizar"
                      variant="contained"
                      startIcon={<VisibilityIcon />}
                    >
                      {!sidebarAberta && <span>Visualizar</span>}
                    </Button>

                    <Button
                      className="acao-editar"
                      variant="contained"
                      startIcon={<EditIcon />}
                    >
                      {!sidebarAberta && <span>Editar</span>}
                    </Button>

                    <Button
                      className="acao-excluir"
                      variant="contained"
                      startIcon={<DeleteIcon />}
                    >
                      {!sidebarAberta && <span>Excluir</span>}
                    </Button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
