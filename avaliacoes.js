const lista = document.getElementById("lista-avaliacoes");
const botao = document.getElementById("enviar");

botao.addEventListener("click", async () => {

  const nome = document.getElementById("nome").value;
  const nota = document.getElementById("nota").value;
  const comentario = document.getElementById("comentario").value;

  try {

    const resposta = await fetch(
      "http://localhost:3000/avaliacoes",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          nome,
          nota,
          comentario
        })
      }
    );

    if (resposta.ok) {

      const card = document.createElement("div");

      card.classList.add("card");

      card.innerHTML = `
        <h3>${nome}</h3>
        <p>⭐ ${nota}</p>
        <p>${comentario}</p>
      `;

      lista.appendChild(card);

      alert("Avaliação enviada com sucesso!");

    }

  } catch (erro) {

    console.error(erro);

    alert("Erro ao enviar avaliação");

  }

});
