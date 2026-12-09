
export interface Produto {
  idProdutos: number;
  Nome: string;
  Descricao: string;
  idCategorias: number;
  Categoria: string;
  Preco: number;
  Estoque: number;
  Status: "Ativo" | "Inativo";
  DataCadastro: string;
  DataAtualizacao: string;
}
