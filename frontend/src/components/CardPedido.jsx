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
        <div className='bg-white rounded-lg shadow p-6'>
            <p className='text-xl font-bold text-gray-800 mb-2'>{pedido.titulo}</p>
            <p className='text-gray-600 text-sm mb-1'>{pedido.descricao}</p>
            <p className='text-gray-600 text-sm mb-1'>{pedido.status}</p>
            <p className='text-gray-600 text-sm mb-1'>{pedido.prioridade}</p>
            <button onClick={handleRefresh} className='bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 mr-2'>Refresh</button>
            <button onClick={handleCancel} className='bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600'>Delete</button>

            {editando && (
                <div className="flex gap-2 mt-4 items-center">
                    <select className ='border rounded-lg px-3 py-2' value={novoStatus} onChange={(e) => setNovoStatus(e.target.value)}>
                        <option value="aberto">Aberto</option>
                        <option value="em_andamento">Em andamento</option>
                        <option value="revisando">Revisando</option>
                        <option value="concluido">Concluído</option>
                    </select>
                    <button onClick={handleConfirm} className='bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600'>Confirmar</button>
                </div>
            )}
        </div>
    )
}

export default CardPedido 