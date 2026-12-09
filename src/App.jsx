import { useState } from 'react'
import { RefreshCw } from 'lucide-react'
import Busca from './screens/Busca.jsx'
import Resultado from './screens/Resultado.jsx'
import Ecopontos from './screens/Ecopontos.jsx'
import Escala from './screens/Escala.jsx'
import MapaEcopontos from './components/MapaEcopontos.jsx'

export default function App() {
  const [aba, setAba] = useState('lixo')
  const [resultado, setResultado] = useState(null)
  const [filtroMaterial, setFiltroMaterial] = useState('Todos')

  function mostrarResultado(dadosResultado) {
    setResultado(dadosResultado)
    setAba('lixo')
  }

  function irParaHome() {
    setResultado(null)
    setAba('lixo')
  }

  function irParaEcopontosComFiltro(material) {
    setFiltroMaterial(material || 'Todos')
    setAba('ecopontos')
  }

  const abas = [
    { id: 'lixo', rotulo: 'Lixo' },
    { id: 'ecopontos', rotulo: 'Ecopontos' },
    { id: 'escala', rotulo: 'Escala' },
  ]

  return (
    <div className="min-h-screen w-full bg-[#D8E2DC] flex justify-center">
      <div className="w-full max-w-[430px] min-h-screen bg-[#E6ECE8] flex flex-col shadow-[0_0_32px_rgba(20,46,34,0.08)]">
        {/* Header limpo */}
        <header className="bg-[#FAFDFB] border-b border-[#D2DDD6] px-5 py-4 flex items-center">
          <button
            type="button"
            onClick={irParaHome}
            className="inline-flex items-center gap-2.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#15803D] rounded-lg"
          >
            <RefreshCw className="w-6 h-6 text-[#15803D]" strokeWidth={2.3} aria-hidden="true" />
            <span className="text-[21px] font-bold tracking-tight text-[#113D29]">
              Lixo certo
            </span>
          </button>
        </header>

        {/* Navegação Superior Segmentada (Pills) */}
        <nav className="px-4 pt-4 pb-2" aria-label="Navegação principal">
          <div
            className="bg-[#142E22] rounded-full p-1.5 grid grid-cols-3 gap-1"
            role="tablist"
            aria-label="Alternar funcionalidade"
          >
            {abas.map((item) => {
              const ativo = aba === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={ativo}
                  onClick={() => setAba(item.id)}
                  className={`rounded-full py-2.5 px-3 text-sm font-semibold transition-all cursor-pointer ${
                    ativo
                      ? 'bg-[#2D6A4F] text-white shadow-sm'
                      : 'text-[#E6ECE8]/90 hover:text-white'
                  }`}
                >
                  {item.rotulo}
                </button>
              )
            })}
          </div>
        </nav>

        {/* Conteúdo principal */}
        <main className="flex-1 flex flex-col px-4 pt-2 pb-6">
          {aba === 'lixo' && !resultado && <Busca onResultado={mostrarResultado} />}

          {aba === 'lixo' && resultado && (
            <Resultado
              dados={resultado}
              onVoltar={() => setResultado(null)}
              onEcopontos={irParaEcopontosComFiltro}
            />
          )}

          {aba === 'ecopontos' && (
            <Ecopontos
              materialInicial={filtroMaterial}
              onChangeMaterial={setFiltroMaterial}
              renderMapa={(pontos) => <MapaEcopontos pontos={pontos} />}
            />
          )}

          {aba === 'escala' && <Escala />}
        </main>
      </div>
    </div>
  )
}