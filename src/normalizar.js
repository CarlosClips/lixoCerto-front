// Unifica os dois formatos da API (busca por texto e foto) em um só

export function normalizarLixo(l) {
  return {
    nome: l.nome,
    categoria: l.categoria?.descricao || l.categoria?.tipo_de_lixo || l.categoria?.nome,
    corLixo: l.instrucaoDescarte?.corLixo,
    comoDescartar: l.instrucaoDescarte?.instrucao,
    reuso: l.instrucaoDescarte?.sugestaoReciclagem,
    naoPodeIrJunto: l.instrucaoDescarte?.naoPodeIrJunto,
    descricao: l.descricao,
  }
}

export function normalizarDetalhe(d) {
  return {
    nome: d.nome,
    categoria: d.categoria,
    corLixo: d.corLixo,
    comoDescartar: d.instrucaoPreparo,
    reuso: d.sugestaoReutilizacao,
    naoPodeIrJunto: d.naoPodeIrJunto,
    confianca: d.confianca ?? d.confidence ?? null,
    descricao: d.descricao,
    ehFallback: Boolean(d.ehFallback),
  }
}
