const { listarFuncionarios, criarFuncionario } = require('../models/funcionariosModels')

const criar = async (req, res) => {
    try {
        const { nome, email } = req.body
        const funcionario = await criarFuncionario(nome, email)
        res.status(201).json(funcionario)
    } catch (erro) {
        res.status(500).json({ erro: erro.message })
    }
}

const listar = async (req, res) => {
    try {
        const funcionario = await listarFuncionarios()
        res.status(200).json(funcionario)
    }catch (erro) {
        res.status(500).json({ erro: erro.message })
    }
}


module.exports = {listar, criar}