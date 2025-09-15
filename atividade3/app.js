const express = require('express');
const app = express();
const PORT = 8081;


//vai servir para receber o JSON no body
app.use(express.json());

//vai servir para somar os números
app.post('/soma', (req, res) => {
    const numeros = req.body.numeros; 

  //vai servir para validar se o que foi enviado é um array
    if (!Array.isArray(numeros)) {
        return res.status(400).json({ erro: "envie um array de números no campo 'numeros'" });
    }

  //vai servir para validar se todos os valores são números
    const todosNumeros = numeros.every(num => typeof num === 'number');
    if (!todosNumeros) {
        return res.status(400).json({ erro: "Todos os valores devem ser numéficos" });
    }

   //vai servir para somar os números do array
    const soma = numeros.reduce((total, num) => total + num, 0);  //utliziando reduce para somar os números

//vai servir para retornar a soma dos números
    res.json({ soma });
});


//última linha do código
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
