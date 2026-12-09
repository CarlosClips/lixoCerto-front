import { useRef, useState } from 'react'
import { Camera, Loader2, Search } from 'lucide-react'
import { buscarPorTexto, identificarFoto } from '../api.js'
import { normalizarDetalhe, normalizarLixo } from '../normalizar.js'
import { CATEGORIAS_PRINCIPAIS } from '../constants.js'

export default function Busca({ onResultado }) {
  const [texto, setTexto] = useState('')
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')
  const [previa, setPrevia] = useState(null)
  const inputFoto = useRef(null)

  const temTexto = texto.trim().length > 0

  async function buscar(q) {
    const consulta = (q ?? texto).trim()
    if (!consulta) {
      setErro('Digite o nome ou a descrição do resíduo.')
      return
    }
    setTexto(consulta)
    setErro('')
    setCarregando(true)
    try {
      const dados = await buscarPorTexto(consulta)
      if (!dados.resultados?.length) {
        setErro('Não encontrei esse resíduo. Tente outras palavras ou envie uma foto.')
        return
      }
      const [principal, ...outros] = dados.resultados.map((r) => normalizarLixo(r.lixo))
      onResultado({ origem: 'texto', consulta, principal, outros })
    } catch (e) {
      setErro(e.message || 'Erro ao buscar resíduo.')
    } finally {
      setCarregando(false)
    }
  }

  async function enviarFoto(e) {
    const arquivo = e.target.files?.[0]
    e.target.value = ''
    if (!arquivo) return
    const urlPrevia = URL.createObjectURL(arquivo)
    setErro('')
    setPrevia(urlPrevia)
    setCarregando(true)
    try {
      const dados = await identificarFoto(arquivo)
      onResultado({
        origem: 'foto',
        previa: urlPrevia,
        principal: normalizarDetalhe(dados),
        outros: [],
      })
    } catch (err) {
      setErro(
        err.status === 404
          ? 'Não consegui identificar o resíduo na foto. Tente outra foto ou descreva o item.'
          : err.message || 'Erro ao analisar a foto.',
      )
    } finally {
      setCarregando(false)
    }
  }

  function aoPressionarTecla(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      buscar()
    }
  }

  return (
    <section
      className="flex-1 flex flex-col justify-between gap-6 pt-2"
      aria-label="Identificação de resíduos"
    >
      {/* Área de descrição + botão Buscar condicional */}
      <form
        className="flex flex-col gap-3"
        onSubmit={(e) => {
          e.preventDefault()
          buscar()
        }}
      >
        <textarea
          className="w-full min-h-[156px] p-5 rounded-[20px] bg-[#FAFDFB] border border-[#D2DDD6] text-[#142E22] text-[15px] leading-relaxed placeholder:text-[#4A6356]/75 resize-none focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/30 focus:border-[#2D6A4F] transition shadow-[0_1px_2px_rgba(20,46,34,0.03)]"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={aoPressionarTecla}
          placeholder="Ex.: garrafa PET usada, celular antigo ou caixa de papelão..."
          aria-label="Nome ou descrição do resíduo"
          rows={4}
          disabled={carregando}
        />

        {temTexto && (
          <div className="flex justify-center pt-1">
            <button
              type="submit"
              disabled={carregando}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#142E22] hover:bg-[#1B4332] active:scale-[0.98] text-white text-sm font-semibold px-7 py-2.5 shadow-sm transition cursor-pointer disabled:opacity-60 disabled:cursor-wait"
            >
              {carregando ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#22C55E]" aria-hidden="true" />
                  <span>Buscando...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 text-[#22C55E]" aria-hidden="true" />
                  <span>Buscar</span>
                </>
              )}
            </button>
          </div>
        )}
      </form>

      {/* Prévia durante envio de foto */}
      {previa && carregando && (
        <div className="bg-[#FAFDFB] border border-[#D2DDD6] rounded-[20px] p-3 flex flex-col items-center gap-2">
          <img
            className="w-full max-h-44 object-cover rounded-xl"
            src={previa}
            alt="Foto enviada para identificação"
          />
          <div className="flex items-center gap-2 text-xs font-medium text-[#4A6356] py-1">
            <Loader2 className="w-4 h-4 animate-spin text-[#15803D]" aria-hidden="true" />
            <span>Identificando resíduo pela imagem...</span>
          </div>
        </div>
      )}

      {/* Alerta de erro */}
      {erro && (
        <p
          className="text-sm text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-2xl px-4 py-3"
          role="alert"
        >
          {erro}
        </p>
      )}

      {/* Base: Grade de categorias + Botão principal de câmera */}
      <div className="mt-auto flex flex-col items-center gap-7 pb-2">
        <div
          className="w-full grid grid-cols-2 min-[360px]:grid-cols-3 gap-2.5"
          role="group"
          aria-label="Categorias de resíduos"
        >
          {CATEGORIAS_PRINCIPAIS.map((cat) => (
            <button
              key={cat.label}
              type="button"
              onClick={() => buscar(cat.consulta)}
              disabled={carregando}
              className="rounded-full bg-[#142E22] hover:bg-[#1B4332] active:scale-[0.97] text-white text-[13px] font-semibold py-3 px-2 text-center transition cursor-pointer disabled:opacity-60 disabled:cursor-wait shadow-sm"
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => inputFoto.current?.click()}
            disabled={carregando}
            aria-label="Identificar resíduo por foto"
            title="Identificar resíduo por foto"
            className="w-24 h-24 rounded-full bg-[#142E22] hover:bg-[#1B4332] active:scale-[0.96] flex items-center justify-center shadow-[0_8px_20px_rgba(20,46,34,0.22)] transition cursor-pointer disabled:opacity-60 disabled:cursor-wait"
          >
            {carregando ? (
              <Loader2 className="w-9 h-9 text-[#22C55E] animate-spin" aria-hidden="true" />
            ) : (
              <Camera className="w-9 h-9 text-[#22C55E]" strokeWidth={2} aria-hidden="true" />
            )}
          </button>

          <input
            ref={inputFoto}
            type="file"
            accept="image/*"
            capture="environment"
            hidden
            onChange={enviarFoto}
          />
        </div>
      </div>
    </section>
  )
}
