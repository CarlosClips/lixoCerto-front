export const COR_TAG = {
  AZUL: '#dbeafe',
  VERMELHO: '#fee2e2',
  VERDE: '#dcfce7',
  AMARELO: '#fef9c3',
  MARROM: '#e7d5c4',
  LARANJA: '#ffedd5',
  PRETO: '#d1d5db',
  CINZA: '#e5e7eb',
}

export const LINK_SERVICOS_URBANOS_CANOAS =
  'https://canoas.rs.gov.br/servicos/coleta-domiciliar-e-condominios'

export const CATEGORIAS_PRINCIPAIS = [
  { label: 'Papel', consulta: 'Papel' },
  { label: 'Plástico', consulta: 'Plástico' },
  { label: 'Vidro', consulta: 'Vidro' },
  { label: 'Metais', consulta: 'Metais' },
  { label: 'Orgânico', consulta: 'Orgânico' },
  { label: 'Eletrônicos', consulta: 'Eletrônicos' },
]

export const MATERIAIS_ECOPONTO = [
  'Todos',
  'Papel',
  'Plástico',
  'Vidro',
  'Metais',
  'Orgânico',
  'Eletrônicos',
  'Óleo',
]

/**
 * Configuração oficial das lixeiras de coleta seletiva (Resolução CONAMA 275/2001).
 */
export const CONAMA_LIXEIRAS = {
  VERMELHO: {
    chave: 'VERMELHO',
    corHex: '#DC2626',
    corSuave: '#FEF2F2',
    corBorda: '#FECACA',
    textoContraste: '#FFFFFF',
    nomeLixeira: 'VERMELHA',
    tipoColeta: 'Coleta Seletiva',
    materialFiltro: 'Plástico',
    naoPodeIrJunto:
      'Papel higiênico, guardanapos engordurados, esponjas de cozinha, adesivos, acrílicos e plásticos sujos com restos de comida ou óleo.',
  },
  AZUL: {
    chave: 'AZUL',
    corHex: '#2563EB',
    corSuave: '#EFF6FF',
    corBorda: '#BFDBFE',
    textoContraste: '#FFFFFF',
    nomeLixeira: 'AZUL',
    tipoColeta: 'Coleta Seletiva',
    materialFiltro: 'Papel',
    naoPodeIrJunto:
      'Papel higiênico, lenços usados, papel carbono, fotografias, notas fiscais térmicas, fitas adesivas e papéis engordurados ou molhados.',
  },
  VERDE: {
    chave: 'VERDE',
    corHex: '#059669',
    corSuave: '#ECFDF5',
    corBorda: '#A7F3D0',
    textoContraste: '#FFFFFF',
    nomeLixeira: 'VERDE',
    tipoColeta: 'Coleta Seletiva',
    materialFiltro: 'Vidro',
    naoPodeIrJunto:
      'Espelhos, vidros temperados (box, para-brisa), lâmpadas, cristais, cerâmicas, porcelanas e pirex.',
  },
  AMARELO: {
    chave: 'AMARELO',
    corHex: '#F59E0B',
    corSuave: '#FFFBEB',
    corBorda: '#FDE68A',
    textoContraste: '#142E22',
    nomeLixeira: 'AMARELA',
    tipoColeta: 'Coleta Seletiva',
    materialFiltro: 'Metais',
    naoPodeIrJunto:
      'Pilhas, baterias, latas de tinta com resíduos químicos, clipes enferrujados em excesso, esponjas de aço usadas e embalagens de aerossol pressurizadas sem esvaziar.',
  },
  MARROM: {
    chave: 'MARROM',
    corHex: '#78350F',
    corSuave: '#FEF7EE',
    corBorda: '#E7D5C4',
    textoContraste: '#FFFFFF',
    nomeLixeira: 'MARROM',
    tipoColeta: 'Coleta Orgânica / Compostagem',
    materialFiltro: 'Orgânico',
    naoPodeIrJunto:
      'Plásticos, vidros, metais, bitucas de cigarro, fezes de animais domésticos, óleo de fritura em excesso e embalagens metalizadas.',
  },
  CINZA: {
    chave: 'CINZA',
    corHex: '#52525B',
    corSuave: '#F4F4F5',
    corBorda: '#D4D4D8',
    textoContraste: '#FFFFFF',
    nomeLixeira: 'CINZA',
    tipoColeta: 'Rejeito / Coleta Domiciliar',
    materialFiltro: 'Todos',
    naoPodeIrJunto:
      'Resíduos recicláveis limpos (papel, plástico, vidro e metal), eletrônicos, pilhas, lâmpadas fluorescentes e medicamentos.',
  },
  LARANJA: {
    chave: 'LARANJA',
    corHex: '#EA580C',
    corSuave: '#FFF7ED',
    corBorda: '#FED7AA',
    textoContraste: '#FFFFFF',
    nomeLixeira: 'LARANJA',
    tipoColeta: 'Ecoponto / Descarte Especial',
    materialFiltro: 'Eletrônicos',
    naoPodeIrJunto:
      'Lixo comum úmido, restos de alimentos e recicláveis secos convencionais. Jamais misture baterias, eletrônicos ou óleo com a coleta comum.',
  },
}

