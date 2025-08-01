import {Outlet, Link} from "react-router-dom"

function Home() {
  return(
    <div>
      <h1>Planeje sua proxima Aventura</h1>
      <nav> 
        <ul>
        <li><Link to="/">Home</Link></li>
          <li className="navLojaLink"><Link to="/loja">Loja</Link></li>
          <li><Link to="/lancamento">Lançamento</Link></li>
          <li><Link to="/liquidacao">Liquidação</Link></li>
          <li><Link to="/novidades">Novidades</Link></li>
          <li><Link to="/quem-somos">Quem Somos</Link></li>
          <li><Link to="/contato">Contato</Link></li>
          <li><Link to="/carrinho">Carrinho</Link></li>
        </ul>
      </nav>
      

      <Outlet />
      
      
    </div>
  )
}

export default Home;