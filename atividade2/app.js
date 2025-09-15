const express = require('express');
const app = express();
const PORT = 8081;



//vai deixar receber o JSON no body
app.use(express.json());


//vai servir para calcular a média de um aluno e dizer se está aprovado ou reprovado
app.post('/alunos/notas', (req, res) => {
  const { nome, notas } = req.body;

//vai servir para validar os dados recebidos
  if (!nome || !Array.isArray(notas) || notas.length === 0) {
    return res.status(400).json({ erro: 'Envie um nome e um array de notas' });
  }

  //vai servir para validar se todas as notas são números
  const soma = notas.reduce((acc, n) => acc + n, 0);
  const media = soma / notas.length;

    const situacao = media > 6 ? 'APROVADO' : 'REPROVADO';

    //vai servir para retornar a resposta com o nome, média e situação do aluno
  res.json({
    nome: nome,
    media: media.toFixed(2), 
    situacao: situacao
  });
});




//última linha do código
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
