const BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080'

async function tratar(res) {
  if (res.ok) return res.json()
  let msg = `Erro ${res.status}`
  try {
    const corpo = await res.json()
    if (corpo.message) msg = corpo.message
  } catch {
    /* corpo vazio */
  }
  const err = new Error(msg)
  err.status = res.status
  throw err
}

// Busca por descrição -> { consulta, resultados: [{ pontuacao, lixo }] }
export async function buscarPorTexto(q) {
  const res = await fetch(`${BASE}/lixos/busca?q=${encodeURIComponent(q)}`)
  return tratar(res)
}

// Foto -> LixoDetalheDTO { nome, descricao, categoria, corLixo, instrucaoPreparo, sugestaoReutilizacao }
export async function identificarFoto(arquivo) {
  const form = new FormData()
  form.append('foto', arquivo)
  const res = await fetch(`${BASE}/lixos/identificar-foto`, { method: 'POST', body: form })
  return tratar(res)
}

export async function listarEcopontos() {
  const res = await fetch(`${BASE}/pontoDescarte`)
  return tratar(res)
}

export async function listarLixos(categoriaId) {
  const query = categoriaId != null ? `?categoriaId=${encodeURIComponent(categoriaId)}` : ''
  const res = await fetch(`${BASE}/lixos${query}`)
  return tratar(res)
}

export async function listarCategorias() {
  const res = await fetch(`${BASE}/categoriaLixo`)
  return tratar(res)
}
