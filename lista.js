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
                            <button class="btn-edit" onclick="editarFilme(${game.id}, '${game.titulo}', '${game.genero}', '${game.ano_lancamento}', '${game.data_locacao}')">Editar</button>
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


function editarFilme(id, titulo, genero, ano, data) {
    document.getElementById('form-edicao').style.display = 'block';
    
    document.getElementById('edit-id').value = id;
    document.getElementById('edit-titulo').value = titulo;
    document.getElementById('edit-genero').value = genero;
    document.getElementById('edit-ano').value = ano;
    
    if (data && data !== "null") {
        document.getElementById('edit-data').value = data.split("T")[0];
    } else {
        document.getElementById('edit-data').value = "";
    }
}

async function salvarEdicao() {
    const id = document.getElementById('edit-id').value;

    const titulo = document.getElementById('edit-titulo').value;
    const genero = document.getElementById('edit-genero').value;
    const ano_lancamento = document.getElementById('edit-ano').value;
    const data_locacao = document.getElementById('edit-data').value;

    const response = await fetch(`http://localhost:3000/filmes/${id}`, {
        method: 'PUT',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ titulo, genero, ano_lancamento, data_locacao })
    });

    const result = await response.json();

    if (response.ok) {
        alert("Game atualizado com sucesso!");
        listarFilmes();
        document.getElementById('form-edicao').style.display = 'none';
    } else {
        alert("Erro ao atualizar: " + result.error);
    }
}
