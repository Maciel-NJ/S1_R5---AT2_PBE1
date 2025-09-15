const express = require('express');
const app = express();
const PORT = 8081;
const fs = require('fs');


//vai deixar receber o JSON no seu BODY 
app.use(express.json());

//vai servir para cadastrar novos usuários
app.post('/usuarios/novo', (req, res) => {
  const { nome, email, senha } = req.body;

//vai servir para validar os dados
  if (!nome || nome.length < 3) {
    return res.status(400).json({ erro: 'Nome deve ter no mínimo 3 caracteres' });
  }
  if (!email || !email.includes('@')) {
    return res.status(400).json({ erro: 'Email inválido' });
  }
  if (!senha || senha.length < 4) {
    return res.status(400).json({ erro: 'Senha deve ter no mínimo 4 caracteres' });
  }

  //vai servir para ler o arquivo JSON (se existir)
  let usuarios = [];
  if (fs.existsSync('usuarios.json')) {
    const data = fs.readFileSync('usuarios.json', 'utf-8');
    usuarios = JSON.parse(data);
  }

//vai servir para adicionar o novo usuário ao array
  const novoUsuario = { nome, email, senha };
  usuarios.push(novoUsuario);

  //vai servir para salvar o array atualizado no arquivo JSON
  fs.writeFileSync('usuarios.json', JSON.stringify(usuarios, null, 2));

  res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso!', usuario: novoUsuario });
});





//última linha do código
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
