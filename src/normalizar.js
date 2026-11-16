// Unifica os dois formatos da API (busca por texto e foto) em um só

export function normalizarLixo(l) {
  return {
    nome: l.nome,
    categoria: l.categoria?.descricao,
    corLixo: l.instrucaoDescarte?.corLixo,
    comoDescartar: l.instrucaoDescarte?.instrucao,
    reuso: l.instrucaoDescarte?.sugestaoReciclagem,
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
    descricao: d.descricao,
  }
}
