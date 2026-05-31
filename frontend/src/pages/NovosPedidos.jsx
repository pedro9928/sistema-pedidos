import { useState } from 'react'
import api from '../services/api'

const NovosPedidos = () => {
    const [titulo, setTitulo] = useState('')
    const [descricao, setDescricao] = useState('')
    const [prioridade, setPrioridade] = useState('baixa')
    const [Criado_Por, setCriado_Por] = useState('')

    const handleSubmit = async () => {
        try{
            await api.post('/pedidos', { titulo, descricao, prioridade, criado_por: parseInt(Criado_Por) })
        } catch (error) {
            console.log("Erro ao criar o pedido", error)
        }
    }

    return (
        <div className='min-h-screen bg-gray-100 p-8'>
            <h1 className='text-3xl font-bold text-gray-800 mb-6'>Novos Pedidos</h1>
            <div className='bg-white rounded-lg shadow p-6 max-w-lg mx-auto'>
                <input
                    className='w-full border rounded-lg px-3 py-2 mb-4'
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)} 
                    placeholder="Titulo"
                />
                <textarea 
                    className='w-full border rounded-lg px-3 py-2 mb-4'
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                    placeholder="Descrição" 
                />
                <select className='w-full border rounded-lg px-3 py-2 mb-4' value={prioridade} onChange={(e) => setPrioridade(e.target.value)}>
                <option value="baixa">Baixa</option>
                    <option value="media">Média</option>
                    <option value="alta">Alta</option>
                    <option value="urgente">Urgente</option>
                </select>
                <input 
                    className='w-full border rounded-lg px-3 py-2 mb-4'
                    value={Criado_Por}
                    onChange={(e) => setCriado_Por(e.target.value)} 
                    placeholder="Criado por"
                />
                <button className='bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 w-full' onClick={handleSubmit}>Criar Pedido</button>
            </div>
        </div>
    )
}

export default NovosPedidos