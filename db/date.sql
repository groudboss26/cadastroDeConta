CREATE DATABASE registro;
CREATE TABLE registro_dados(
id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
usuario VARCHAR(100),
senha VARCHAR (100),
nome_aplicativo VARCHAR(100),
assinatura_eletronica VARCHAR(100)
);

SELECT * FROM registro_dados;