const express = require("express");
const router = express.Router();

const controller = require("../controllers/avaliacaoController");

router.get("/avaliacoes", controller.listar);

router.get("/avaliacoes/:id", controller.buscarPorId);

router.post("/avaliacoes", controller.criar);

router.put("/avaliacoes/:id", controller.atualizar);

router.delete("/avaliacoes/:id", controller.remover);

module.exports = router;
