const mysql = require('mysql2')

const conn = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'Guilherme244@',
    database:'registro'
});

conn.connect((err) =>{
    if(err){
        console.error('Erro ao conectar no banco de dados',err);
        return;
    }

    console.log('Conectado ao MySql!!')
});

module.exports = conn;