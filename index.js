// 1. IMPORTAÇÕES E CONFIGURAÇÃO INICIAL
const express = require("express");
const app = express();
const port = 3000;

// Middleware para "ensinar" o Express a ler e interpretar JSON no corpo das requisições
app.use(express.json());

// 2. "BANCO DE DADOS" EM MEMÓRIA E CONTADOR DE ID
let proximoId = 4; // Começa em 4 porque já temos 3 eventos
let eventos = [
  {
    id: 1,
    titulo: "Palestra de Node.js",
    data: "2025-10-15",
    descricao: "Uma palestra sobre o ecossistema Node.js.",
  },
  {
    id: 2,
    titulo: "Workshop de React",
    data: "2025-11-05",
    descricao: "Workshop prático sobre hooks no React.",
  },
  {
    id: 3,
    titulo: "Reunião de Projeto",
    data: "2025-10-15",
    descricao: "Alinhamento semanal da equipe.",
  },
];

// 3. DEFINIÇÃO DAS ROTAS (ENDPOINTS)

// --- ENDPOINTS ESSENCIAIS (CRUD) ---

// ii. GET /eventos - Lista todos os eventos.
app.get("/eventos", (req, res) => {
  res.status(200).json(eventos);
});

//DESAFIO
app.get("/eventos/buscar", (req, res) => {
  // Acessa o query parameter 'data' da requisição
  const { data } = req.query;

  // Se o query parameter 'data' não for fornecido, retorna todos os eventos
  if (!data) {
    return res
      .status(400)
      .json({ mensagem: 'O parâmetro de busca "data" é obrigatório.' });
  }

  // Filtra o array de eventos
  const eventosFiltrados = eventos.filter((evento) => {
    // Compara a data do evento com a data fornecida no query parameter
    return evento.data === data;
  });

  // Retorna os eventos filtrados como resposta em formato JSON
  res.status(200).json(eventosFiltrados);
});

// iii. GET /eventos/:id - Busca um evento específico por ID.
app.get("/eventos/:id", (req, res) => {
  // O ID vem como string da URL, então convertemos para número.
  const id = parseInt(req.params.id);
  const evento = eventos.find((e) => e.id === id);

  if (evento) {
    res.status(200).json(evento);
  } else {
    // Se não encontrar o evento, retorna 404 Not Found.
    res.status(404).json({ mensagem: "Evento não encontrado." });
  }
});

// i. POST /eventos - Cria um novo evento.
app.post("/eventos", (req, res) => {
  // Pega os dados do corpo da requisição.
  const { titulo, data, descricao } = req.body;

  // Cria o novo objeto de evento.
  const novoEvento = {
    id: proximoId++,
    titulo: titulo,
    data: data,
    descricao: descricao,
  };

  eventos.push(novoEvento);

  // Retorna o objeto criado com o status 201 Created.
  res.status(201).json(novoEvento);
});

// iv. PUT /eventos/:id - Atualiza um evento por ID.
app.put("/eventos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  // findIndex é melhor para atualização, pois precisamos da posição no array.
  const index = eventos.findIndex((e) => e.id === id);

  if (index === -1) {
    // Se o índice for -1, o evento não existe.
    res
      .status(404)
      .json({ mensagem: "Evento não encontrado para atualização." });
  } else {
    // Cria o objeto atualizado mantendo o mesmo ID.
    const eventoAtualizado = {
      id: id,
      titulo: req.body.titulo,
      data: req.body.data,
      descricao: req.body.descricao,
    };

    // Substitui o evento antigo pelo novo no array.
    eventos[index] = eventoAtualizado;

    res.status(200).json(eventoAtualizado);
  }
});

// v. DELETE /eventos/:id - Deleta um evento por ID.
app.delete("/eventos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = eventos.findIndex((e) => e.id === id);

  if (index === -1) {
    res.status(404).json({ mensagem: "Evento não encontrado para exclusão." });
  } else {
    // Remove o evento do array usando splice.
    eventos.splice(index, 1);
    // Retorna status 204 No Content, que não envia corpo na resposta.
    res.status(204).send();
  }
});

// 4. INICIALIZAÇÃO DO SERVIDOR
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
