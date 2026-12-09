import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  Chip,
  Button,
  Divider,
} from "@mui/material";

import type { Produto } from "../../Types/Produto";

interface DialogVisualizarProdutoProps {
  produto: Produto | null;
  onClose: () => void;
}

export function DialogVisualizarProduto({
  produto,
  onClose,
}: DialogVisualizarProdutoProps) {
  return (
    <Dialog
      open={produto !== null}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: 3,
          padding: 1,
          maxHeight: "85vh",
          margin: 2,
        },
      }}
    >
      <DialogTitle sx={{ fontWeight: 600 }}>Detalhes do Produto</DialogTitle>

      <DialogContent
        dividers
        sx={{
          overflowY: "auto",
          padding: 2,
        }}
      >
        {produto && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {/* Identificação */}
            <Box>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 1,
                }}
              >
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  {produto.Nome}
                </Typography>

                <Chip
                  label={produto.Status}
                  color={produto.Status === "Ativo" ? "success" : "error"}
                  size="small"
                  sx={{ fontWeight: 600 }}
                />
              </Box>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                Código do produto: #{produto.idProdutos}
              </Typography>

              <Box sx={{ mt: 2 }}>
                <Typography sx={{ fontWeight: 600, variant: "body2" }}>
                  Descrição
                </Typography>

                <Typography color="text.secondary">
                  {produto.Descricao || "Nenhuma descrição informada."}
                </Typography>
              </Box>
            </Box>

            <Divider />

            {/* Informações comerciais */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, minmax(0, 1fr))",
                },
                gap: 1.5,
              }}
            >
              {/* Categoria */}
              <Box
                sx={{
                  backgroundColor: "#f4f7f5",
                  borderRadius: 2,
                  padding: 1.5,
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  Categoria
                </Typography>

                <Typography sx={{ fontWeight: 600 }}>{produto.Categoria}</Typography>
              </Box>

              {/* Estoque */}
              <Box
                sx={{
                  backgroundColor: "#f4f7f5",
                  borderRadius: 2,
                  padding: 1.5,
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  Estoque
                </Typography>

                <Typography sx={{ fontWeight: 600 }}>
                  {produto.Estoque} unidades
                </Typography>
              </Box>

              {/* Preço */}
              <Box
                sx={{
                  backgroundColor: "#f4f7f5",
                  borderRadius: 2,
                  padding: 1.5,
                  gridColumn: {
                    xs: "auto",
                    sm: "1 / -1",
                  },
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  Preço
                </Typography>

                <Typography
                  variant="h5"
                  sx={{ fontWeight: 700, color: "success.main" }}
                >
                  {Number(produto.Preco).toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </Typography>
              </Box>
            </Box>

            <Divider />

            {/* Histórico */}
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
                Histórico
              </Typography>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                <Typography variant="body2" color="text.secondary">
                  <strong>Cadastro:</strong>{" "}
                  {new Date(produto.DataCadastro).toLocaleString("pt-BR")}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  <strong>Última atualização:</strong>{" "}
                  {new Date(produto.DataAtualizacao).toLocaleString("pt-BR")}
                </Typography>
              </Box>
            </Box>
          </Box>
        )}
      </DialogContent>

      <DialogActions
        sx={{
          padding: 2,
          flexShrink: 0,
        }}
      >
        <Button
          onClick={onClose}
          variant="contained"
          color="success"
          sx={{
            borderRadius: 2,
            textTransform: "none",
            fontWeight: 600,
            paddingX: 3,
          }}
        >
          Fechar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
