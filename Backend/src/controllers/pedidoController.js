const { criarPedido, buscarPedidoPorId, listarPedidos, atualizarPedido, cancelarPedido} = require('../models/pedidosModel')

const criar = async (req, res) => {
    try {
        const { titulo, descricao, prioridade } = req.body
        const criado_por = parseInt(req.body.criado_por)
        console.log(req.body)
        const pedido = await criarPedido(titulo, descricao, prioridade, criado_por)
        res.status(201).json(pedido)
    } catch (erro) {
        res.status(500).json({ erro: erro.message })
    }
}

const buscar = async (req, res) => {
    try {
        const { id } = req.params
        const pedido = await buscarPedidoPorId(id)
        res.status(200).json(pedido)
    } catch (erro) {
        res.status(500).json({ erro: erro.message })
    }
}

const listar = async (req, res) => {
    try {
        const pedido = await listarPedidos()
        res.status(200).json(pedido)
    } catch (erro) {
        res.status(500).json({ erro: erro.message })
    }
}

const atualizar = async (req, res) => {
    try {
        const {id} = req.params
        const { status, prioridade } = req.body
        const pedido = await atualizarPedido(id, status, prioridade)
        res.status(200).json(pedido)
    } catch (erro) {
        res.status(500).json({ erro: erro.message })
    }
}

const cancelar = async (req, res) => {
    try {
        const { id } = req.params
        const pedido = await cancelarPedido(id)
        res.status(200).json(pedido)
    } catch (erro) {
        res.status(500).json({ erro: erro.message })
    }
}

module.exports = {criar, buscar, listar, atualizar, cancelar}