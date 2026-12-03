import Button from "@mui/material/Button";
import CancelIcon from "@mui/icons-material/Cancel";
import SaveIcon from "@mui/icons-material/Save";
import "./styles.scss";

export function FormRegistro() {
  return (
    <form className="form-registro">
      <div className="form-group">
        <div className="form-nome">
          <label htmlFor="nome">Nome</label>
          <input type="text" id="nome" name="nome" required />
        </div>

        <div className="form-descricao">
          <label htmlFor="descricao">Descrição</label>
          <textarea id="descricao" name="descricao" />
        </div>

        <div className="form-linha">
          <div className="form-categoria">
            <label htmlFor="categoria">Categoria</label>
            <input type="text" id="categoria" name="categoria" />
          </div>

          <div className="form-status">
            <label htmlFor="status">Status</label>

            <select id="status" name="status" required>
              <option value="ativo">Ativo</option>
              <option value="inativo">Inativo</option>
            </select>
          </div>
        </div>

        <div className="form-linha">
          <div className="form-preco">
            <label htmlFor="preco">Preço</label>
            <input
              type="number"
              id="preco"
              name="preco"
              placeholder="0,00"
              step="0.01"
              required
            />
          </div>

          <div className="form-estoque">
            <label htmlFor="estoque">Estoque</label>
            <input type="number" id="estoque" name="estoque" required />
          </div>
        </div>

        <div className="form-btns">
          <Button
            className="btn-cancelar"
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
