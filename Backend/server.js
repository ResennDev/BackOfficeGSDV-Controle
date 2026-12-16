const express = require("express");
const cors = require("cors");
const session = require("express-session");

require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const sessionStore = require("./database/sessionStore");
const produtosRoutes = require("./routes/produtoRoutes");
const usuariosRoutes = require("./routes/usuarioRoutes");

const app = express();

// Necessário para reconhecer HTTPS
// quando a requisição passa pelo Tailscale Serve.
app.set("trust proxy", 1);

// Frontend autorizado
const origensPermitidas = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "https://guilherme.taild1259e.ts.net",
];

// CORS
app.use(
  cors({
    origin: origensPermitidas,
    credentials: true,
  })
);

// JSON
app.use(express.json());

// Sessões
app.use(
  session({
    name: "backoffice.sid",
    secret: process.env.SESSION_SECRET,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,

    cookie: {
      httpOnly: true,
      secure: "auto",
      sameSite: "lax",
      maxAge: 8 * 60 * 60 * 1000,
    },
  })
);

// Rotas de autenticação
app.use("/auth", authRoutes);
app.use("/produtos", produtosRoutes);
app.use("/usuarios", usuariosRoutes);

// Teste da API
app.get("/", (req, res) => {
  res.json({
    mensagem: "API funcionando!",
  });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
