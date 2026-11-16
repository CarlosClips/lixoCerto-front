import { useRef, useState } from 'react'
import { buscarPorTexto, identificarFoto } from '../api.js'
import { normalizarLixo, normalizarDetalhe } from '../normalizar.js'

const MAIS_BUSCADOS = ['Garrafa PET', 'Pilhas', 'Óleo de cozinha', 'Lâmpada']

export default function Busca({ onResultado }) {
  const [texto, setTexto] = useState('')
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')
  const [previa, setPrevia] = useState(null)
  const inputFoto = useRef(null)

  async function buscar(q) {
    const consulta = (q ?? texto).trim()
    if (!consulta) {
      setErro('Digite o que você quer descartar.')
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
    setErro('')
    setPrevia(URL.createObjectURL(arquivo))
    setCarregando(true)
    try {
      const dados = await identificarFoto(arquivo)
      onResultado({ origem: 'foto', previa: URL.createObjectURL(arquivo), principal: normalizarDetalhe(dados), outros: [] })
    } catch (e) {
      setErro(
        e.status === 404
          ? 'Não consegui identificar o resíduo na foto. Tente outra foto ou descreva o item.'
          : e.message,
      )
    } finally {
      setCarregando(false)
    }
  }

  return (
    <section className="cartao">
      <h1>O que você quer descartar?</h1>
      <p className="sub">Digite o item e veja como e onde descartar.</p>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          buscar()
        }}
      >
        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="ex.: caco de vidro"
          aria-label="Resíduo"
        />
        <button className="botao" type="submit" disabled={carregando}>
          {carregando ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      <div className="ou">ou</div>
      <button className="botao secundario" onClick={() => inputFoto.current.click()} disabled={carregando}>
        Enviar uma foto
      </button>
      <input
        ref={inputFoto}
        type="file"
        accept="image/*"
        hidden
        onChange={enviarFoto}
      />
      {previa && carregando && <img className="previa" src={previa} alt="Foto enviada" />}

      {erro && <p className="erro" role="alert">{erro}</p>}

      <h2 className="rotulo">Mais buscados</h2>
      <div className="chips">
        {MAIS_BUSCADOS.map((c) => (
          <button key={c} className="chip" onClick={() => buscar(c)} disabled={carregando}>
            {c}
          </button>
        ))}
      </div>
    </section>
  )
}
