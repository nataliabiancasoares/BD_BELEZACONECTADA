const model = require("../models/avaliacaoModel");

function listar(req, res) {
  model.listar((err, rows) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(rows);
  });
}

function buscarPorId(req, res) {
  model.buscarPorId(req.params.id, (err, row) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(row);
  });
}

function criar(req, res) {
  model.criar(req.body, (err) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      mensagem: "Avaliação criada"
    });
  });
}

function atualizar(req, res) {
  model.atualizar(
    req.params.id,
    req.body,
    (err) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        mensagem: "Avaliação atualizada"
      });
    }
  );
}

function remover(req, res) {
  model.remover(
    req.params.id,
    (err) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        mensagem: "Avaliação removida"
      });
    }
  );
}

module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  remover
};
