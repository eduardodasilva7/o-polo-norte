import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from './pages/Home/Home'
import Loja from './pages/loja/Loja'
import Carrinho from './pages/carrinho/Carrinho'
import Contato from './pages/contato/Contato'
import Lancamento from './pages/lancamentos/Lancamento'
import Liquidacao from './pages/liquidacao/Liquidacao'
import Novidades from './pages/novidades/Novidades'
import QuemSomos from './pages/somos/QuemSomos'

function App() {
  return (


    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}>
          <Route path="loja" element={<Loja />}/>
          <Route path="lancamento" element={<Lancamento />}/>
          <Route path="liquidacao" element={<Liquidacao />}/>
          <Route path="novidades" element={<Novidades />}/>
          <Route path="quem-somos" element={<QuemSomos />}/>
          <Route path="contato" element={<Contato />}/>
          <Route path="carrinho" element={<Carrinho />}/>
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App

/*




*/