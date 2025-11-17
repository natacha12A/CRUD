//DELETE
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