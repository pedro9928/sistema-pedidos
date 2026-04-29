import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Header from './components/Header'
import Pedidos from './pages/Pedidos'
import NovosPedidos from './pages/NovosPedidos'

const App = () => {
    return (
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/" element={<Pedidos />} />
                <Route path="/novos" element={<NovosPedidos />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App