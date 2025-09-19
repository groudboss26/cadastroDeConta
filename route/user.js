const express = require('express');
const router = express.Router();
const conn = require('../db/conn');

// rota para cadastrar.

router.post('/cadastrar',(req,res) =>{
    const {usuario,senha,nome_aplicativo,assinatura_eletronica} = req.body

    if (!usuario || !senha || !nome_aplicativo || !assinatura_eletronica) {
    return res.status(400).json({ erro: 'Todos os campos são obrigatórios!' });
}

    
    const sql = 'INSERT INTO registro_dados (usuario,senha,nome_aplicativo,assinatura_eletronica) VALUES (?,?,?,?)';

    conn.query(sql,[usuario,senha,nome_aplicativo,assinatura_eletronica],(err,result)=>{
        if(err){
            console.error('Erro ao inserir:',err);
            return res.status(500).json({erro: 'Erro no servidor'})
        }
        res.json({mensagem : 'Dados cadastrado com sucesso!'});
    })
})

router.get('/recuperar',(req,res) =>{
    const sql = 'SELECT * FROM registro_dados';
    conn.query(sql,(err,result) =>{
        if(err){
           return res.status(500).json({error: err.mensagem}) 
        };
        res.json(result)
    })
})

module.exports = router;