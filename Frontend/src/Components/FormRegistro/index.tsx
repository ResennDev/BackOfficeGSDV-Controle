import "./styles.scss";

export function FormRegistroProps() {
  return (
    <form className="form-registro">
      <div className="form-group">
        <label htmlFor="nome">Nome:</label>
        <input type="text" id="nome" name="nome" required />
      </div>

      <div className="form-group">
        <label htmlFor="descricao">Descrição:</label>
        <input type="text" id="descricao" name="descricao" />
      </div>

      <div className="form-group">
        <label htmlFor="categoria">Categoria:</label>
        <input type="text" id="categoria" name="categoria" />
      </div>

      <div className="form-group">
        <label htmlFor="preco">Preço:</label>
        <input
          type="number"
          id="preco"
          name="preco"
          placeholder="0,00"
          step="0.01"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="estoque">Estoque:</label>
        <input type="number" id="estoque" name="estoque" required />
      </div>

      <div className="form-group">
        <label htmlFor="status">Status:</label>
        <select id="status" name="status" required>
          <option value="ativo">Ativo</option>
          <option value="inativo">Inativo</option>
        </select>
      </div>

      <div className="form-group">
        <button type="submit">Registrar Produto</button>
      </div>
    </form>
  );
}
