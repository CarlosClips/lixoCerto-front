import { useState } from 'react'
import { ArrowLeft, ChevronDown, MapPin, Sparkles } from 'lucide-react'
import LixeiraConama from '../components/LixeiraConama.jsx'
import { resolverConama } from '../constants.js'

export default function Resultado({ dados, onVoltar, onEcopontos }) {
  const [indiceAberto, setIndiceAberto] = useState(0)
  const [selecionado, setSelecionado] = useState(dados.principal)

  const r = selecionado
  const conama = resolverConama(r.corLixo, r.categoria, r.nome)

  const perguntas = [
    {
      titulo: 'Como descartar corretamente?',
      conteudo:
        r.comoDescartar ||
        `Separe o material limpo e seco e encaminhe para a lixeira ${conama.nomeLixeira.toLowerCase()} (${conama.tipoColeta}).`,
    },
    {
      titulo: 'Ideias de reuso e reaproveitamento',
      conteudo:
        r.reuso ||
        'Antes de descartar, avalie se o item ainda pode ser higienizado e reaproveitado em casa ou doado para cooperativas e projetos locais em Canoas.',
    },
    {
      titulo: 'O que não pode ir junto?',
      conteudo: r.naoPodeIrJunto || conama.naoPodeIrJunto,
    },
  ]

  function alternarAcordeao(idx) {
    setIndiceAberto((atual) => (atual === idx ? -1 : idx))
  }

  return (
    <section className="flex-1 flex flex-col gap-4 pt-1" aria-label="Resultado da classificação">
      {/* Botão discreto no topo */}
      <div>
        <button
          type="button"
          onClick={onVoltar}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#142E22] hover:text-[#15803D] py-1 transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Nova consulta</span>
        </button>
      </div>

      {/* Card de Classificação com Ícone de Lixeira Colorida CONAMA */}
      <article
        className="bg-[#FAFDFB] rounded-[20px] p-5 shadow-sm"
        style={{ border: `1.5px solid ${conama.corBorda}` }}
      >
        {dados.previa && (
          <div className="mb-4">
            <img
              className="w-full max-h-48 object-cover rounded-2xl border border-[#D2DDD6]"
              src={dados.previa}
              alt="Foto enviada para identificação"
            />
            <div className="mt-2.5 flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                {r.confianca != null
                  ? `Confiança IA: ${r.confianca}%`
                  : 'Identificado por IA'}
              </span>
            </div>
          </div>
        )}

        <div className="flex items-center gap-4">
          <LixeiraConama conama={conama} size={52} />

          <div className="min-w-0 flex-1">
            <h1 className="text-[21px] font-bold text-[#113D29] leading-tight m-0">
              {r.nome}
            </h1>
            {(r.categoria || r.descricao) && (
              <p className="text-sm text-[#4A6356] mt-1 mb-0">
                {r.categoria || r.descricao}
              </p>
            )}
          </div>
        </div>

        {/* Veredito direto na cor padrão CONAMA */}
        <div
          className="mt-4 rounded-full px-4 py-3 flex items-center justify-between gap-3 text-[13px] font-bold shadow-xs"
          style={{
            backgroundColor: conama.corHex,
            color: conama.textoContraste,
          }}
        >
          <span>
            Descarte na lixeira {conama.nomeLixeira} ({conama.tipoColeta})
          </span>
          <span
            className="w-3.5 h-3.5 rounded-full shrink-0 opacity-95"
            style={{ backgroundColor: conama.textoContraste }}
            aria-hidden="true"
          />
        </div>
      </article>

      {/* Acordeões Estilo Google ("As pessoas também perguntam") */}
      <div className="bg-[#FAFDFB] border border-[#D2DDD6] rounded-[20px] overflow-hidden shadow-xs">
        <div className="px-5 pt-3.5 pb-1.5 border-b border-[#D2DDD6]/70">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#4A6356] m-0">
            As pessoas também perguntam
          </h2>
        </div>

        <div className="divide-y divide-[#D2DDD6]">
          {perguntas.map((item, idx) => {
            const aberto = indiceAberto === idx
            return (
              <div key={item.titulo}>
                <button
                  type="button"
                  aria-expanded={aberto}
                  onClick={() => alternarAcordeao(idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left text-[15px] font-semibold text-[#142E22] hover:bg-[#F4F7F5] transition cursor-pointer"
                >
                  <span>{item.titulo}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-[#2D6A4F] transition-transform duration-200 ${
                      aberto ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {aberto && (
                  <div className="px-5 pb-4 text-sm text-[#4A6356] leading-relaxed">
                    {item.conteudo}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Outros resultados relacionados, se houver */}
      {dados.outros?.length > 0 && (
        <div className="bg-[#FAFDFB] border border-[#D2DDD6] rounded-[20px] p-4">
          <p className="text-xs font-semibold text-[#4A6356] mb-2.5">
            Itens relacionados encontrados
          </p>
          <div className="flex flex-wrap gap-2">
            {[dados.principal, ...dados.outros].map((item) => {
              const ativo = item.nome === r.nome
              return (
                <button
                  key={item.nome}
                  type="button"
                  onClick={() => {
                    setSelecionado(item)
                    setIndiceAberto(0)
                  }}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    ativo
                      ? 'bg-[#2D6A4F] text-white'
                      : 'bg-[#F4F7F5] text-[#142E22] border border-[#D2DDD6] hover:bg-[#E6ECE8]'
                  }`}
                >
                  {item.nome}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Ação Final Minimalista */}
      <div className="mt-auto pt-2">
        <button
          type="button"
          onClick={() => onEcopontos(conama.materialFiltro)}
          className="w-full rounded-full bg-[#142E22] hover:bg-[#1B4332] active:scale-[0.99] text-white py-3.5 px-5 text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition cursor-pointer"
        >
          <MapPin className="w-4 h-4 text-[#22C55E]" aria-hidden="true" />
          <span>Ver Ecoponto próximo de mim</span>
        </button>
      </div>
    </section>
  )
}
