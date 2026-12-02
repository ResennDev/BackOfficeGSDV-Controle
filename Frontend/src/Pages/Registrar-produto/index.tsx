import { Sidebar } from "../../Components/Siderbar";
import { useEffect, useState } from "react";
import "./styles.scss";
import { FormRegistro } from "../../Components/FormRegistro";

export function RegistrarProduto() {
  const [sidebarAberta, setSidebarAberta] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSidebarAberta(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="container-registrar-produto">
      <Sidebar aberta={sidebarAberta} setAberta={setSidebarAberta} />

      <div
        className={`container-registro ${
          sidebarAberta ? "menu-aberto" : "menu-fechado"
        }`}
      >
        <div className="container-titulo">
          <h2>Registrar Produto</h2>
          <p>Preencha os campos abaixo para registrar um novo produto.</p>
        </div>

          <FormRegistro />
      </div>
    </div>
  );
}
