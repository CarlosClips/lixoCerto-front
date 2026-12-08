import { useEffect, useState } from 'react'
import { listarEcopontos } from '../api.js'

function linkMapa(p) {
  const destino =
    p.latitude != null && p.longitude != null
      ? `${p.latitude},${p.longitude}`
      : `${p.rua}, ${p.num}, ${p.bairro}, ${p.cidade || 'Canoas'} RS`
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destino)}`
}

/**
 * Tela de Ecopontos.
 * Mantém um slot dedicado (`renderMapa`) para receber a futura integração do mapa
 * sem implementar solução provisória nem dados fictícios neste momento.
 */
export default function Ecopontos({ onVoltar, renderMapa }) {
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
      {onVoltar && (
        <button type="button" className="voltar" onClick={onVoltar}>
          ← Voltar
        </button>
      )}
      <h1>Ecopontos de Canoas</h1>
      <p className="sub">Locais para entregar seus resíduos.</p>

      <div className="mapa-slot" data-mapa-container="ecopontos">
        {typeof renderMapa === 'function' ? (
          renderMapa(pontos)
        ) : (
          <div className="mapa-reservado" aria-label="Área preparada para mapa futuro">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
              <path
                d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <circle cx="12" cy="11" r="2.2" stroke="currentColor" strokeWidth="1.8" />
            </svg>
            <div>
              <strong>Visualização em mapa em desenvolvimento</strong>
              <p className="mapa-reservado-texto">
                Esta área está preparada para receber a integração do mapa de ecopontos.
              </p>
            </div>
          </div>
        )}
      </div>

      {carregando && <p className="sub">Carregando...</p>}
      {erro && (
        <p className="erro" role="alert">
          {erro}
        </p>
      )}
      {!carregando && !erro && pontos.length === 0 && (
        <p className="sub">Nenhum ecoponto cadastrado.</p>
      )}

      {pontos.map((p) => (
        <article key={p.id} className="ponto">
          <div className="ponto-cabecalho">
            <strong>{p.nome}</strong>
            {p.status && p.status.toUpperCase() === 'INATIVO' && (
              <span className="tag">Inativo</span>
            )}
          </div>
          {p.bairro && <div className="sub">{p.bairro}</div>}
          <div className="ponto-endereco">
            {p.rua}
            {p.num != null && `, ${p.num}`}
            {p.cep && ` · CEP ${p.cep}`}
          </div>
          {p.descricao && <p className="sub ponto-desc">{p.descricao}</p>}
          <a className="botao secundario link" href={linkMapa(p)} target="_blank" rel="noreferrer">
            Ver no Google Maps
          </a>
        </article>
      ))}
    </section>
  )
}
