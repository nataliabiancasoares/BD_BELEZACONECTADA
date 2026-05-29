import express from "express";

import avaliacoes from "./data.js";

const router = express.Router();

// GET
router.get("/avaliacoes", (req, res) => {
  res.json(avaliacoes);
});

// POST
router.post("/avaliacoes", (req, res) => {

  console.log("Recebi:", req.body);

  avaliacoes.push(req.body);

  res.json({
    mensagem: "Avaliação salva!"
  });

});

// PUT
router.put("/avaliacoes/:id", (req, res) => {

  const id = req.params.id;

  avaliacoes[id] = req.body;

  res.json({
    mensagem: "Avaliação atualizada!"
  });

});

// DELETE
router.delete("/avaliacoes/:id", (req, res) => {

  const id = req.params.id;

  avaliacoes.splice(id, 1);

  res.json({
    mensagem: "Avaliação removida!"
  });

});

export default router;
