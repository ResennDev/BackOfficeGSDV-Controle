const express = require("express");
const bcrypt = require("bcrypt");
const connection = require("../database/connection");

const authMiddleware = require("../middlewares/authMiddleware");


const router = express.Router();

router.post("/cadastro", async (req, res) => {
  const { nome, sobrenome, email, senha } = req.body;

  try {
    // Criptografa a senha
    const senhaCriptografada = await bcrypt.hash(senha, 10);

    const sql = `
      INSERT INTO usuarios (Nome, Sobrenome, Email, Senha)
      VALUES (?, ?, ?, ?)
    `;

    connection.query(
      sql,
      [nome, sobrenome, email, senhaCriptografada],
      (erro, resultado) => {
        if (erro) {
          console.error(erro);

          return res.status(500).json({
            mensagem: "Erro ao cadastrar usuário",
          });
        }

        return res.status(201).json({
          mensagem: "Usuário cadastrado com sucesso!",
        });
      }
    );
  } catch (erro) {
    console.error(erro);

    return res.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
});



router.post("/login", async (req, res) => {
  const { email, senha } = req.body;

  if (
    typeof email !== "string" ||
    typeof senha !== "string" ||
    !email.trim() ||
    !senha
  ) {
    return res.status(400).json({
      mensagem: "Informe email e senha.",
    });
  }

  const sql = `
    SELECT idUsuarios, Nome, Sobrenome, Email, Senha
    FROM usuarios
    WHERE Email = ?
  `;

  connection.query(sql, [email.trim()], async (erro, resultado) => {
    if (erro) {
      console.error("Erro ao buscar usuário:", erro.code);

      return res.status(500).json({
        mensagem: "Erro ao buscar usuário.",
      });
    }

    if (resultado.length === 0) {
      return res.status(401).json({
        mensagem: "Email ou senha inválidos.",
      });
    }

    try {
      const usuario = resultado[0];

      const senhaCorreta = await bcrypt.compare(
        senha,
        usuario.Senha
      );

      if (!senhaCorreta) {
        return res.status(401).json({
          mensagem: "Email ou senha inválidos.",
        });
      }

      // Evita reutilizar a sessão anterior no login.
      req.session.regenerate((erroSessao) => {
        if (erroSessao) {
          console.error("Erro ao criar sessão:", erroSessao);

          return res.status(500).json({
            mensagem: "Não foi possível iniciar a sessão.",
          });
        }

        // Guardamos somente os dados necessários.
        req.session.usuario = {
          id: usuario.idUsuarios,
          nome: usuario.Nome,
          sobrenome: usuario.Sobrenome,
          email: usuario.Email,
        };

        // Só responde sucesso após salvar a sessão.
        req.session.save((erroSalvar) => {
          if (erroSalvar) {
            console.error("Erro ao salvar sessão:", erroSalvar);

            return res.status(500).json({
              mensagem: "Não foi possível salvar a sessão.",
            });
          }

          return res.status(200).json({
            mensagem: "Login realizado com sucesso!",
            usuario: req.session.usuario,
          });
        });
      });
    } catch (erro) {
      console.error("Erro ao validar senha:", erro);

      return res.status(500).json({
        mensagem: "Erro interno ao realizar login.",
      });
    }
  });
});



router.get("/me", authMiddleware, (req, res) => {
  return res.status(200).json({
    usuario: req.session.usuario,
  });
});


router.post("/logout", authMiddleware, (req, res) => {
  req.session.destroy((erro) => {
    if (erro) {
      console.error("Erro ao encerrar sessão:", erro);

      return res.status(500).json({
        mensagem: "Não foi possível encerrar a sessão.",
      });
    }

    res.clearCookie("backoffice.sid", {
      httpOnly: true,
      secure: "auto",
      sameSite: "lax",
      path: "/",
    });

    return res.status(200).json({
      mensagem: "Logout realizado com sucesso!",
    });
  });
});

router.get("/total-usuarios", (req, res) => {
  const sql = `
    SELECT COUNT(*) AS totalUsuarios
    FROM usuarios
  `;

  connection.query(sql, (erro, resultado) => {
    if (erro) {
      console.error("Erro ao buscar total de usuários:", erro);

      return res.status(500).json({
        mensagem: "Erro ao buscar total de usuários.",
      });
    }

    return res.status(200).json({
      totalUsuarios: resultado[0].totalUsuarios,
    });
  });
});

router.get("/total-produtos", (req, res) => {
  const sql = `
    SELECT COUNT(*) AS totalProdutos
    FROM produtos
  `;

  connection.query(sql, (erro, resultado) => {
    if (erro) {
      console.error("Erro ao buscar total de produtos:", erro);

      return res.status(500).json({
        mensagem: "Erro ao buscar total de produtos.",
      });
    }

    return res.status(200).json({
      totalProdutos: resultado[0].totalProdutos,
    });
  });
});

router.post("/Registrar-produto", async (req, res) => {
  const { nome, descricao, categoria, preco, estoque,  } = req.body;

  const sql = `
    INSERT INTO produtos (Nome, Descricao, Categoria, Preco, Estoque)
    VALUES (?, ?, ?, ?, ?)
  `;
  connection.query(
    sql,
    [nome, descricao, categoria, preco, estoque],
    (erro, resultado) => {
      if (erro) {
        console.error("Erro ao cadastrar produto:", erro);
        return res.status(500).json({
          mensagem: "Erro ao cadastrar produto.",
        });
      }

      return res.status(201).json({
        mensagem: "Produto cadastrado com sucesso!",
      });
    }
  );
});

module.exports = router;