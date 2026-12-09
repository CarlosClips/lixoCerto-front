import { useMemo, useState } from 'react'
import { Calendar, ChevronDown, Info } from 'lucide-react'
import {
  BAIRROS_CANOAS,
  DIAS_SEMANA_ESCALA,
  ESCALA_COLETA_CANOAS,
  LINK_SERVICOS_URBANOS_CANOAS,
} from '../constants.js'

function obterDiaAtualId() {
  const day = new Date().getDay() // 0 = Dom, 1 = Seg ... 6 = Sab
  const encontrado = DIAS_SEMANA_ESCALA.find((d) => d.dayIndex === day)
  return encontrado ? encontrado.id : 'seg'
}

function formatarListaDias(diasIds) {
  return diasIds
    .map((id) => DIAS_SEMANA_ESCALA.find((d) => d.id === id)?.sigla)
    .filter(Boolean)
    .join(', ')
}

export default function Escala() {
  const hojeId = useMemo(() => {
    const day = new Date().getDay()
    return DIAS_SEMANA_ESCALA.find((d) => d.dayIndex === day)?.id || null
  }, [])

  const [bairro, setBairro] = useState(BAIRROS_CANOAS[0])
  const [diaSelecionado, setDiaSelecionado] = useState(obterDiaAtualId)

  const escalaBairro = ESCALA_COLETA_CANOAS[bairro] || ESCALA_COLETA_CANOAS.Centro
  const diaObj =
    DIAS_SEMANA_ESCALA.find((d) => d.id === diaSelecionado) || DIAS_SEMANA_ESCALA[0]

  const seletivaHoje = Boolean(hojeId && escalaBairro.seletiva.dias.includes(hojeId))
  const domiciliarHoje = Boolean(hojeId && escalaBairro.domiciliar.dias.includes(hojeId))

  const temSeletivaNoDia = escalaBairro.seletiva.dias.includes(diaSelecionado)
  const temDomiciliarNoDia = escalaBairro.domiciliar.dias.includes(diaSelecionado)
  const ehHoje = hojeId === diaSelecionado

  return (
    <section className="flex-1 flex flex-col gap-4 pt-1" aria-label="Escala de coleta de Canoas">
      {/* Seleção de bairro */}
      <div className="bg-[#FAFDFB] border border-[#D2DDD6] rounded-[20px] p-4 shadow-xs">
        <label
          htmlFor="select-bairro-canoas"
          className="block text-xs font-medium text-[#4A6356] mb-2"
        >
          Selecione seu bairro em Canoas
        </label>

        <div className="relative">
          <select
            id="select-bairro-canoas"
            value={bairro}
            onChange={(e) => setBairro(e.target.value)}
            className="w-full appearance-none rounded-xl bg-[#FAFDFB] border border-[#D2DDD6] px-4 py-3 pr-10 text-base font-bold text-[#142E22] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/30 focus:border-[#2D6A4F] cursor-pointer"
          >
            {BAIRROS_CANOAS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          <ChevronDown
            className="w-4 h-4 text-[#4A6356] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Card escuro em destaque */}
      <article className="bg-[#142E22] rounded-[20px] p-5 text-white shadow-sm">
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <div className="inline-flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#22C55E]" aria-hidden="true" />
            <span className="text-sm font-bold tracking-wide uppercase">{bairro}</span>
          </div>
          <a
            href={LINK_SERVICOS_URBANOS_CANOAS}
            target="_blank"
            rel="noreferrer"
            className="text-xs text-[#A7C4B5] hover:text-white underline underline-offset-2"
          >
            Prefeitura de Canoas
          </a>
        </div>

        <div className="flex flex-col gap-2.5 text-[13px]">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E] shrink-0" aria-hidden="true" />
            <span className="text-[#F4F7F5]">
              {seletivaHoje
                ? `Coleta Seletiva HOJE • ${escalaBairro.seletiva.turno}`
                : `Coleta Seletiva (${formatarListaDias(escalaBairro.seletiva.dias)}) • ${escalaBairro.seletiva.turno}`}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B] shrink-0" aria-hidden="true" />
            <span className="text-[#F4F7F5]">
              {domiciliarHoje
                ? `Coleta Domiciliar / Orgânica HOJE • ${escalaBairro.domiciliar.turno}`
                : `Coleta Domiciliar / Orgânica (${formatarListaDias(escalaBairro.domiciliar.dias)}) • ${escalaBairro.domiciliar.turno}`}
            </span>
          </div>
        </div>
      </article>

      {/* Seletor semanal interativo (Seg a Sáb) */}
      <div>
        <div
          className="grid grid-cols-6 gap-2"
          role="group"
          aria-label="Dias da semana"
        >
          {DIAS_SEMANA_ESCALA.map((dia) => {
            const ativo = diaSelecionado === dia.id
            const temSel = escalaBairro.seletiva.dias.includes(dia.id)
            const temDom = escalaBairro.domiciliar.dias.includes(dia.id)

            return (
              <button
                key={dia.id}
                type="button"
                aria-pressed={ativo}
                onClick={() => setDiaSelecionado(dia.id)}
                className={`rounded-2xl py-3 px-1 flex flex-col items-center justify-center gap-1.5 transition cursor-pointer ${
                  ativo
                    ? 'bg-[#2D6A4F] text-white shadow-sm'
                    : 'bg-[#FAFDFB] border border-[#D2DDD6] text-[#142E22] hover:bg-[#F4F7F5]'
                }`}
              >
                <span className="text-xs font-bold">{dia.sigla}</span>
                <div className="h-2 flex items-center gap-1" aria-hidden="true">
                  {temSel && (
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        ativo ? 'bg-[#4ADE80]' : 'bg-[#15803D]'
                      }`}
                    />
                  )}
                  {temDom && <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />}
                </div>
              </button>
            )
          })}
        </div>

        <div className="mt-2.5 flex items-center justify-end gap-4 text-[11px] font-medium text-[#4A6356]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#15803D]" aria-hidden="true" />
            Seletiva
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#F59E0B]" aria-hidden="true" />
            Domiciliar / Orgânica
          </span>
        </div>
      </div>

      {/* Detalhamento do dia selecionado */}
      <article className="bg-[#FAFDFB] border border-[#D2DDD6] rounded-[20px] p-5 shadow-xs">
        <div className="flex items-center justify-between gap-2 mb-4">
          <h2 className="text-lg font-bold text-[#142E22] m-0">{diaObj.nomeCompleto}</h2>
          {ehHoje && (
            <span className="rounded-full bg-[#DCFCE7] text-[#15803D] text-[11px] font-bold px-3 py-1 uppercase tracking-wide">
              Hoje
            </span>
          )}
        </div>

        {!temSeletivaNoDia && !temDomiciliarNoDia ? (
          <div className="bg-[#F4F7F5] rounded-xl px-4 py-3.5 text-sm text-[#4A6356]">
            Sem coleta programada neste dia para o bairro {bairro}.
          </div>
        ) : (
          <div className="flex flex-col gap-2.5">
            {temSeletivaNoDia && (
              <div className="bg-[#F4F7F5] rounded-xl px-4 py-3.5 flex items-center justify-between gap-2 text-sm">
                <span className="font-medium text-[#142E22]">
                  Coleta Seletiva (Recicláveis)
                </span>
                <span className="font-bold text-[#15803D] shrink-0">
                  {escalaBairro.seletiva.turno}
                </span>
              </div>
            )}

            {temDomiciliarNoDia && (
              <div className="bg-[#F4F7F5] rounded-xl px-4 py-3.5 flex items-center justify-between gap-2 text-sm">
                <span className="font-medium text-[#142E22]">
                  Coleta Domiciliar (Orgânico / Rejeito)
                </span>
                <span className="font-bold text-[#142E22] shrink-0">
                  {escalaBairro.domiciliar.turno}
                </span>
              </div>
            )}
          </div>
        )}

        {escalaBairro.observacao && (
          <div className="mt-3 flex items-start gap-2 rounded-xl bg-[#F4F7F5] border border-[#D2DDD6] px-3.5 py-2.5 text-xs text-[#4A6356] leading-relaxed">
            <Info className="w-3.5 h-3.5 text-[#2D6A4F] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{escalaBairro.observacao}</span>
          </div>
        )}
      </article>
    </section>
  )
}
