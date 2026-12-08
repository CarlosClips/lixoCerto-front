import { useRef, useState } from 'react'
import { buscarPorTexto, identificarFoto } from '../api.js'
import { normalizarLixo, normalizarDetalhe } from '../normalizar.js'
import { CATEGORIAS_PRINCIPAIS } from '../constants.js'

export default function Busca({ onResultado }) {
  const [texto, setTexto] = useState('')
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')
  const [previa, setPrevia] = useState(null)
  const inputFoto = useRef(null)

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
      if (!dados.resultados.length) {
        setErro('Não encontrei esse resíduo. Tente outras palavras ou envie uma foto.')
        return
      }
      const [principal, ...outros] = dados.resultados.map((r) => normalizarLixo(r.lixo))
      onResultado({ origem: 'texto', consulta, principal, outros })
    } catch (e) {
      setErro(e.message)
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
          : err.message,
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
    <section className="tela-lixo" aria-label="Identificação de resíduos">
      <form
        className="busca-area"
        onSubmit={(e) => {
          e.preventDefault()
          buscar()
        }}
      >
        <textarea
          className="busca-input"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={aoPressionarTecla}
          placeholder="Ex.: garrafa PET usada, celular antigo ou caixa de papelão..."
          aria-label="Nome ou descrição do resíduo"
          rows={4}
          disabled={carregando}
        />
        <div className="busca-acoes">
          <button className="botao-buscar" type="submit" disabled={carregando}>
            {carregando ? 'Buscando...' : 'Buscar'}
          </button>
        </div>
      </form>

      {previa && carregando && (
        <img className="previa" src={previa} alt="Foto enviada para identificação" />
      )}

      {erro && (
        <p className="erro" role="alert">
          {erro}
        </p>
      )}

      <div className="busca-base">
        <div className="categorias-grid" role="group" aria-label="Categorias de resíduos">
          {CATEGORIAS_PRINCIPAIS.map((cat) => (
            <button
              key={cat.label}
              type="button"
              className="categoria-pill"
              onClick={() => buscar(cat.consulta)}
              disabled={carregando}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="camera-area">
          <button
            type="button"
            className="botao-camera"
            onClick={() => inputFoto.current?.click()}
            disabled={carregando}
            aria-label="Identificar resíduo por foto"
            title="Identificar resíduo por foto"
          >
            <span className="camera-pontos" aria-hidden="true">•••</span>
            <svg
              className="camera-icone"
              viewBox="0 0 24 24"
              width="28"
              height="28"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 8.5A2.5 2.5 0 0 1 6.5 6h2l1.2-1.8A1.5 1.5 0 0 1 11 3.5h2a1.5 1.5 0 0 1 1.3.7L15.5 6h2A2.5 2.5 0 0 1 20 8.5v9A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-9Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="13" r="3.4" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </button>
          <input
            ref={inputFoto}
            type="file"
            accept="image/*"
            hidden
            onChange={enviarFoto}
          />
        </div>
      </div>
    </section>
  )
}
