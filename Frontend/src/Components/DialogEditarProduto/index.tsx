import { useEffect, useState } from "react";
import axios from "axios";
import type { Produto } from "../../Types/Produto";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Box,
  Typography,
  Chip,
} from "@mui/material";
import "./styles.scss";

interface Categoria {
  idCategorias: number;
  Nome: string;
}

interface DialogEditarProdutoProps {
  produto: Produto | null;
  onClose: () => void;
  onSave: (produtoAtualizado: Produto) => void;
}

export function DialogEditarProduto({
  produto,
  onClose,
  onSave,
}: DialogEditarProdutoProps) {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [idCategorias, setIdCategorias] = useState<number>(0);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [estoque, setEstoque] = useState("");
  const [status, setStatus] = useState<"Ativo" | "Inativo">("Ativo");
  const [precoCentavos, setPrecoCentavos] = useState<number>(0);

  // Estilo padrão dos campos
  // const campoSx = {
  //   "& .MuiOutlinedInput-root": {
  //     borderRadius: 2,
  //     backgroundColor: "#fff",
  //     "&:hover fieldset": {
  //       borderColor: "#2e7d32",
  //     },
  //     "&.Mui-focused fieldset": {
  //       borderColor: "#2e7d32",
  //       borderWidth: 2,
  //     },
  //   },
  //   "& .MuiInputLabel-root.Mui-focused": {
  //     color: "#2e7d32",
  //   },
  // };

  // Busca as categorias disponíveis no banco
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
        alert("Não foi possível carregar as categorias.");
      }
    }

    buscarCategorias();
  }, []);

  // Preenche o formulário com os dados do produto selecionado
  useEffect(() => {
    if (produto) {
      setNome(produto.Nome);
      setDescricao(produto.Descricao);
      setIdCategorias(produto.idCategorias);
      setPrecoCentavos(Math.round(Number(produto.Preco) * 100));
      setEstoque(String(produto.Estoque));
      setStatus(produto.Status);
    }
  }, [produto]);

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!produto) return;

    const precoConvertido = precoCentavos / 100;
    const estoqueConvertido = Number(estoque);

    if (
      !nome.trim() ||
      !idCategorias ||
      !Number.isFinite(precoConvertido) ||
      precoConvertido < 0 ||
      !Number.isInteger(estoqueConvertido) ||
      estoqueConvertido < 0
    ) {
      alert("Verifique os dados informados.");
      return;
    }

    const produtoAtualizado: Produto = {
      ...produto,
      Nome: nome.trim(),
      Descricao: descricao.trim(),
      idCategorias: idCategorias,
      Categoria:
        categorias.find((categoria) => categoria.idCategorias === idCategorias)
          ?.Nome ?? produto.Categoria,
      Preco: precoConvertido,
      Estoque: estoqueConvertido,
      Status: status,
    };

    onSave(produtoAtualizado);
  }

  return (
    <Dialog
      className="editar-produto-form"
      open={produto !== null}
      onClose={onClose}
      fullWidth
      maxWidth="md"
    >
      <DialogTitle className="editar-produto-header">
        Editar Produto
      </DialogTitle>

      <Box
        className="editar-produto-formulario"
        component="form"
        onSubmit={handleSubmit}
      >
        <DialogContent className="editar-produto-conteudo">
          <Box className="editar-produto-layout">
            {/* Identificação do produto */}
            <Box className="editar-produto-identificacao">
              <Box>
                <Box className="editar-produto-nome">
                  <Box className="editar-produto-status-indicator" />

                  <Typography
                    className="editar-produto-nome-texto"
                    variant="h5"
                  >
                    {produto?.Nome}
                  </Typography>
                </Box>

                <Typography className="editar-produto-codigo">
                  Código do produto: #{produto?.idProdutos}
                </Typography>
              </Box>

              <Chip
                className="tag-produto"
                label={produto?.Status}
                color={produto?.Status === "Ativo" ? "success" : "error"}
              />
            </Box>

            {/* Informações do produto */}
            <Box className="editar-produto-informacoes">
              <Typography className="editar-titulo-produto" variant="subtitle1">
                Informações do produto
              </Typography>

              <Box className="editar-produto-campos">
                <TextField
                  className="campo-produto"
                  label="Nome do produto"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  required
                  fullWidth
                />

                <TextField
                  className="campo-produto"
                  select
                  label="Categoria"
                  value={idCategorias}
                  onChange={(e) => setIdCategorias(Number(e.target.value))}
                  required
                  fullWidth
                >
                  {categorias.map((categoria) => (
                    <MenuItem
                      key={categoria.idCategorias}
                      value={categoria.idCategorias}
                    >
                      {categoria.Nome}
                    </MenuItem>
                  ))}
                </TextField>

                <TextField
                  className="campo-produto campo-produto-descricao"
                  label="Descrição"
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  multiline
                  rows={3}
                  fullWidth
                />
              </Box>
            </Box>

            <Box sx={{ borderBottom: "1px solid #e0e0e0" }} />

            {/* Informações comerciais */}
            <Box className="editar-produto-comercial">
              <Typography
                className="editar-titulo-comercial"
                variant="subtitle1"
              >
                Informações comerciais
              </Typography>

              <Box className="editar-produto-campos-comerciais">
                <TextField
                  id="preco"
                  className="campo-produto"
                  label="Preço (R$)"
                  name="preco"
                  type="text"
                  inputMode="numeric"
                  value={new Intl.NumberFormat("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  }).format(precoCentavos / 100)}
                  onChange={(e) => {
                    const somenteNumeros = e.target.value.replace(/\D/g, "");
                    setPrecoCentavos(Number(somenteNumeros || 0));
                  }}
                  required
                  fullWidth
                />

                <TextField
                  className="campo-produto"
                  label="Quantidade em estoque"
                  type="number"
                  value={estoque}
                  onChange={(e) => setEstoque(e.target.value)}
                  slotProps={{
                    htmlInput: {
                      min: 0,
                      step: 1,
                    },
                  }}
                  required
                  fullWidth
                />

                <TextField
                  className="campo-produto"
                  select
                  label="Status do produto"
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value as "Ativo" | "Inativo")
                  }
                  fullWidth
                >
                  <MenuItem value="Ativo">Ativo</MenuItem>
                  <MenuItem value="Inativo">Inativo</MenuItem>
                </TextField>

                <Box className="editar-produto-campos-comerciais-info">
                  <Typography
                    className="editar-produto-balao"
                    color="success.dark"
                  >
                    ⓘ
                  </Typography>

                  <Typography className="editar-produto-balao" variant="body2">
                    Os campos marcados com * são obrigatórios.
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </DialogContent>

        {/* Rodapé */}
        <DialogActions className="buttons-rodape">
          <Button
            className="button-cancelar button-acoes-rodape"
            onClick={onClose}
            variant="outlined"
            color="inherit"
          >
            Cancelar
          </Button>

          <Button
            className="button-acoes-rodape"
            type="submit"
            variant="contained"
            color="success"
          >
            Salvar alterações
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
