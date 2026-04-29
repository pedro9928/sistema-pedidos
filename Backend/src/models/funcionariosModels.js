//importando o Pool
const pool = require('../db')

//declarando as função async
const listarFuncionarios = async () => {
    const resultado = await pool.query('SELECT * FROM funcionarios')
    return resultado.rows
}

const criarFuncionario = async (nome, email) => {
    const resultado = await pool.query(
        'INSERT INTO funcionarios (nome, email) VALUES ($1, $2) RETURNING *',
        [nome, email]
    )
    return resultado.rows[0]
}

module.exports = { criarFuncionario, listarFuncionarios}