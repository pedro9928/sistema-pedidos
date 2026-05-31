import { useState, useEffect } from 'react'
import api from '../services/api'
import CardPedido from '../components/CardPedido'

const Pedidos = () => {
    const [pedidos, setPedidos] = useState([])

    const recarregar = async () => {
        const resposta = await api.get('/pedidos')
        setPedidos(resposta.data)
    }

    useEffect(() => {
        const buscar = async () => {
            const resposta = await api.get('/pedidos')
            setPedidos(resposta.data)
        }
        buscar()
    }, [])

    return (
        <div className='min-h-screen bg-gray-100 p-8'>
            <h1 className='text-3xl font-bold text-gray-800 mb-6'>Pedidos</h1>
            <div className='grid grid-cols-1 gap-4'>
                {pedidos.map((pedido) => (
                    <CardPedido key={pedido.id} pedido={pedido} recarregar={recarregar}/>
                ))}
            </div>
        </div>
    )
}

export default Pedidos