function normalizarTextoBusca(str) {
  return (str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

export const CATALOGO_FALLBACK = [
  {
    id: 1,
    palavrasChave: ['garrafa pet', 'pet', 'plastico', 'embalagem plastica', 'sacola', 'pote'],
    lixo: {
      id: 1,
      nome: 'Garrafa PET usada',
      descricao: 'Plástico Reciclável (Politereftalato de etileno)',
      categoria: { id: 2, descricao: 'Plástico Reciclável', tipo_de_lixo: 'Plástico' },
      instrucaoDescarte: {
        corLixo: 'VERMELHO',
        instrucao:
          'Esvazie completamente a garrafa, passe uma água rápida se houver restos de bebida doce, amasse para reduzir volume e tampe antes de colocar na lixeira vermelha ou na coleta seletiva.',
        sugestaoReciclagem:
          'Pode virar vaso autoirrigável para hortas urbanas, organizador de pincéis/cabos ou ser entregue em cooperativas de reciclagem de Canoas.',
        naoPodeIrJunto:
          'Papéis engordurados, esponjas de cozinha, adesivos vinílicos, embalagens com restos de alimentos ou óleo de motor.',
      },
    },
  },
  {
    id: 2,
    palavrasChave: ['papel', 'papelao', 'caixa', 'caixa de papelao', 'jornal', 'revista', 'folha'],
    lixo: {
      id: 2,
      nome: 'Caixa de papelão e papéis secos',
      descricao: 'Papel e Papelão Recicláveis',
      categoria: { id: 1, descricao: 'Papel e Papelão', tipo_de_lixo: 'Papel' },
      instrucaoDescarte: {
        corLixo: 'AZUL',
        instrucao:
          'Desmonte e dobre as caixas de papelão para otimizar espaço. Mantenha o papel sempre seco e livre de gordura; retire fitas adesivas grandes e grampos metálicos quando possível.',
        sugestaoReciclagem:
          'Use caixas firmes para organizar armários, proteger mudanças ou forrar canteiros na compostagem (papelão pardo sem tinta).',
        naoPodeIrJunto:
          'Caixa de pizza engordurada, papel higiênico, guardanapo sujo, notas fiscais térmicas, papel carbono e fotografias.',
      },
    },
  },
  {
    id: 3,
    palavrasChave: ['vidro', 'garrafa de vidro', 'pote de vidro', 'frasco', 'caco'],
    lixo: {
      id: 3,
      nome: 'Potes e garrafas de vidro',
      descricao: 'Vidro Reciclável (100% reaproveitável)',
      categoria: { id: 3, descricao: 'Vidro Reciclável', tipo_de_lixo: 'Vidro' },
      instrucaoDescarte: {
        corLixo: 'VERDE',
        instrucao:
          'Lave levemente para remover resíduos e descarte na lixeira verde. Se o vidro estiver quebrado, embrulhe bem os cacos em papelão ou jornal grosso e identifique o pacote para proteger os coletores.',
        sugestaoReciclagem:
          'Potes de conserva higienizados são excelentes para armazenar mantimentos, temperos, parafusos ou preparar mudas de plantas.',
        naoPodeIrJunto:
          'Espelhos, vidros temperados de carro ou box, lâmpadas fluorescentes, louças de cerâmica, porcelana e refratários (pirex).',
      },
    },
  },
  {
    id: 4,
    palavrasChave: ['metal', 'metais', 'lata', 'latinhas', 'aluminio', 'aco', 'ferro', 'tampinha'],
    lixo: {
      id: 4,
      nome: 'Latas de alumínio e metais limpos',
      descricao: 'Metais Recicláveis',
      categoria: { id: 4, descricao: 'Metais Recicláveis', tipo_de_lixo: 'Metais' },
      instrucaoDescarte: {
        corLixo: 'AMARELO',
        instrucao:
          'Enxágue latas de alimentos ou bebidas para evitar mau cheiro. Amasse latinhas de alumínio e dobre para dentro as tampas cortantes de latas de aço antes de colocar na lixeira amarela.',
        sugestaoReciclagem:
          'Latinhas de alumínio têm altíssimo valor de reciclagem. Latas maiores podem ser decoradas e reutilizadas como porta-lápis ou cachepôs.',
        naoPodeIrJunto:
          'Pilhas, baterias, esponjas de aço usadas, latas com restos de tinta ou solvente e embalagens de aerossol ainda pressurizadas.',
      },
    },
  },
  {
    id: 5,
    palavrasChave: ['organico', 'casca', 'comida', 'alimento', 'restos', 'fruta', 'cafe', 'folha seca'],
    lixo: {
      id: 5,
      nome: 'Restos de alimentos e cascas',
      descricao: 'Resíduo Orgânico Compostável',
      categoria: { id: 5, descricao: 'Resíduo Orgânico', tipo_de_lixo: 'Orgânico' },
      instrucaoDescarte: {
        corLixo: 'MARROM',
        instrucao:
          'Escorra o excesso de líquidos e acondicione em saco bem fechado para a coleta domiciliar / orgânica nos dias da escala do seu bairro, ou destine à composteira doméstica.',
        sugestaoReciclagem:
          'Cascas de frutas, legumes, borra de café e cascas de ovo trituradas viram adubo rico em nutrientes em composteiras ou minhocários.',
        naoPodeIrJunto:
          'Plásticos, vidros, metais, óleo de cozinha em grande volume, fezes de pets, bitucas de cigarro e embalagens aluminizadas.',
      },
    },
  },
  {
    id: 6,
    palavrasChave: [
      'eletronico',
      'eletronicos',
      'celular',
      'celular antigo',
      'pilha',
      'bateria',
      'cabo',
      'carregador',
      'computador',
      'tv',
    ],
    lixo: {
      id: 6,
      nome: 'Celular antigo e eletrônicos (REEE)',
      descricao: 'Resíduo Eletroeletrônico (Logística Reversa)',
      categoria: { id: 6, descricao: 'Resíduo Eletroeletrônico', tipo_de_lixo: 'Eletrônicos' },
      instrucaoDescarte: {
        corLixo: 'LARANJA',
        instrucao:
          'Nunca descarte eletrônicos, pilhas ou baterias no lixo comum ou seletivo convencional. Apague seus dados pessoais, remova o chip/cartão SD e entregue em um Ecoponto de Canoas ou ponto de logística reversa.',
        sugestaoReciclagem:
          'Aparelhos que ainda ligam podem ser doados para projetos de inclusão digital, escolas ou transformados em câmera/monitor auxiliar.',
        naoPodeIrJunto:
          'Lixo orgânico, resíduos úmidos e recicláveis comuns. Baterias danificadas não devem ser perfuradas nem misturadas com metais.',
      },
    },
  },
  {
    id: 7,
    palavrasChave: ['oleo', 'oleo de cozinha', 'gordura', 'azeite'],
    lixo: {
      id: 7,
      nome: 'Óleo de cozinha usado',
      descricao: 'Resíduo Especial / Logística Reversa',
      categoria: { id: 7, descricao: 'Óleo Vegetal Usado', tipo_de_lixo: 'Óleo' },
      instrucaoDescarte: {
        corLixo: 'LARANJA',
        instrucao:
          'Espere o óleo esfriar completamente, coe para retirar restos de comida e armazene dentro de uma garrafa PET bem fechada. Entregue em um Ecoponto de Canoas — nunca despeje na pia ou no vaso sanitário.',
        sugestaoReciclagem:
          'O óleo coletado nos Ecopontos é transformado em sabão ecológico, biodiesel e resinas industriais.',
        naoPodeIrJunto:
          'Água, produtos químicos de limpeza, óleo automotivo (lubrificante) e restos sólidos de alimentos.',
      },
    },
  },
  {
    id: 8,
    palavrasChave: ['rejeito', 'fralda', 'papel higienico', 'absorvente', 'isopor sujo', 'bituca'],
    lixo: {
      id: 8,
      nome: 'Rejeitos não recicláveis',
      descricao: 'Rejeito Sanitário / Coleta Domiciliar',
      categoria: { id: 8, descricao: 'Rejeito', tipo_de_lixo: 'Rejeito' },
      instrucaoDescarte: {
        corLixo: 'CINZA',
        instrucao:
          'Acondicione em saco resistente e bem fechado e coloque na lixeira cinza ou para coleta domiciliar no turno indicado para o seu bairro em Canoas.',
        sugestaoReciclagem:
          'Rejeitos não têm reaproveitamento viável atualmente; a melhor prática é reduzir o consumo de descartáveis substituindo-os por opções reutilizáveis.',
        naoPodeIrJunto:
          'Recicláveis limpos (papel, plástico, vidro, metal), eletrônicos, pilhas, lâmpadas e restos de poda.',
      },
    },
  },
]

export const ECOPONTOS_FALLBACK = [
  {
    id: 101,
    nome: 'Ecoponto Nazário (Nordeste)',
    bairro: 'Guajuviras',
    rua: 'Estrada Passo do Nazário (acesso ao aterro sanitário)',
    num: null,
    cep: '92420-000',
    cidade: 'Canoas',
    status: 'ATIVO',
    materiaisAceitos: ['Papel', 'Plástico', 'Vidro', 'Metais', 'Eletrônicos'],
    descricao:
      'Recebe gratuitamente até 2 m³ de recicláveis secos (papel, papelão, plástico, vidro), eletroeletrônicos, madeira, móveis velhos, podas e caliça. Não recebe orgânicos comuns, tintas, pilhas ou lâmpadas. HORÁRIO DE FUNCIONAMENTO: Todos os dias (inclusive sábados, domingos e feriados), das 08h às 12h e das 13h às 18h.',
  },
  {
    id: 102,
    nome: 'Ecoponto Esperança',
    bairro: 'Igara',
    rua: 'Av. Esperança',
    num: 1346,
    cep: '92412-000',
    cidade: 'Canoas',
    status: 'ATIVO',
    materiaisAceitos: ['Papel', 'Plástico', 'Vidro', 'Metais', 'Eletrônicos'],
    descricao:
      'Recebe gratuitamente até 2 m³ de papel, papelão, plástico, vidro, eletroeletrônicos, madeira, podas e restos de obras. Não recebe lixo orgânico comum, pilhas, baterias ou lâmpadas. HORÁRIO DE FUNCIONAMENTO: Todos os dias (inclusive finais de semana e feriados), das 08h às 12h e das 13h às 18h.',
  },
  {
    id: 103,
    nome: 'Ecoponto Espumoso (Noroeste)',
    bairro: 'Mathias Velho',
    rua: 'Rua Espumoso',
    num: 315,
    cep: '92330-000',
    cidade: 'Canoas',
    status: 'ATIVO',
    materiaisAceitos: ['Papel', 'Plástico', 'Vidro', 'Metais', 'Eletrônicos'],
    descricao:
      'Recebe gratuitamente até 2 m³ de recicláveis secos (papel, plástico, vidro), eletroeletrônicos, móveis, madeira, galhos e caliça. Não recebe orgânicos comuns, tintas, solventes, pilhas ou lâmpadas. HORÁRIO DE FUNCIONAMENTO: Seg a Sex, das 08h às 12h e das 13h às 17h; Sábados das 08h às 12h.',
  },
  {
    id: 104,
    nome: 'Ecoponto Rio Branco (Sudoeste)',
    bairro: 'Rio Branco',
    rua: 'Rua Hermes da Fonseca',
    num: 1770,
    cep: '92200-230',
    cidade: 'Canoas',
    status: 'ATIVO',
    materiaisAceitos: ['Papel', 'Plástico', 'Vidro', 'Metais', 'Eletrônicos'],
    descricao:
      'Recebe gratuitamente até 2 m³ de papel, papelão, plástico, vidro, eletroeletrônicos, móveis, madeira, podas e caliça. Não recebe orgânicos comuns, tintas, pilhas ou lâmpadas. HORÁRIO DE FUNCIONAMENTO: Todos os dias (inclusive finais de semana e feriados), das 08h às 12h e das 13h às 18h.',
  },
  {
    id: 105,
    nome: 'Ecoponto Niterói (Sudeste)',
    bairro: 'Niterói',
    rua: 'Rua Paulo Fonteles',
    num: 1560,
    cep: '92120-000',
    cidade: 'Canoas',
    status: 'ATIVO',
    materiaisAceitos: ['Papel', 'Plástico', 'Vidro', 'Metais', 'Eletrônicos'],
    descricao:
      'Recebe gratuitamente até 2 m³ de recicláveis secos, eletroeletrônicos, madeira, podas, móveis velhos e restos de obras. Fechado aos domingos e feriados. HORÁRIO DE FUNCIONAMENTO: Seg a Sex, das 08h às 12h e das 13h às 17h; Sábados das 08h às 12h.',
  },
]

export function buscarFallbackPorTexto(q) {
  const termo = normalizarTextoBusca(q)
  if (!termo) {
    return { consulta: q, resultados: [], ehFallback: true }
  }

  const pontuados = CATALOGO_FALLBACK.map((item) => {
    let pontuacao = 0
    const nomeNorm = normalizarTextoBusca(item.lixo.nome)
    const catNorm = normalizarTextoBusca(item.lixo.categoria.descricao)

    if (nomeNorm.includes(termo) || termo.includes(nomeNorm)) pontuacao += 10
    if (catNorm.includes(termo)) pontuacao += 8

    for (const kw of item.palavrasChave) {
      if (termo === kw) pontuacao += 15
      else if (termo.includes(kw) || kw.includes(termo)) pontuacao += 6
    }

    const palavras = termo.split(/\s+/).filter((p) => p.length > 2)
    for (const p of palavras) {
      if (item.palavrasChave.some((kw) => kw.includes(p)) || nomeNorm.includes(p)) {
        pontuacao += 3
      }
    }

    return { pontuacao, lixo: item.lixo }
  })
    .filter((entry) => entry.pontuacao > 0)
    .sort((a, b) => b.pontuacao - a.pontuacao)

  return {
    consulta: q,
    resultados: pontuados,
    ehFallback: true,
  }
}

export function identificarFotoFallback(arquivo) {
  const nomeArquivo = normalizarTextoBusca(arquivo?.name || '')
  let escolhido = CATALOGO_FALLBACK[0] // Garrafa PET por padrão para demonstração

  for (const item of CATALOGO_FALLBACK) {
    if (item.palavrasChave.some((kw) => nomeArquivo.includes(kw.replace(/\s+/g, '')) || nomeArquivo.includes(kw))) {
      escolhido = item
      break
    }
  }

  const { lixo } = escolhido
  return {
    nome: lixo.nome,
    descricao: lixo.descricao,
    categoria: lixo.categoria.descricao,
    corLixo: lixo.instrucaoDescarte.corLixo,
    instrucaoPreparo: lixo.instrucaoDescarte.instrucao,
    sugestaoReutilizacao: lixo.instrucaoDescarte.sugestaoReciclagem,
    naoPodeIrJunto: lixo.instrucaoDescarte.naoPodeIrJunto,
    confianca: 94,
    ehFallback: true,
  }
}
