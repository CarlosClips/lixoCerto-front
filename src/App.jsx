import { useState } from 'react'
import Busca from './screens/Busca.jsx'
import Resultado from './screens/Resultado.jsx'
import Ecopontos from './screens/Ecopontos.jsx'
import HorariosColeta from './screens/HorariosColeta.jsx'
import DicasReciclagem from './screens/DicasReciclagem.jsx'
import MenuLateral from './components/MenuLateral.jsx'
import { LINK_SERVICOS_URBANOS_CANOAS } from './constants.js'
import MapaEcopontos from './components/MapaEcopontos.jsx'

export default function App() {
  const [tela, setTela] = useState('busca')
  const [resultado, setResultado] = useState(null)
  const [menuAberto, setMenuAberto] = useState(false)

  function mostrarResultado(r) {
    setResultado(r)
    setTela('resultado')
  }

  function abrirTela(novaTela) {
    setTela(novaTela)
    setMenuAberto(false)
  }

  const modoLixoAtivo = tela === 'busca' || tela === 'resultado'
  const modoEcopontosAtivo = tela === 'ecopontos'

  return (
    <div className="shell">
      <div className="app">
        <header className="topo">
          <button
            type="button"
            className="marca"
            onClick={() => abrirTela('busca')}
          >
            <svg
              className="marca-icone"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M17.5 8.5A6.5 6.5 0 0 0 6.8 6.8M6.5 15.5a6.5 6.5 0 0 0 10.7 1.7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M18 4.8v3.9h-3.9M6 19.2v-3.9h3.9"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Lixo certo</span>
          </button>

          <button
            type="button"
            className="botao-menu"
            onClick={() => setMenuAberto(true)}
            aria-label="Abrir menu"
            aria-expanded={menuAberto}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </header>

        <div className="seletor-barra" role="tablist" aria-label="Alternar funcionalidade">
          <div className="seletor-trilho">
            <button
              type="button"
              role="tab"
              aria-selected={modoLixoAtivo}
              className={`seletor-opcao ${modoLixoAtivo ? 'ativo' : ''}`}
              onClick={() => abrirTela('busca')}
            >
              Lixo
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={modoEcopontosAtivo}
              className={`seletor-opcao ${modoEcopontosAtivo ? 'ativo' : ''}`}
              onClick={() => abrirTela('ecopontos')}
            >
              Ecopontos
            </button>
          </div>
        </div>

        <main className="conteudo">
          {tela === 'busca' && <Busca onResultado={mostrarResultado} />}
          {tela === 'resultado' && resultado && (
            <Resultado
              dados={resultado}
              onVoltar={() => setTela('busca')}
              onEcopontos={() => setTela('ecopontos')}
            />
          )}
          {tela === 'ecopontos' && (
            <Ecopontos
              onVoltar={() => setTela(resultado ? 'resultado' : 'busca')}
              renderMapa={(pontos) => <MapaEcopontos pontos={pontos} />}
            />
          )}
          {tela === 'horarios' && (
            <HorariosColeta onVoltar={() => setTela('busca')} />
          )}
          {tela === 'dicas' && (
            <DicasReciclagem onVoltar={() => setTela('busca')} />
          )}
        </main>

        <footer className="rodape">
          <a
            href={LINK_SERVICOS_URBANOS_CANOAS}
            target="_blank"
            rel="noreferrer"
          >
            Informações gerais sobre os serviços de coleta de lixo em Canoas
          </a>
        </footer>
      </div>

      <MenuLateral
        aberto={menuAberto}
        onFechar={() => setMenuAberto(false)}
        onSelecionarTela={abrirTela}
      />
    </div>
  )
}
