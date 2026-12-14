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
import "./styles.scss";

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
      className="visu-produto-form"
      open={produto !== null}
      onClose={onClose}
      fullWidth
      maxWidth="md"
    >
      {/* Cabeçalho */}
      <DialogTitle className="visu-produto-header">
        Detalhes do Produto
      </DialogTitle>

      {/* Conteúdo */}
      <DialogContent className="visu-produto-conteudo" dividers>
        {produto && (
          <Box className="visu-produto-layout">
            {/* Identificação do produto */}
            <Box className="visu-produto-identificacao">
              <Box className="visu-produto-identificacao-header">
                <Typography className="visu-produto-nome" variant="h5">
                  {produto.Nome}
                </Typography>

                <Chip
                  className="visu-produto-status"
                  label={produto.Status}
                  color={produto.Status === "Ativo" ? "success" : "error"}
                  size="small"
                />
              </Box>

              <Typography
                className="visu-produto-codigo"
                variant="body2"
                color="text.secondary"
              >
                Código do produto: #{produto.idProdutos}
              </Typography>

              <Divider className="visu-produto-divisor" />

              {/* Descrição */}
              <Box className="visu-produto-descricao">
                <Typography
                  className="visu-produto-descricao-titulo"
                  variant="body1"
                >
                  Descrição
                </Typography>

                <Typography
                  className="visu-produto-descricao-texto"
                  color="text.secondary"
                >
                  {produto.Descricao || "Nenhuma descrição informada."}
                </Typography>
              </Box>
            </Box>

            <Divider className="visu-produto-divisor" />

            {/* Informações comerciais */}
            <Box className="visu-produto-informacoes">
              {/* Categoria */}
              <Box className="visu-produto-card">
                <Typography
                  className="visu-produto-card-label"
                  variant="body2"
                  color="text.secondary"
                >
                  Categoria
                </Typography>

                <Typography className="visu-produto-card-valor">
                  {produto.Categoria}
                </Typography>
              </Box>

              {/* Estoque */}
              <Box className="visu-produto-card">
                <Typography
                  className="visu-produto-card-label"
                  variant="body2"
                  color="text.secondary"
                >
                  Estoque
                </Typography>

                <Typography className="visu-produto-card-valor">
                  {produto.Estoque} unidades
                </Typography>
              </Box>

              {/* Preço */}
              <Box className="visu-produto-card visu-produto-card-preco">
                <Typography
                  className="visu-produto-card-label"
                  variant="body2"
                  color="text.secondary"
                >
                  Preço
                </Typography>

                <Typography className="visu-produto-preco-valor" variant="h5">
                  {Number(produto.Preco).toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </Typography>
              </Box>
            </Box>

            <Divider className="visu-produto-divisor" />

            {/* Histórico */}
            <Box className="visu-produto-historico">
              <Typography
                className="visu-produto-historico-titulo"
                variant="subtitle1"
              >
                Histórico
              </Typography>

              <Box className="visu-produto-historico-datas">
                <Typography
                  className="visu-produto-historico-texto"
                  variant="body2"
                  color="text.secondary"
                >
                  <strong>Cadastro:</strong>{" "}
                  {new Date(produto.DataCadastro).toLocaleString("pt-BR")}
                </Typography>

                <Typography
                  className="visu-produto-historico-texto"
                  variant="body2"
                  color="text.secondary"
                >
                  <strong>Última atualização:</strong>{" "}
                  {new Date(produto.DataAtualizacao).toLocaleString("pt-BR")}
                </Typography>
              </Box>
            </Box>
          </Box>
        )}
      </DialogContent>

      {/* Rodapé */}
      <DialogActions
        className="visu-produto-acoes"
        // sx={{
        //   padding: 2,
        //   flexShrink: 0,
        // }}
      >
        <Button
          className="visu-produto-botao-fechar"
          onClick={onClose}
          variant="contained"
          color="success"
        >
          Fechar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
