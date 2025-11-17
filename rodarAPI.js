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

// 🔥 READ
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

// 🔥 DELETE
app.delete('/filmes/:id', (req, res) => {
    const { id } = req.params;

    const sql = 'DELETE FROM GamesGeovanna WHERE id = ?';

    acessaBancoNoServidor.query(sql, [id], (err, results) => {
        if (err) {
            console.error('❌ Erro ao apagar filme:', err);
            return res.status(500).json({ error: 'Erro ao apagar filme' });
        }

        if (results.affectedRows === 0) {
            return res.status(404).json({ message: 'Filme não encontrado' });
        }

        res.status(200).json({ message: 'Game apagado com sucesso!' });
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});

// 🔥 UPDATE
app.put('/filmes/:id', (req, res) => {
    const { id } = req.params;
    const { titulo, genero, ano_lancamento, data_locacao } = req.body;

    const sql = `
        UPDATE GamesGeovanna 
        SET titulo = ?, genero = ?, ano_lancamento = ?, data_locacao = ?
        WHERE id = ?
    `;

    acessaBancoNoServidor.query(
        sql,
        [titulo, genero, ano_lancamento, data_locacao, id],
        (err, results) => {

        if (err) {
            console.error('Erro ao atualizar:', err);
            return res.status(500).json({ error: 'Erro ao atualizar game' });
        }

        if (results.affectedRows === 0) {
            return res.status(404).json({ message: 'Game não encontrado' });
        }

        res.status(200).json({ message: 'Game atualizado com sucesso!' });
    });
});
