// importando o pool
const pool = require('../db')

//declarando as função async
const criarPedido  = async (titulo, descricao, prioridade, criado_por) => {
    const resultado = await pool.query(
        'INSERT INTO pedidos (titulo, descricao, prioridade, criado_por) VALUES ($1, $2, $3, $4) RETURNING *',
        [titulo, descricao, prioridade, criado_por]
    )
    return resultado.rows[0]
}

const buscarPedidoPorId = async (id) => {
    const resultado = await pool.query(
        'SELECT * from pedidos WHERE id = $1',
        [id]
    )
    return resultado.rows[0]
}

const listarPedidos = async (/*filtros*/) => {
    const resultado = await pool.query(
        'SELECT * from pedidos',
    )
    return resultado.rows
}

const atualizarPedido  = async (id, status, prioridade) => {
    const resultado = await pool.query(
        'UPDATE pedidos SET status = $1, prioridade = $2 WHERE id = $3 RETURNING *',
        [status, prioridade, id]
    )
    return resultado.rows[0]
}

const cancelarPedido  = async (id) => {
    const resultado = await pool.query(
        "UPDATE pedidos SET status = 'cancelado' WHERE id = $1 RETURNING *",
        [id]
    )
    return resultado.rows[0]
}

module.exports = {criarPedido, buscarPedidoPorId, listarPedidos, atualizarPedido, cancelarPedido}