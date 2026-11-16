import { useEffect, useState } from 'react'
import { listarEcopontos } from '../api.js'

function linkMapa(p) {
  const destino =
    p.latitude != null && p.longitude != null
      ? `${p.latitude},${p.longitude}`
      : `${p.rua}, ${p.num}, ${p.bairro}, ${p.cidade || 'Canoas'} RS`
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destino)}`
}

export default function Ecopontos({ onVoltar }) {
  const [pontos, setPontos] = useState([])
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    listarEcopontos()
      .then(setPontos)
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false))
  }, [])

  return (
    <section className="cartao">
      <button className="voltar" onClick={onVoltar}>← Voltar</button>
      <h1>Ecopontos de Canoas</h1>
      <p className="sub">Locais para entregar seus resíduos.</p>

      {carregando && <p className="sub">Carregando...</p>}
      {erro && <p className="erro" role="alert">{erro}</p>}
      {!carregando && !erro && pontos.length === 0 && (
        <p className="sub">Nenhum ecoponto cadastrado.</p>
      )}

      {pontos.map((p) => (
        <article key={p.id} className="ponto">
          <strong>{p.nome}</strong>
          <div className="sub">{p.bairro}</div>
          <div>
            {p.rua}, {p.num}
            {p.cep && ` · CEP ${p.cep}`}
          </div>
          {p.descricao && <p className="sub">{p.descricao}</p>}
          <a className="botao secundario link" href={linkMapa(p)} target="_blank" rel="noreferrer">
            Ver no Google Maps
          </a>
        </article>
      ))}
    </section>
  )
}
