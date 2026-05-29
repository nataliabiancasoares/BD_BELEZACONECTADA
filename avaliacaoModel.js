const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./src/database/database.sqlite");

function listar(callback) {
  db.all("SELECT * FROM avaliacoes", [], callback);
}

function buscarPorId(id, callback) {
  db.get(
    "SELECT * FROM avaliacoes WHERE id = ?",
    [id],
    callback
  );
}

function criar(avaliacao, callback) {
  db.run(
    "INSERT INTO avaliacoes (nome, nota, comentario) VALUES (?, ?, ?)",
    [
      avaliacao.nome,
      avaliacao.nota,
      avaliacao.comentario
    ],
    callback
  );
}

function atualizar(id, avaliacao, callback) {
  db.run(
    `
    UPDATE avaliacoes
    SET nome=?, nota=?, comentario=?
    WHERE id=?
    `,
    [
      avaliacao.nome,
      avaliacao.nota,
      avaliacao.comentario,
      id
    ],
    callback
  );
}

function remover(id, callback) {
  db.run(
    "DELETE FROM avaliacoes WHERE id=?",
    [id],
    callback
  );
}

module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  remover
};
