const express = require('express');
const router = express.Router();

const connection = require('../database/connection');

router.post('/', (req, res) => {
  const { nome,
    descricao,
    idCategorias,
    preco,
    estoque,
    status,
  } = req.body;

  const sql = `
    INSERT INTO produtos
    (Nome, Descricao, idCategorias, Preco, Estoque, Status)
    VALUES(?, ?, ?, ?, ?, ?)
  `;

  const valores = [nome, descricao, idCategorias, preco, estoque, status];

  connection.query(sql, valores, (erro, resultado) => {
    if (erro) {
      console.error('Erro ao inserir produto:', erro);

      return res.status(500).json({
        mensagem: "Erro ao cadastrar produto",
      });
    }

    return res.status(201).json({
      mensagem: "Produto cadastrado com sucesso !",
      idProduto: resultado.insertId,
    });
  });
});

router.get('/categorias', (req, res) => {
  const sql = `
    SELECT idCategorias, Nome
    FROM categorias
    ORDER BY idCategorias ASC
  `;

  connection.query(sql, (erro, resultados) => {
    if (erro) {
      console.error('Erro ao buscar categorias:', erro);

      return res.status(500).json({
        mensagem: "Erro ao buscar categorias",
      });
    }

    return res.status(200).json(resultados);
  });
});

router.get("/", (req, res) => {
  const sql = `
    SELECT
      p.idProdutos,
      p.Nome,
      p.Descricao,
      c.Nome AS Categoria,
      p.Preco,
      p.Estoque,
      p.Status,
      p.DataCadastro,
      p.DataAtualizacao
    FROM produtos p
    INNER JOIN categorias c
      ON p.idCategorias = c.idCategorias
    ORDER BY p.idProdutos DESC
  `;

  connection.query(sql, (erro, resultados) => {
    if (erro) {
      console.error("Erro ao buscar produtos:", erro);

      return res.status(500).json({
        mensagem: "Erro ao buscar produtos.",
      });
    }

    return res.status(200).json(resultados);
  });
});

module.exports = router;