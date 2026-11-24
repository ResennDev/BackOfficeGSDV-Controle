
function authMiddleware(req, res, next) {
  if (!req.session || !req.session.usuario) {
    return res.status(401).json({
      mensagem: "Não autenticado. Faça login para continuar.",
    });
  }

  next();
}

module.exports = authMiddleware;
