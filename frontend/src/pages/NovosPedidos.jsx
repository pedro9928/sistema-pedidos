import { useState } from 'react'
import api from '../services/api'

const NovosPedidos = () => {
    const [titulo, setTitulo] = useState('')
    const [descricao, setDescricao] = useState('')
    const [prioridade, setPrioridade] = useState('baixa')
    const [Criado_Por, setCriado_Por] = useState('')

    const handleSubmit = async () => {
        try{
            await api.post('/pedidos', { titulo, descricao, prioridade, criado_por: Criado_Por })
        } catch (error) {
            console.log("Erro ao criar o pedido", error)
        }
    }

    return (
        <div><h1>Novos Pedidos</h1>
        <input 
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)} 
            placeholder="Titulo"
        />
        <textarea 
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Descrição" 
        />
        <select value={prioridade} onChange={(e) => setPrioridade(e.target.value)}>
            <option value="baixa">Baixa</option>
            <option value="media">Média</option>
            <option value="alta">Alta</option>
            <option value="urgente">Urgente</option>
        </select>
        <input 
            value={Criado_Por}
            onChange={(e) => setCriado_Por(e.target.value)} 
            placeholder="Criado por"
        />
        <button onClick={handleSubmit}>Criar Pedido</button>
        </div>
    )
}

export default NovosPedidos