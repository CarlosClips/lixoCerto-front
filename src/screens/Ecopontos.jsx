import { useEffect, useMemo, useState } from 'react'
import { Clock, ExternalLink, Filter, Loader2, MapPin } from 'lucide-react'
import { listarEcopontos } from '../api.js'
import { MATERIAIS_ECOPONTO } from '../constants.js'

function linkMapa(p) {
  const destino =
    p.latitude != null && p.longitude != null
      ? `${p.latitude},${p.longitude}`
      : `${p.rua}, ${p.num}, ${p.bairro}, ${p.cidade || 'Canoas'} RS`
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destino)}`
}

function normalizar(str) {
  return (str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

function extrairHorario(descricao) {
  if (!descricao) return { resumo: '', horario: '' }
  const marcador = /HORÁRIO DE FUNCIONAMENTO:\s*/i
  const partes = descricao.split(marcador)
  if (partes.length > 1) {
    return { resumo: partes[0].trim(), horario: partes[1].trim() }
  }
  return { resumo: descricao, horario: '' }
}

function ecopontoAceitaMaterial(ponto, material) {
  if (!material || material === 'Todos') return true
  const alvo = normalizar(material)

  if (Array.isArray(ponto.materiaisAceitos) && ponto.materiaisAceitos.length > 0) {
    return ponto.materiaisAceitos.some((m) => normalizar(m).includes(alvo) || alvo.includes(normalizar(m)))
  }

  const texto = normalizar(`${ponto.nome} ${ponto.descricao}`)
  if (alvo.includes('metais') || alvo.includes('metal')) {
    return texto.includes('metal') || texto.includes('lata') || texto.includes('reciclav')
  }
  if (alvo.includes('plastico') || alvo.includes('papel') || alvo.includes('vidro')) {
    return texto.includes(alvo) || texto.includes('reciclav')
  }
  if (alvo.includes('organico')) {
    return texto.includes('organic') || texto.includes('poda')
  }
  return texto.includes(alvo)
}

/**
 * Tela de Ecopontos de Canoas-RS com filtro por material e suporte a renderMapa futuro.
 */
export default function Ecopontos({
  materialInicial = 'Todos',
  onChangeMaterial,
  renderMapa,
}) {
  const [pontos, setPontos] = useState([])
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [materialFiltro, setMaterialFiltro] = useState(materialInicial || 'Todos')

  useEffect(() => {
    setMaterialFiltro(materialInicial || 'Todos')
  }, [materialInicial])

  useEffect(() => {
    listarEcopontos()
      .then(setPontos)
      .catch((e) => setErro(e.message || 'Não foi possível carregar os ecopontos.'))
      .finally(() => setCarregando(false))
  }, [])

  function selecionarMaterial(material) {
    setMaterialFiltro(material)
    onChangeMaterial?.(material)
  }

  const pontosFiltrados = useMemo(() => {
    return pontos.filter((p) => ecopontoAceitaMaterial(p, materialFiltro))
  }, [pontos, materialFiltro])

  return (
    <section className="flex-1 flex flex-col gap-4 pt-1" aria-label="Ecopontos de Canoas">
      {/* Cabeçalho e filtros por material */}
      <div className="bg-[#FAFDFB] border border-[#D2DDD6] rounded-[20px] p-4 shadow-xs">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h1 className="text-lg font-bold text-[#113D29] m-0">Ecopontos em Canoas</h1>
            <p className="text-xs text-[#4A6356] mt-0.5 mb-0">
              Locais de entrega voluntária para descarte correto.
            </p>
          </div>
          {materialFiltro !== 'Todos' && (
            <button
              type="button"
              onClick={() => selecionarMaterial('Todos')}
              className="text-xs font-semibold text-[#15803D] hover:underline shrink-0 cursor-pointer"
            >
              Limpar filtro
            </button>
          )}
        </div>

        <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#4A6356] mb-2">
          <Filter className="w-3.5 h-3.5 text-[#2D6A4F]" aria-hidden="true" />
          <span>Filtrar por material:</span>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar ecopontos por material">
          {MATERIAIS_ECOPONTO.map((mat) => {
            const ativo = materialFiltro === mat
            return (
              <button
                key={mat}
                type="button"
                onClick={() => selecionarMaterial(mat)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  ativo
                    ? 'bg-[#142E22] text-white'
                    : 'bg-[#F4F7F5] text-[#142E22] border border-[#D2DDD6] hover:bg-[#E6ECE8]'
                }`}
              >
                {mat}
              </button>
            )
          })}
        </div>
      </div>

      {/* Slot opcional de mapa futuro */}
      {typeof renderMapa === 'function' && (
        <div data-mapa-container="ecopontos">{renderMapa(pontosFiltrados)}</div>
      )}

      {carregando && (
        <div className="bg-[#FAFDFB] border border-[#D2DDD6] rounded-[20px] p-6 flex items-center justify-center gap-2 text-sm text-[#4A6356]">
          <Loader2 className="w-4 h-4 animate-spin text-[#15803D]" aria-hidden="true" />
          <span>Carregando ecopontos...</span>
        </div>
      )}

      {erro && (
        <p
          className="text-sm text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-2xl px-4 py-3"
          role="alert"
        >
          {erro}
        </p>
      )}

      {!carregando && !erro && pontosFiltrados.length === 0 && (
        <div className="bg-[#FAFDFB] border border-[#D2DDD6] rounded-[20px] p-5 text-center">
          <p className="text-sm text-[#4A6356] m-0">
            Nenhum ecoponto encontrado para <strong>{materialFiltro}</strong>.
          </p>
          <button
            type="button"
            onClick={() => selecionarMaterial('Todos')}
            className="mt-3 rounded-full bg-[#142E22] text-white text-xs font-semibold px-4 py-2 cursor-pointer"
          >
            Mostrar todos os ecopontos
          </button>
        </div>
      )}

      <div className="flex flex-col gap-3">
        {pontosFiltrados.map((p) => {
          const inativo = p.status && p.status.toUpperCase() === 'INATIVO'
          const { resumo, horario } = extrairHorario(p.descricao)

          return (
            <article
              key={p.id}
              className="bg-[#FAFDFB] border border-[#D2DDD6] rounded-[20px] p-4 shadow-xs flex flex-col gap-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-[#113D29] m-0 leading-snug">
                    {p.nome}
                  </h2>
                  {p.bairro && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#4A6356] mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                      Bairro {p.bairro}
                    </span>
                  )}
                </div>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    inativo
                      ? 'bg-[#F4F4F5] text-[#52525B]'
                      : 'bg-[#DCFCE7] text-[#15803D]'
                  }`}
                >
                  {inativo ? 'Inativo' : 'Ativo'}
                </span>
              </div>

              <p className="text-sm text-[#142E22] m-0">
                {p.rua}
                {p.num != null && `, ${p.num}`}
                {p.cep && ` · CEP ${p.cep}`}
              </p>

              {resumo && <p className="text-xs text-[#4A6356] leading-relaxed m-0">{resumo}</p>}

              {horario && (
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#15803D] bg-[#F4F7F5] rounded-xl px-3 py-2">
                  <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{horario}</span>
                </div>
              )}

              {Array.isArray(p.materiaisAceitos) && p.materiaisAceitos.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {p.materiaisAceitos.map((mat) => {
                    const destacado =
                      materialFiltro !== 'Todos' &&
                      normalizar(mat) === normalizar(materialFiltro)
                    return (
                      <span
                        key={mat}
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          destacado
                            ? 'bg-[#2D6A4F] text-white'
                            : 'bg-[#F4F7F5] text-[#4A6356] border border-[#D2DDD6]'
                        }`}
                      >
                        {mat}
                      </span>
                    )
                  })}
                </div>
              )}

              <a
                href={linkMapa(p)}
                target="_blank"
                rel="noreferrer"
                className="mt-1 w-full rounded-full bg-[#142E22] hover:bg-[#1B4332] text-white text-xs font-semibold py-2.5 px-4 inline-flex items-center justify-center gap-1.5 transition"
              >
                <span>Ver no Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#22C55E]" aria-hidden="true" />
              </a>
            </article>
          )
        })}
      </div>
    </section>
  )
}
