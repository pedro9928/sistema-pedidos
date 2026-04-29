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
        <div>
            <h1>Pedidos</h1>
            {pedidos.map((pedido) => (
                <CardPedido key={pedido.id} pedido={pedido} recarregar={recarregar}/>
            ))}
        </div>
    )
}

export default Pedidos