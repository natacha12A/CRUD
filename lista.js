async function listarFilmes() {
    const resultadoDiv = document.getElementById('resultado-lista');
    resultadoDiv.innerHTML = '<p>Carregando...</p>';

    try {
        const buscaNoBancoDeDados = await fetch('http://localhost:3000/filmes');
        
        if (!buscaNoBancoDeDados.ok) {
            throw new Error('Falha ao buscar dados do servidor');
        }

        const respostaObtida = await buscaNoBancoDeDados.json();

        if (respostaObtida.length === 0) {
            resultadoDiv.innerHTML = '<p>Nenhum Jogo cadastrado, volte ao início.</p>';
            return;
        }

        let html = '<table>';
        html += '<thead><tr><th>ID</th><th>Título</th><th>Gênero</th><th>Ano</th><th>Data de locação</th><th>Ação</th></tr></thead>';
        html += '<tbody>';

        respostaObtida.forEach(game => {
            html += `<tr>
                        <td>${game.id}</td>
                        <td>${game.titulo}</td>
                        <td>${game.genero || ''}</td>
                        <td>${game.ano_lancamento || ''}</td>
                        <td>${game.data_locacao ? new Date(game.data_locacao).toLocaleDateString() : ''}</td>
                        <td>
                            <button class="btn-delete" onclick="apagarFilme(${game.id})">Apagar</button>
                        </td>
                     </tr>`;
        });

    

        

        html += '</tbody></table>';
        resultadoDiv.innerHTML = html;

    } catch (error) {
        resultadoDiv.innerHTML = `<p class="message error">Erro ao carregar lista: ${error.message}</p>`;
    }
}

async function apagarFilme(id) {
    if (!confirm('Tem certeza que deseja apagar este jogo?')) {
        return; 
    }

    try {
        const response = await fetch(`http://localhost:3000/filmes/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (response.ok) {
            alert('Game apagado com sucesso!');
            listarFilmes(); 
        } else {
            throw new Error(data.message || 'Erro ao apagar Game');
        }

    } catch (error) {
        alert(error.message);
    }
}
