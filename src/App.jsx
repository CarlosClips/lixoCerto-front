import { useState } from 'react'
import Busca from './screens/Busca.jsx'
import Resultado from './screens/Resultado.jsx'
import Ecopontos from './screens/Ecopontos.jsx'

export default function App() {
  const [tela, setTela] = useState('busca')
  const [resultado, setResultado] = useState(null)

  function mostrarResultado(r) {
    setResultado(r)
    setTela('resultado')
  }

  return (
    <main className="app">
      <header className="topo">
        <button className="marca" onClick={() => setTela('busca')}>
          LixoCerto
        </button>
      </header>

      {tela === 'busca' && <Busca onResultado={mostrarResultado} />}
      {tela === 'resultado' && (
        <Resultado
          dados={resultado}
          onVoltar={() => setTela('busca')}
          onEcopontos={() => setTela('ecopontos')}
        />
      )}
      {tela === 'ecopontos' && <Ecopontos onVoltar={() => setTela('resultado')} />}

      <footer className="rodape">
        <a
          href="https://www.canoas.rs.gov.br"
          target="_blank"
          rel="noreferrer"
        >
          Site da Prefeitura de Canoas
        </a>
      </footer>
    </main>
  )
}
