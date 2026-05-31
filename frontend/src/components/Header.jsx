const Header = () => {
    return (
        <nav className=" bg-gray-900 text-white px-8 py-4 flex items-center justify-between">
            <h1 className="text-xl font-bold">Sistema de pedidos</h1>
            <div className="flex gap-4">
                <a className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600" href="/">Pedidos</a>
                <a className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600" href="/novos">Criar pedidos</a>
            </div>
        </nav>
    )
}

export default Header