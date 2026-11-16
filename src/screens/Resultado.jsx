const COR_TAG = {
  AZUL: '#dbeafe',
  VERMELHO: '#fee2e2',
  VERDE: '#dcfce7',
  AMARELO: '#fef9c3',
  MARROM: '#e7d5c4',
  LARANJA: '#ffedd5',
  PRETO: '#d1d5db',
  CINZA: '#e5e7eb',
}

export default function Resultado({ dados, onVoltar, onEcopontos }) {
  const r = dados.principal
  const fundoCor = COR_TAG[(r.corLixo || '').toUpperCase()] || '#f3f4f6'

  return (
    <section className="cartao">
      <button className="voltar" onClick={onVoltar}>← Nova busca</button>

      {dados.previa && <img className="previa" src={dados.previa} alt="Foto enviada" />}

      <h1>{r.nome}</h1>
      <div className="tags">
        {r.categoria && <span className="tag verde">{r.categoria}</span>}
        {r.corLixo && (
          <span className="tag" style={{ background: fundoCor }}>
            Lixo {r.corLixo.toLowerCase()}
          </span>
        )}
      </div>

      {r.comoDescartar && (
        <>
          <h2 className="rotulo">Como descartar</h2>
          <p>{r.comoDescartar}</p>
        </>
      )}

      {r.reuso && (
        <>
          <h2 className="rotulo">Ideias de reuso</h2>
          <p>{r.reuso}</p>
        </>
      )}

      <button className="botao secundario" onClick={onEcopontos}>
        Achar ecoponto perto de mim
      </button>

      {dados.outros.length > 0 && (
        <>
          <h2 className="rotulo">Outras possibilidades</h2>
          <ul className="outros">
            {dados.outros.map((o) => (
              <li key={o.nome}>{o.nome}</li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
