const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.static('public'));

// Casas de apostas
const casas = ["Bet365","Betano","SuperBet","EstrelaBet","Bet7","McGame","Novibet","Betfair"];

// Função simulando odds
function gerarOdds() {
    const odds = [];
    for (let i = 0; i < 5; i++) {
        let casa1 = casas[Math.floor(Math.random()*casas.length)];
        let casa2 = casas[Math.floor(Math.random()*casas.length)];
        while(casa2 === casa1) {
            casa2 = casas[Math.floor(Math.random()*casas.length)];
        }
        odds.push({
            evento: "Jogo " + (i+1),
            mercado: "1X2",
            odds: [
                {resultado: "Time A", odd: (1 + Math.random()*2).toFixed(2), casa: casa1, link: "https://"+casa1+".com"},
                {resultado: "Time B", odd: (1 + Math.random()*2).toFixed(2), casa: casa2, link: "https://"+casa2+".com"}
            ]
        });
    }
    return odds;
}

// Função para calcular surebet
function calcularSurebets(eventos) {
    const resultado = [];
    for (const ev of eventos) {
        const soma = ev.odds.reduce((acc, o) => acc + (1 / parseFloat(o.odd)), 0);
        if (soma < 1) {
            resultado.push({
                evento: ev.evento,
                mercado: ev.mercado,
                odds: ev.odds,
                margem: ((1 - soma)*100).toFixed(2) + "%"
            });
        }
    }
    return resultado;
}

app.get('/api/odds', (req, res) => {
    const eventos = gerarOdds();
    const surebets = calcularSurebets(eventos);
    res.json({eventos, surebets});
});

app.listen(PORT, () => console.log("Servidor rodando na porta " + PORT));
