import express from "express";
import princesas from "./src/data/princesas.js";

const serverPort = 3003;
const app = express();

app.use(express.json());

// Rota principal 
app.get("/", (req, res) => {
    res.send(`
    <div style="
      background: #d31751;
      color: white;
      padding: 50px;
      text-align: center;
      font-family: 'Nunito Sans', serif;
      min-height: 100vh;
      margin: 0;
    ">
      <h1 style="
        font-size: 3rem;
        color: #ffd5e2ff;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
        margin-bottom: 20px;
      ">
        Bem-vindos(as) ao reino mágico das Princesas Disney! ✨👑

      </h1>`);
});

// Rota das princesas
app.get("/princesas", (req, res) => {
    res.json(princesas);
});

// Rota GET by ID
app.get("/princesas/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const princesa = princesas.find(p => p.id === id);

    if (princesa) {
        res.status(200).json(princesa);
    } else {
        res.status(404).json({
            erro: "Nenhuma princesa encontrada com esse ID!"
        });
    }
});

// Rota GET by nome
app.get("/princesas/nome/:nome", (req, res) => {
    let nome = req.params.nome.toLowerCase();

    const princesasEncontradas = princesas.filter(p => p.nome.toLowerCase().includes(nome));

    if(princesasEncontradas.length > 0){
        res.status(200).json(princesasEncontradas);
    } else {
        res.status(404).json({
            erro: "Nenhuma princesa encontrada com esse nome!"
        });
    }
});

// Rota GET by reino
app.get("/princesas/reino/:reino", (req, res) => {
    let reino = req.params.reino;

    const reinoPrincesas = princesas.filter(p => p.reino === reino);

    if (reinoPrincesas.length > 0){
        res.status(200).json(reinoPrincesas);
    } else {
        res.status(404).json({
            erro: "Nenhuma princesa encontrada nesse reino!"
        });
    }
});

// Rota GET by ativa: true/false
app.get("/princesas/ativas/sim", (req, res) => {
    const resultado = princesas.filter((p) => p.ativa);

    if (resultado) {
        res.status(200).json(resultado);
    } else {
        res.status(404).json({
            erro: "Nenhuma princesa está ativa!"
        });
    }
});

app.listen(serverPort, () => {
    console.log(`Servidor Disney inciado em: http://localhost:${serverPort}`);
})