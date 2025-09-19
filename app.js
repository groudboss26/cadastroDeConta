const express = require('express');
//const bodyParser = require('body-parser')
const path = require('path')

const app = express();
const port = 3000;

//middLawares

app.use(express.urlencoded({extended: true}));
app.use(express.json());

// arquivo statido (public).
app.use(express.static(path.join(__dirname,'public')));


// Rotas.

const userRoutes = require('./route/user');
app.use('/user',userRoutes);

//servidor.

app.listen(port,() => {
    console.log(`http://localhost:${port}`)
})