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