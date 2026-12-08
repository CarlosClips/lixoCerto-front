import { useEffect, useMemo, useState } from 'react'
import { listarCategorias, listarLixos } from '../api.js'
import { COR_TAG } from '../constants.js'

function quebrarSugestoes(texto) {
  if (!texto) return []
  return texto
    .split('/')
    .map((item) => item.trim())
    .filter(Boolean)
}

export default function DicasReciclagem({ onVoltar }) {
  const [categorias, setCategorias] = useState([])
  const [lixos, setLixos] = useState([])
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    Promise.all([listarCategorias(), listarLixos()])
      .then(([cats, listaLixos]) => {
        setCategorias(cats)
        setLixos(listaLixos)
      })
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false))
  }, [])

  const lixosFiltrados = useMemo(() => {
    if (categoriaSelecionada == null) return lixos
    return lixos.filter((item) => item.categoria?.id === categoriaSelecionada)
  }, [lixos, categoriaSelecionada])

  return (
    <section className="cartao">
      <button type="button" className="voltar" onClick={onVoltar}>
        ← Voltar
      </button>

      <h1>Dicas de reciclagem</h1>
      <p className="sub">
        Orientações de preparo, descarte e reutilização cadastradas por tipo de resíduo.
      </p>

      {!carregando && !erro && categorias.length > 0 && (
        <div className="filtros-lista" role="group" aria-label="Filtrar por categoria">
          <button
            type="button"
            className={`filtro-pill ${categoriaSelecionada == null ? 'ativo' : ''}`}
            onClick={() => setCategoriaSelecionada(null)}
          >
            Todos
          </button>
          {categorias.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`filtro-pill ${categoriaSelecionada === c.id ? 'ativo' : ''}`}
              onClick={() => setCategoriaSelecionada(c.id)}
            >
              {c.tipo_de_lixo}
            </button>
          ))}
        </div>
      )}

      {carregando && <p className="sub">Carregando dicas de reciclagem...</p>}
      {erro && (
        <p className="erro" role="alert">
          Não foi possível carregar as dicas da API ({erro}).
        </p>
      )}
      {!carregando && !erro && lixosFiltrados.length === 0 && (
        <p className="sub">Nenhum material encontrado para esta categoria.</p>
      )}

      {lixosFiltrados.map((item) => {
        const cor = item.instrucaoDescarte?.corLixo
        const fundoCor = COR_TAG[(cor || '').toUpperCase()] || '#f3f4f6'
        const sugestoes = quebrarSugestoes(item.instrucaoDescarte?.sugestaoReciclagem)

        return (
          <article key={item.id} className="ponto">
            <div className="ponto-cabecalho">
              <strong>{item.nome}</strong>
            </div>

            <div className="tags">
              {item.categoria?.tipo_de_lixo && (
                <span className="tag verde">{item.categoria.tipo_de_lixo}</span>
              )}
              {cor && (
                <span className="tag" style={{ background: fundoCor }}>
                  Lixo {cor.toLowerCase()}
                </span>
              )}
            </div>

            {item.descricao && <p className="sub ponto-desc">{item.descricao}</p>}

            {item.instrucaoDescarte?.instrucao && (
              <>
                <h2 className="rotulo">Como preparar e descartar</h2>
                <p className="texto-corpo">{item.instrucaoDescarte.instrucao}</p>
              </>
            )}

            {sugestoes.length > 0 && (
              <>
                <h2 className="rotulo">Sugestões de reciclagem e reuso</h2>
                <ul className="outros">
                  {sugestoes.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </>
            )}
          </article>
        )
      })}
    </section>
  )
}
