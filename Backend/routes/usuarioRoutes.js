const express = require('express');
const router = express.Router();

const connection = require('../database/connection');

// router.post('/', (req, res) => {
//   const { nome,
//     descricao,
//     idCategorias,
//     preco,
//     estoque,
//     status,
//   } = req.body;

//   const sql = `
//     INSERT INTO produtos
//     (Nome, Descricao, idCategorias, Preco, Estoque, Status)
//     VALUES(?, ?, ?, ?, ?, ?)
//   `;

//   const valores = [nome, descricao, idCategorias, preco, estoque, status];

//   connection.query(sql, valores, (erro, resultado) => {
//     if (erro) {
//       console.error('Erro ao inserir produto:', erro);

//       return res.status(500).json({
//         mensagem: "Erro ao cadastrar produto",
//       });
//     }

//     return res.status(201).json({
//       mensagem: "Produto cadastrado com sucesso !",
//       idProduto: resultado.insertId,
//     });
//   });
// });

// router.get('/categorias', (req, res) => {
//   const sql = `
//     SELECT idCategorias, Nome
//     FROM categorias
//     ORDER BY idCategorias ASC
//   `;

//   connection.query(sql, (erro, resultados) => {
//     if (erro) {
//       console.error('Erro ao buscar categorias:', erro);

//       return res.status(500).json({
//         mensagem: "Erro ao buscar categorias",
//       });
//     }

//     return res.status(200).json(resultados);
//   });
// });

router.get("/", (req, res) => {
  const sql = `
    SELECT
      u.idUsuarios,
      u.Nome,
      u.Sobrenome,
      u.Email
      u.Cargo
    FROM usuarios u
    ORDER BY u.idUsuarios ASC
  `;

  connection.query(sql, (erro, resultados) => {
    if (erro) {
      console.error("Erro ao buscar usuarios:", erro);

      return res.status(500).json({
        mensagem: "Erro ao buscar usuarios.",
      });
    }

    return res.status(200).json(resultados);
  });
});


router.put("/:idUsuarios", (req, res) => {
  const { idUsuarios } = req.params;
  const { nome, sobrenome, email } = req.body;

  // Validação do ID
  if (!Number.isInteger(Number(idUsuarios)) || Number(idUsuarios) <= 0) {
    return res.status(400).json({
      mensagem: "ID do usuario inválido.",
    });
  }

  // Validação dos campos
  if (!nome?.trim() || !sobrenome?.trim() || !email?.trim()) {
    return res.status(400).json({
      mensagem: "Verifique os dados informados.",
    });
  }

  const sql = `
    UPDATE usuarios
    SET
      Nome = ?,
      Sobrenome = ?,
      Email = ?
    WHERE idUsuarios = ?
  `;

  const valores = [
    nome.trim(),
    sobrenome.trim(),
    email.trim(),
    Number(idUsuarios),
  ];

  connection.query(sql, valores, (erro, resultado) => {
    if (erro) {
      console.error("Erro ao atualizar usuario:", erro);

      if (erro.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
          mensagem: "Este email já está cadastrado.",
        });
      }

      return res.status(500).json({
        mensagem: "Erro ao atualizar usuario.",
      });
    }

    if (resultado.affectedRows === 0) {
      connection.query(
        "SELECT idUsuarios FROM usuarios WHERE idUsuarios = ?",
        [Number(idUsuarios)],
        (erroBusca, resultadoBusca) => {
          if (erroBusca) {
            console.error("Erro ao verificar usuario:", erroBusca);

            return res.status(500).json({
              mensagem: "Erro ao verificar usuario.",
            });
          }

          if (resultadoBusca.length === 0) {
            return res.status(404).json({
              mensagem: "Usuario não encontrado.",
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
      mensagem: "Usuario atualizado com sucesso!",
    });
  });
});

//     // Verifica se o produto existe, inclusive quando nenhum
//     // campo foi alterado e o MySQL retorna affectedRows = 0.
//     if (resultado.affectedRows === 0) {
//       connection.query(
//         "SELECT idUsuarios FROM usuario WHERE idUsuarios = ?",
//         [Number(idUsuarios)],
//         (erroBusca, resultadoBusca) => {
//           if (erroBusca) {
//             console.error("Erro ao verificar usuario:", erroBusca);

//             return res.status(500).json({
//               mensagem: "Erro ao verificar usuario.",
//             });
//           }

//           if (resultadoBusca.length === 0) {
//             return res.status(404).json({
//               mensagem: "Usuario não encontrado.",
//             });
//           }

//           return res.status(200).json({
//             mensagem: "Nenhuma alteração foi necessária.",
//           });
//         }
//       );

//       return;
//     }

//     return res.status(200).json({
//       mensagem: "Usuario atualizado com sucesso!",
//     });
//   });
// });


// router.delete('/:idProdutos', (req, res) => {
//   const { idProdutos } = req.params;

//   if (!Number.isInteger(Number(idProdutos)) || Number(idProdutos) <= 0) {
//     return res.status(400).json({
//       mensagem: "ID do produto inválido.",
//     });
//   }

//   const sql = `
//     DELETE FROM produtos
//     WHERE idProdutos = ?
//   `;

//   connection.query(sql, [Number(idProdutos)], (erro, resultado) => {
//     if (erro) {
//       console.error("Erro ao excluir produto:", erro);

//       if (erro.code === "ER_ROW_IS_REFERENCED_2") {
//         return res.status(409).json({
//           mensagem: "Não é possível excluir este produto porque ele está vinculado a outros registros.",
//         });
//       }

//       return res.status(500).json({
//         mensagem: "Erro ao excluir produto.",
//       });
//     }

//     if (resultado.affectedRows === 0) {
//       return res.status(404).json({
//         mensagem: "Produto não encontrado.",
//       });
//     }

//     return res.status(200).json({
//       mensagem: "Produto excluído com sucesso!",
//     });
//   });
// });

module.exports = router;