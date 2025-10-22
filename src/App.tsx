import { useState } from 'react'
import './App.css'

function App() {
  const [contador, setContador] = useState(0);
  const mensagemSucesso = "Você conseguiu!";
  const mensagemErro = "Tente novamente!";

  return (
    <>
      <h1>React State | Contador</h1>
      <div className="card">
        <h1>Valor atual: {contador}</h1>
      </div>
      <div>      
      <button onClick={() => setContador(contador + 3)}>Aumentar</button>
      <button onClick={() => setContador(contador - 2)}>Diminuir</button>
    </div>

    <div>
      {contador===19? <h3>{mensagemSucesso}</h3> : <h3>{mensagemErro}</h3>}
    </div>
    </>
  )
}

export default App
