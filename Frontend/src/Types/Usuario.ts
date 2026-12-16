export interface Usuario {
  idUsuarios: number;
  Nome: string;
  Sobrenome: string;
  Email: string;
  Cargo: "Pendente" | "Administrador" | "Gerente" | "Funcionário";
}