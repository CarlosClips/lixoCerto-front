import { useEffect, useState } from 'react'
import { listarEcopontos } from '../api.js'
import { LINK_SERVICOS_URBANOS_CANOAS } from '../constants.js'

const MARCADOR_HORARIO = /HORÁRIO DE FUNCIONAMENTO:\s*/i

function extrairHorario(descricao) {
  if (!descricao) return null
  const partes = descricao.split(MARCADOR_HORARIO)
  if (partes.length > 1) {
    return partes[1].trim()
  }
  return descricao
}

export default function HorariosColeta({ onVoltar }) {
  const [pontos, setPontos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    listarEcopontos()
      .then(setPontos)
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false))
  }, [])

  return (
    <section className="cartao">
      <button type="button" className="voltar" onClick={onVoltar}>
        ← Voltar
      </button>

      <h1>Horários de coleta</h1>
      <p className="sub">
        Consulte os canais oficiais da coleta domiciliar e os horários dos ecopontos cadastrados.
      </p>

      <article className="bloco-info">
        <h2 className="rotulo sem-margem-topo">Coleta domiciliar e seletiva em Canoas</h2>
        <p className="texto-corpo">
          As rotas, escalas e horários de passagem da coleta convencional e seletiva são mantidos
          no portal oficial de Serviços Urbanos da Prefeitura de Canoas.
        </p>
        <a
          className="botao link"
          href={LINK_SERVICOS_URBANOS_CANOAS}
          target="_blank"
          rel="noreferrer"
        >
          Consultar portal oficial da Prefeitura
        </a>
      </article>

      <h2 className="rotulo">Horários dos Ecopontos</h2>

      {carregando && <p className="sub">Carregando horários dos ecopontos...</p>}
      {erro && (
        <p className="erro" role="alert">
          Não foi possível carregar os ecopontos da API ({erro}).
        </p>
      )}
      {!carregando && !erro && pontos.length === 0 && (
        <p className="sub">Nenhum ecoponto cadastrado.</p>
      )}

      {pontos.map((p) => {
        const horario = extrairHorario(p.descricao)
        const inativo = p.status && p.status.toUpperCase() === 'INATIVO'
        return (
          <article key={p.id} className="ponto">
            <div className="ponto-cabecalho">
              <strong>{p.nome}</strong>
              {inativo && <span className="tag">Inativo</span>}
            </div>
            {p.bairro && <div className="sub">{p.bairro}</div>}
            <div className="ponto-endereco">
              {p.rua}
              {p.num != null && `, ${p.num}`}
            </div>
            {horario && <p className="texto-corpo horario-texto">{horario}</p>}
          </article>
        )
      })}
    </section>
  )
}
