const express = require('express');
const app = express();
const PORT = 8081;


//vai deixar receber o JSON no body
app.use(express.json());




//vai servir para somar os números
app.post('/soma', (req, res) => {
    const numeros = req.body.numeros; 

    //vai servir para validar se o que foi enviado é um array
    if (!Array.isArray(numeros)) {
        return res.status(400).json({ erro: "Envie um array de números no campo 'numeros'" });
    }

   //vai servir para validar se todos os valores são números
    const numerosValidos = numeros.filter(num => typeof num === 'number');

 //vai servir para somar os números do array
    const soma = numerosValidos.reduce((acumulador, atual) => acumulador + atual, 0);

    //vai servir para retornar a soma dos números
    res.json({ soma }); 
});



//última linha do código
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});