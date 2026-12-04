import Button from "@mui/material/Button";
import CancelIcon from "@mui/icons-material/Cancel";
import SaveIcon from "@mui/icons-material/Save";
import "./styles.scss";
import { NumericFormat } from "react-number-format";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import TextField from "@mui/material/TextField";

export function FormRegistro() {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [idCategorias, setIdCategorias] = useState("");
  const [preco, setPreco] = useState("");
  const [estoque, setEstoque] = useState("");
  const [status, setStatus] = useState("Ativo");
  const [mensagem, setMensagem] = useState("");
  const [precoCentavos, setPrecoCentavos] = useState("0");
  interface Categoria {
    idCategorias: number;
    Nome: string;
  }

  const [categorias, setCategorias] = useState<Categoria[]>([]);

  useEffect(() => {
    async function buscarCategorias() {
      try {
        const url =
          window.location.hostname === "localhost"
            ? "http://localhost:3001/produtos/categorias"
            : "/api/produtos/categorias";

        const resposta = await axios.get(url);

        setCategorias(resposta.data);
      } catch (erro) {
        console.error("Erro ao buscar categorias:", erro);
      }
    }

    buscarCategorias();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      const url =
        window.location.hostname === "localhost"
          ? "http://localhost:3001/produtos"
          : "/api/produtos";

      const dadosProduto = {
        nome,
        descricao,
        idCategorias: Number(idCategorias),
        preco: Number(preco),
        estoque: Number(estoque),
        status,
      };

      const resposta = await axios.post(url, dadosProduto);

      alert(resposta.data.mensagem);

      navigate("/produtos");
    } catch (erro) {
      console.error("Erro ao cadastrar produto:", erro);
      alert("Não foi possível cadastrar o produto.");
    }
  }

  function handlePreco(e: React.KeyboardEvent<HTMLInputElement>) {
    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();

      const novoValor = (precoCentavos + e.key).replace(/^0+/, "") || "0";

      setPrecoCentavos(novoValor);

      setPreco((Number(novoValor) / 100).toFixed(2));
    }

    if (e.key === "Backspace" || e.key === "Delete") {
      e.preventDefault();

      const novoValor = precoCentavos.slice(0, -1) || "0";

      setPrecoCentavos(novoValor);

      setPreco((Number(novoValor) / 100).toFixed(2));
    }
  }

  return (
    <form className="form-registro" onSubmit={handleSubmit}>
      <div className="form-group">
        <div className="form-nome">
          <label htmlFor="nome">Nome</label>
          <input
            type="text"
            id="nome"
            name="nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </div>

        <div className="form-descricao">
          <label htmlFor="descricao">Descrição</label>
          <textarea
            id="descricao"
            name="descricao"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          />
        </div>

        <div className="form-linha">
          <div className="form-categoria">
            <label htmlFor="categoria">Categoria</label>
            <select
              id="categoria"
              name="idCategorias"
              value={idCategorias}
              onChange={(e) => setIdCategorias(e.target.value)}
              required
            >
              <option value="">Selecione uma categoria</option>
              {categorias.map((categoria) => (
                <option
                  key={categoria.idCategorias}
                  value={categoria.idCategorias}
                >
                  {categoria.Nome}
                </option>
              ))}
            </select>
          </div>

          <div className="form-status">
            <label htmlFor="status">Status</label>

            <select
              id="status"
              name="status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              required
            >
              <option value="">Selecione um status</option>
              <option value="Ativo">Ativo</option>
              <option value="Inativo">Inativo</option>
            </select>
          </div>

          <div className="form-preco">
            <label htmlFor="preco">Preço</label>
            <input
              id="preco"
              name="preco"
              type="text"
              inputMode="numeric"
              value={new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(Number(precoCentavos) / 100)}
              onKeyDown={handlePreco}
              readOnly
              placeholder="R$ 0,00"
            />
          </div>

          <div className="form-estoque">
            <label htmlFor="estoque">Estoque</label>
            <input
              type="text"
              inputMode="numeric"
              id="estoque"
              name="estoque"
              value={estoque}
              onChange={(e) => {
                const valor = e.target.value.replace(/\D/g, "");
                setEstoque(valor);
              }}
              required
            />
          </div>
        </div>

        <div className="form-btns">
          <Button
            className="btn-cancelar"
            onClick={() => navigate(-1)}
            variant="contained"
            startIcon={<CancelIcon />}
          >
            Cancelar
          </Button>

          <Button
            className="btn-salvar"
            variant="contained"
            type="submit"
            startIcon={<SaveIcon />}
          >
            Registrar Produto
          </Button>
        </div>
      </div>
    </form>
  );
}
