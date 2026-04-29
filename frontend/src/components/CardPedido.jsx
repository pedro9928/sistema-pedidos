import api from '../services/api'
import { useState } from 'react'

const CardPedido = ({pedido, recarregar}) => {
    const [editando, setEditando] = useState(false)
    const [novoStatus, setNovoStatus] = useState('aberto')

    const handleCancel = async () => {
        try {
            const resultado = await api.delete(`/pedidos/${pedido.id}`)
            recarregar()
            return resultado
        } catch (error) {
            return console.error("Action failed", error);
        }
         
    }

    const handleRefresh = async () => {
        setEditando(true)
    } 

    const handleConfirm = async () => {
        try {
            await api.put(`/pedidos/${pedido.id}`, { status: novoStatus, prioridade: pedido.prioridade })
            setEditando(false)
            recarregar()
        } catch (error) {
            console.error("Action failed", error)
        }
    }
    

    return (
        <div>
            <p>{pedido.titulo}</p>
            <p>{pedido.descricao}</p>
            <p>{pedido.status}</p>
            <p>{pedido.prioridade}</p>
            <button onClick={handleRefresh}>Refresh</button>
            <button onClick={handleCancel}>Delete</button>

            {editando && (
                <div>
                    <select value={novoStatus} onChange={(e) => setNovoStatus(e.target.value)}>
                        <option value="aberto">Aberto</option>
                        <option value="em_andamento">Em andamento</option>
                        <option value="revisando">Revisando</option>
                        <option value="concluido">Concluído</option>
                    </select>
                    <button onClick={handleConfirm}>Confirmar</button>
                </div>
            )}
        </div>
    )
}

export default CardPedido 