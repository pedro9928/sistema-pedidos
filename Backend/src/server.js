//Importando o express, rotas e criando a aplicação
require('dotenv').config()
const express = require('express')
const funcionarioRoutes = require('./routes/funcionarioRoutes')
const pedidosRoutes = require('./routes/pedidoRoutes')
const app = express()
const cors = require('cors')

//Configurando o middleware de JSON e cors
app.use(cors())
app.use(express.json())

//resgistrando as rotas
app.use('/funcionario', funcionarioRoutes)
app.use('/pedidos', pedidosRoutes)

//Definindo a porta lendo o .env
const PORT = process.env.PORT

//Iniciando o server com um callback no log
app.listen( PORT, () => {
    console.log("Servidor ON!!")
})