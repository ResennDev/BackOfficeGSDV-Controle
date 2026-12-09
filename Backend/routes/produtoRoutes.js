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
      p.idCategorias,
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


router.put('/:idProdutos', (req, res) => {
  const { idProdutos } = req.params;

  const {
    nome,
    descricao,
    idCategorias,
    preco,
    estoque,
    status,
  } = req.body;

  // Validação do ID
  if (!Number.isInteger(Number(idProdutos)) || Number(idProdutos) <= 0) {
    return res.status(400).json({
      mensagem: "ID do produto inválido.",
    });
  }

  // Validação dos campos
  if (
    !nome?.trim() ||
    !Number.isInteger(Number(idCategorias)) ||
    !Number.isFinite(Number(preco)) ||
    Number(preco) < 0 ||
    !Number.isInteger(Number(estoque)) ||
    Number(estoque) < 0 ||
    !["Ativo", "Inativo"].includes(status)
  ) {
    return res.status(400).json({
      mensagem: "Verifique os dados informados.",
    });
  }

  const sql = `
    UPDATE produtos
    SET
      Nome = ?,
      Descricao = ?,
      idCategorias = ?,
      Preco = ?,
      Estoque = ?,
      Status = ?
    WHERE idProdutos = ?
  `;

  const valores = [
    nome.trim(),
    descricao || "",
    Number(idCategorias),
    Number(preco),
    Number(estoque),
    status,
    Number(idProdutos),
  ];

  connection.query(sql, valores, (erro, resultado) => {
    if (erro) {
      console.error("Erro ao atualizar produto:", erro);

      if (erro.code === "ER_NO_REFERENCED_ROW_2") {
        return res.status(400).json({
          mensagem: "A categoria informada não existe.",
        });
      }

      return res.status(500).json({
        mensagem: "Erro ao atualizar produto.",
      });
    }

    // Verifica se o produto existe, inclusive quando nenhum
    // campo foi alterado e o MySQL retorna affectedRows = 0.
    if (resultado.affectedRows === 0) {
      connection.query(
        "SELECT idProdutos FROM produtos WHERE idProdutos = ?",
        [Number(idProdutos)],
        (erroBusca, resultadoBusca) => {
          if (erroBusca) {
            console.error("Erro ao verificar produto:", erroBusca);

            return res.status(500).json({
              mensagem: "Erro ao verificar produto.",
            });
          }

          if (resultadoBusca.length === 0) {
            return res.status(404).json({
              mensagem: "Produto não encontrado.",
            });
          }

          return res.status(200).json({
            mensagem: "Nenhuma alteração foi necessária.",
          });
        }
      );

      return;
    }

    return res.status(200).json({
      mensagem: "Produto atualizado com sucesso!",
    });
  });
});


router.delete('/:idProdutos', (req, res) => {
  const { idProdutos } = req.params;

  if (!Number.isInteger(Number(idProdutos)) || Number(idProdutos) <= 0) {
    return res.status(400).json({
      mensagem: "ID do produto inválido.",
    });
  }

  const sql = `
    DELETE FROM produtos
    WHERE idProdutos = ?
  `;

  connection.query(sql, [Number(idProdutos)], (erro, resultado) => {
    if (erro) {
      console.error("Erro ao excluir produto:", erro);

      if (erro.code === "ER_ROW_IS_REFERENCED_2") {
        return res.status(409).json({
          mensagem: "Não é possível excluir este produto porque ele está vinculado a outros registros.",
        });
      }

      return res.status(500).json({
        mensagem: "Erro ao excluir produto.",
      });
    }

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        mensagem: "Produto não encontrado.",
      });
    }

    return res.status(200).json({
      mensagem: "Produto excluído com sucesso!",
    });
  });
});

module.exports = router;