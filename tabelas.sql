USE api_crud;

CREATE TABLE IF NOT EXISTS GamesGeovanna (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(100) NOT NULL,
    genero VARCHAR(50),
    ano_lancamento INT,
    data_locacao DATE
);



SELECT * FROM GamesGeovanna ;


