import { Sidebar } from "../../Components/Siderbar";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import { useEffect, useState } from "react";
import "./styles.scss";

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
        className={`button-sidebar ${
          sidebarAberta ? "menu-aberto" : "menu-fechado"
        }`}
      >
        <IconButton
          className="menu-button"
          onClick={() => setSidebarAberta(!sidebarAberta)}
        >
          <MenuIcon />
        </IconButton>
      </div>

      <div
        className={`container-registro ${
          sidebarAberta ? "menu-aberto" : "menu-fechado"}`}
      >
        <h2>Registrar Produto</h2>
        <form className="registrar-produto-form"></form>
      </div>
    </div>
  );
}
