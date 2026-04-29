//Importando as bibliotecas
require('dotenv').config();
const {Pool} = require('pg');

//Crianco o pool
const pool = new Pool({
    host:process.env.DB_HOST,
    port:process.env.DB_PORT,
    database:process.env.DB_NAME,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD
})

//Exportando o pool
module.exports = pool;