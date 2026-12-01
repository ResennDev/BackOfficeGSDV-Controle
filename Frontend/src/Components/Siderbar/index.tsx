import { useNavigate } from "react-router-dom";
import axios from "axios";
import IconButton from "@mui/material/IconButton";
import LockIcon from "@mui/icons-material/Lock";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import Logo from "../../Assets/Images/logo.png";

import LogoutIcon from "@mui/icons-material/Logout";
import HomeIcon from "@mui/icons-material/Home";
import AssessmentIcon from "@mui/icons-material/Assessment";
import InventoryIcon from "@mui/icons-material/Inventory";
import PersonIcon from "@mui/icons-material/Person";
import SettingsIcon from "@mui/icons-material/Settings";
import "./styles.scss";
import { useState } from "react";

interface SidebarProps {
  aberta: boolean;
  setAberta: React.Dispatch<React.SetStateAction<boolean>>;
}

export function Sidebar({ aberta, setAberta }: SidebarProps) {
  const navigate = useNavigate();

  const [saindo, setSaindo] = useState(false);
  const [sidebarFixada, setSidebarFixada] = useState(false);

  function abrirSidebar() {
    if (!sidebarFixada) {
      setAberta(true);
    }
  }

  function fecharSidebar() {
    if (!sidebarFixada) {
      setAberta(false);
    }
  }

  async function handleLogout() {
    try {
      setSaindo(true);

      const url =
        window.location.hostname === "localhost"
          ? "http://localhost:3001/auth/logout"
          : "/api/auth/logout";

      await axios.post(
        url,
        {},
        {
          withCredentials: true,
        },
      );

      navigate("/", { replace: true });
    } catch (erro) {
      console.error("Erro ao fazer logout:", erro);
      alert("Não foi possivel sair. Tente novamente.");
    } finally {
      setSaindo(false);
    }
  }

  function alternarFixacao() {
    const novaFixacao = !sidebarFixada;

    setSidebarFixada(novaFixacao);

    if (novaFixacao) {
      setAberta(true);
    }
  }

  return (
    <aside
      className={`sidebar ${aberta ? "sidebar-aberta" : "sidebar-fechada"} ${
        sidebarFixada ? "sidebar-fixada" : ""
      }`}
      onMouseEnter={abrirSidebar}
      onMouseLeave={fecharSidebar}
    >
      <div className="sidebar-logo">
        <div className="logo">
          <img src={Logo} alt="logo" />
        </div>

        <div className="sidebar-logo-texto">
          <h2>BackOffice</h2>
          <span>GSDV</span>
        </div>

        <IconButton
          className="sidebar-lock"
          onClick={alternarFixacao}
          title={sidebarFixada ? "Desafixar menu" : "Fixar menu"}
        >
          {sidebarFixada ? <LockIcon /> : <LockOpenIcon />}
        </IconButton>
      </div>

      <nav className="sidebar-menu">
        <a href="/dashboard">
          <span className="menu-icone">
            {" "}
            <HomeIcon />{" "}
          </span>
          <span className="menu-texto">Dashboard</span>
        </a>

        <a href="/usuarios">
          <span className="menu-icone">
            <PersonIcon />
          </span>
          <span className="menu-texto">Usuarios</span>
        </a>

        <a href="/produtos">
          <span className="menu-icone">
            {" "}
            <InventoryIcon />{" "}
          </span>
          <span className="menu-texto">Produtos</span>
        </a>

        <a href="/relatorios">
          <span className="menu-icone">
            {" "}
            <AssessmentIcon />{" "}
          </span>
          <span className="menu-texto">Relatórios</span>
        </a>

        <a href="/configuracoes">
          <span className="menu-icone">
            <SettingsIcon />
          </span>
          <span className="menu-texto">Configuração</span>
        </a>

        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLogout();
          }}
        >
          <span className="menu-icone">
            {" "}
            <LogoutIcon />{" "}
          </span>
          <span className="menu-texto">{saindo ? "Saindo..." : "Sair"}</span>
        </a>
      </nav>

      <div className="sidebar-footer">
        <span className="footer-text">
          © 2026 GSDV. Todos os direitos reservados.
        </span>

        <span className="footer-icon">© GSDV</span>
      </div>
    </aside>
  );
}
