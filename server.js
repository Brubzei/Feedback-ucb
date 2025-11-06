const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const port = 3000;

// Middleware para ler dados do formulário
app.use(bodyParser.urlencoded({ extended: true }));

// Deixar a pasta "public" acessível
app.use(express.static(path.join(__dirname, "public")));

// Array pra guardar os feedbacks em memória
let feedbacks = [];

// Página inicial (formulário)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Enviar feedback
app.post("/feedbacks/enviar", (req, res) => {
  const { nome, comentario } = req.body;
  feedbacks.push({ nome, comentario });
  res.redirect("/feedbacks/lista");
});

// Listar feedbacks
app.get("/feedbacks/lista", (req, res) => {
  let html = `
    <h1>Feedbacks Recebidos</h1>
    <ul>
  `;

  feedbacks.forEach((fb, index) => {
    html += `
      <li>
        <strong>${fb.nome}</strong>: ${fb.comentario}
        <form action="/feedbacks/remover" method="POST" style="display:inline;">
          <input type="hidden" name="index" value="${index}">
          <button type="submit">Remover</button>
        </form>
      </li>
    `;
  });

  html += `
    </ul>
    <a href="/">Voltar</a>
  `;

  res.send(html);
});

// Remover feedback
app.post("/feedbacks/remover", (req, res) => {
  const index = req.body.index;
  feedbacks.splice(index, 1);
  res.redirect("/feedbacks/lista");
});

// Rodar servidor
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
