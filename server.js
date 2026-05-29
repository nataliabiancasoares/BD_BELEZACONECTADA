const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const avaliacaoRoutes = require("./src/routes/avaliacaoRoutes");

app.use("/", avaliacaoRoutes);

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});
