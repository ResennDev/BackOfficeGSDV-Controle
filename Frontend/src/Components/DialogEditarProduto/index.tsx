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
  const [preco, setPreco] = useState("");
  const [estoque, setEstoque] = useState("");
  const [status, setStatus] = useState<"Ativo" | "Inativo">("Ativo");

  // Estilo padrão dos campos
  const campoSx = {
    "& .MuiOutlinedInput-root": {
      borderRadius: 2,
      backgroundColor: "#fff",
      "&:hover fieldset": {
        borderColor: "#2e7d32",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#2e7d32",
        borderWidth: 2,
      },
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: "#2e7d32",
    },
  };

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
      setPreco(String(produto.Preco).replace(".", ","));
      setEstoque(String(produto.Estoque));
      setStatus(produto.Status);
    }
  }, [produto]);

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!produto) return;

    const precoConvertido = Number(preco.replace(",", "."));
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
      open={produto !== null}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: 4,
          padding: 1,
          maxHeight: "90vh",
          overflow: "hidden",
        },
      }}
    >
      <DialogTitle
        sx={{
          fontSize: "1.6rem",
          fontWeight: 700,
          px: 3,
          py: 2,
          borderBottom: "1px solid #e0e0e0",
        }}
      >
        Editar Produto
      </DialogTitle>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
        }}
      >
        <DialogContent
          sx={{
            px: 3,
            py: 2.5,
            overflowY: "auto",
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
            {/* Identificação do produto */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 2,
                pb: 2,
                borderBottom: "1px solid #e0e0e0",
              }}
            >
              <Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    flexWrap: "wrap",
                  }}
                >
                  <Box
                    sx={{
                      width: 5,
                      height: 32,
                      borderRadius: 2,
                      bgcolor: "success.main",
                    }}
                  />

                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    {produto?.Nome}
                  </Typography>
                </Box>

                <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                  Código do produto: #{produto?.idProdutos}
                </Typography>
              </Box>

              <Chip
                label={produto?.Status}
                color={produto?.Status === "Ativo" ? "success" : "error"}
                sx={{ fontWeight: 700 }}
              />
            </Box>

            {/* Informações do produto */}
            <Box>
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 700,
                  borderLeft: "5px solid",
                  borderColor: "success.main",
                  pl: 1.5,
                  mb: 2,
                }}
              >
                Informações do produto
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, minmax(0, 1fr))",
                  },
                  gap: 2,
                }}
              >
                <TextField
                  label="Nome do produto"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  required
                  fullWidth
                  sx={campoSx}
                />

                <TextField
                  select
                  label="Categoria"
                  value={idCategorias}
                  onChange={(e) => setIdCategorias(Number(e.target.value))}
                  required
                  fullWidth
                  sx={campoSx}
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
                  label="Descrição"
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  multiline
                  rows={2}
                  fullWidth
                  sx={{ gridColumn: { xs: "auto", sm: "1 / -1" }, ...campoSx }}
                />
              </Box>
            </Box>

            <Box sx={{ borderBottom: "1px solid #e0e0e0" }} />

            {/* Informações comerciais */}
            <Box>
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 700,
                  borderLeft: "5px solid",
                  borderColor: "success.main",
                  pl: 1.5,
                  mb: 2,
                }}
              >
                Informações comerciais
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, minmax(0, 1fr))",
                  },
                  gap: 2,
                }}
              >
                <TextField
                  label="Preço (R$)"
                  value={preco}
                  onChange={(e) => setPreco(e.target.value)}
                  required
                  fullWidth
                  sx={campoSx}
                />

                <TextField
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
                  sx={campoSx}
                />

                <TextField
                  select
                  label="Status do produto"
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value as "Ativo" | "Inativo")
                  }
                  fullWidth
                  sx={campoSx}
                >
                  <MenuItem value="Ativo">Ativo</MenuItem>
                  <MenuItem value="Inativo">Inativo</MenuItem>
                </TextField>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    bgcolor: "#eaf6ec",
                    borderRadius: 2,
                    px: 2,
                    py: 1.5,
                  }}
                >
                  <Typography color="success.dark" sx={{ fontSize: "1.2rem" }}>
                    ⓘ
                  </Typography>

                  <Typography variant="body2">
                    Os campos marcados com * são obrigatórios.
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </DialogContent>

        {/* Rodapé */}
        <DialogActions
          sx={{
            px: 3,
            py: 2,
            borderTop: "1px solid #e0e0e0",
            gap: 1,
          }}
        >
          <Button
            onClick={onClose}
            variant="outlined"
            color="inherit"
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1,
              textTransform: "none",
            }}
          >
            Cancelar
          </Button>

          <Button
            type="submit"
            variant="contained"
            color="success"
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1,
              fontWeight: 700,
              textTransform: "none",
            }}
          >
            Salvar alterações
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
