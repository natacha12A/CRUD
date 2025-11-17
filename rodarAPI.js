const express = require('express');
const cors = require('cors');
const acessaBancoNoServidor = require('./acessaBancoNoServidor');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// 🔥 CREATE
app.post('/filmes', (req, res) => {

    console.log("📩 Dados recebidos do front:", req.body); // <--- ISSO VERIFICA TUDO!

    const { titulo, genero, ano_lancamento, data_locacao } = req.body;

    const sql = `
        INSERT INTO GamesGeovanna 
        (titulo, genero, ano_lancamento, data_locacao) 
        VALUES (?, ?, ?, ?)
    `;

    acessaBancoNoServidor.query(sql,
        [titulo, genero, ano_lancamento, data_locacao],
        (err, results) => {

        if (err) {
            console.error('❌ Erro ao inserir:', err);
            return res.status(500).json({ error: 'Erro ao cadastrar filme' });
        }

        res.status(201).json({ message: 'Game cadastrado!', id: results.insertId });
    });
});

// READ
app.get('/filmes', (req, res) => {
    const sql = 'SELECT * FROM GamesGeovanna';

    acessaBancoNoServidor.query(sql, (err, results) => {
        if (err) {
            console.error('❌ Erro ao buscar filmes:', err);
            return res.status(500).json({ error: 'Erro ao buscar filmes' });
        }
        res.status(200).json(results);
    });
});


// UPDATE