/**
 * Mapeia cor textual ou categoria para a entrada CONAMA correspondente.
 */
export function resolverConama(corLixo, categoria, nome = '') {
  const texto = `${corLixo || ''} ${categoria || ''} ${nome || ''}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

  if (texto.includes('oleo')) {
    return { ...CONAMA_LIXEIRAS.LARANJA, materialFiltro: 'Óleo' }
  }
  if (texto.includes('vermelh') || texto.includes('plastic') || texto.includes('pet')) {
    return CONAMA_LIXEIRAS.VERMELHO
  }
  if (texto.includes('azul') || texto.includes('papel') || texto.includes('papela')) {
    return CONAMA_LIXEIRAS.AZUL
  }
  if (texto.includes('verde') || texto.includes('vidro') || texto.includes('garrafa de vidro')) {
    return CONAMA_LIXEIRAS.VERDE
  }
  if (texto.includes('amarel') || texto.includes('metal') || texto.includes('lata') || texto.includes('aluminio')) {
    return CONAMA_LIXEIRAS.AMARELO
  }
  if (texto.includes('marrom') || texto.includes('organic') || texto.includes('casca') || texto.includes('compost')) {
    return CONAMA_LIXEIRAS.MARROM
  }
  if (
    texto.includes('laranja') ||
    texto.includes('eletronic') ||
    texto.includes('celular') ||
    texto.includes('pilha') ||
    texto.includes('bateria') ||
    texto.includes('perigoso')
  ) {
    return CONAMA_LIXEIRAS.LARANJA
  }
  if (texto.includes('cinza') || texto.includes('preto') || texto.includes('rejeito') || texto.includes('fralda')) {
    return CONAMA_LIXEIRAS.CINZA
  }

  return CONAMA_LIXEIRAS.CINZA
}

export const DIAS_SEMANA_ESCALA = [
  { id: 'seg', sigla: 'Seg', nomeCompleto: 'Segunda-feira', dayIndex: 1 },
  { id: 'ter', sigla: 'Ter', nomeCompleto: 'Terça-feira', dayIndex: 2 },
  { id: 'qua', sigla: 'Qua', nomeCompleto: 'Quarta-feira', dayIndex: 3 },
  { id: 'qui', sigla: 'Qui', nomeCompleto: 'Quinta-feira', dayIndex: 4 },
  { id: 'sex', sigla: 'Sex', nomeCompleto: 'Sexta-feira', dayIndex: 5 },
  { id: 'sab', sigla: 'Sáb', nomeCompleto: 'Sábado', dayIndex: 6 },
]

export const BAIRROS_CANOAS = [
  'Centro',
  'Mathias Velho',
  'Guajuviras',
  'Niterói',
  'Igara',
  'Rio Branco',
  'Marechal Rondon',
  'Nossa Sra. das Graças',
  'Estância Velha',
  'Fátima',
]

/**
 * Cronograma por bairro baseado nos dados oficiais divulgados pela Prefeitura de Canoas
 * (Secretaria de Meio Ambiente / Secretaria de Serviços Urbanos).
 * Observação: alguns bairros possuem subdivisões por rua/setor ou coleta conteinerizada.
 */
export const ESCALA_COLETA_CANOAS = {
  Centro: {
    seletiva: { dias: ['seg', 'sex', 'sab'], turno: 'Diurno (a partir das 07h30)' },
    domiciliar: { dias: ['seg', 'qua', 'sex'], turno: 'Noturno (a partir das 16h)' },
    observacao:
      'Parte dos setores do Centro tem coleta domiciliar em Ter/Qui/Sáb e trechos contam com contêineres.',
  },
  'Mathias Velho': {
    seletiva: { dias: ['ter', 'qua', 'qui', 'sex'], turno: 'Diurno (a partir das 07h30)' },
    domiciliar: { dias: ['seg', 'qua', 'sex'], turno: 'Diurno (07h) / Noturno (16h)' },
    observacao:
      'O turno da coleta domiciliar (diurno ou noturno) varia conforme a sub-região do bairro.',
  },
  Guajuviras: {
    seletiva: { dias: ['ter', 'sex'], turno: 'Diurno (a partir das 07h30)' },
    domiciliar: { dias: ['ter', 'qui', 'sab'], turno: 'Diurno (a partir das 07h)' },
    observacao: 'Abrange também Contel, Ozanan e Residencial dos Jardins.',
  },
  Niterói: {
    seletiva: { dias: ['seg', 'ter', 'qua', 'sex'], turno: 'Diurno (a partir das 07h30)' },
    domiciliar: { dias: ['ter', 'qui', 'sab'], turno: 'Diurno (07h) / Noturno (16h)' },
    observacao:
      'Seletiva por trechos: 1º de Maio/Dom Pedro II e Venâncio/Portugal (Seg/Qua); Venâncio/Lajeado (Ter/Sex).',
  },
  Igara: {
    seletiva: { dias: ['seg', 'qua'], turno: 'Diurno (a partir das 07h30)' },
    domiciliar: { dias: ['ter', 'qui', 'sab'], turno: 'Noturno (a partir das 16h)' },
    observacao: 'Inclui Residencial Igara na coleta domiciliar noturna.',
  },
  'Rio Branco': {
    seletiva: { dias: ['ter', 'sex'], turno: 'Manhã (a partir das 07h30)' },
    domiciliar: { dias: ['seg', 'qua', 'sex'], turno: 'Diurno (a partir das 07h)' },
    observacao: 'Inclui o trecho Rio Branco / Elo Perdido na coleta diurna.',
  },
  'Marechal Rondon': {
    seletiva: { dias: ['ter', 'qui'], turno: 'Diurno (a partir das 07h30)' },
    domiciliar: { dias: ['seg', 'qua', 'sex'], turno: 'Noturno (a partir das 16h)' },
    observacao:
      'Setores do bairro alternam entre Seg/Qua/Sex e Ter/Qui/Sáb; vias principais possuem coleta conteinerizada.',
  },
  'Nossa Sra. das Graças': {
    seletiva: { dias: ['qui', 'sab'], turno: 'Manhã / Tarde (a partir das 07h30)' },
    domiciliar: { dias: ['seg', 'qua', 'sex'], turno: 'Noturno (a partir das 16h)' },
    observacao:
      'Na quinta a seletiva ocorre manhã e tarde; no sábado, pela manhã. Setores domiciliares também operam em Ter/Qui/Sáb.',
  },
  'Estância Velha': {
    seletiva: { dias: ['seg', 'qua', 'qui'], turno: 'Diurno (a partir das 07h30)' },
    domiciliar: { dias: ['ter', 'qui', 'sab'], turno: 'Diurno (a partir das 07h)' },
    observacao: 'Inclui Sete de Outubro, Nova Estância e Jardim Atlântico.',
  },
  Fátima: {
    seletiva: { dias: ['qua', 'sab'], turno: 'Manhã (a partir das 07h30)' },
    domiciliar: { dias: ['seg', 'qua', 'sex'], turno: 'Noturno (a partir das 16h)' },
    observacao:
      'O atendimento domiciliar noturno pode variar conforme acessibilidade em trechos específicos.',
  },
}
