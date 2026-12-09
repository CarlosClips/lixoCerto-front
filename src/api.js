import {
  CATALOGO_FALLBACK,
  ECOPONTOS_FALLBACK,
  buscarFallbackPorTexto,
  identificarFotoFallback,
} from './data/fallbackDados.js'

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080'
const TIMEOUT_MS = 4500

async function fetchComTimeout(url, options = {}) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    return await fetch(url, { ...options, signal: controller.signal })
  } finally {
    clearTimeout(timer)
  }
}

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

function deveUsarFallback(err) {
  // Usa fallback apenas quando a API está offline/inacessível ou com falha de gateway
  return !err?.status || err.status >= 500
}

// Busca por descrição -> { consulta, resultados: [{ pontuacao, lixo }] }
export async function buscarPorTexto(q) {
  try {
    const res = await fetchComTimeout(`${BASE}/lixos/busca?q=${encodeURIComponent(q)}`)
    return await tratar(res)
  } catch (err) {
    if (deveUsarFallback(err)) {
      return buscarFallbackPorTexto(q)
    }
    throw err
  }
}

// Foto -> LixoDetalheDTO { nome, descricao, categoria, corLixo, instrucaoPreparo, sugestaoReutilizacao }
export async function identificarFoto(arquivo) {
  const form = new FormData()
  form.append('foto', arquivo)
  try {
    const res = await fetchComTimeout(`${BASE}/lixos/identificar-foto`, {
      method: 'POST',
      body: form,
    })
    return await tratar(res)
  } catch (err) {
    if (deveUsarFallback(err)) {
      return identificarFotoFallback(arquivo)
    }
    throw err
  }
}

export async function listarEcopontos() {
  try {
    const res = await fetchComTimeout(`${BASE}/pontoDescarte`)
    return await tratar(res)
  } catch (err) {
    if (deveUsarFallback(err)) {
      return ECOPONTOS_FALLBACK
    }
    throw err
  }
}

export async function listarLixos(categoriaId) {
  const query = categoriaId != null ? `?categoriaId=${encodeURIComponent(categoriaId)}` : ''
  try {
    const res = await fetchComTimeout(`${BASE}/lixos${query}`)
    return await tratar(res)
  } catch (err) {
    if (deveUsarFallback(err)) {
      const lista = CATALOGO_FALLBACK.map((c) => c.lixo)
      return categoriaId != null ? lista.filter((l) => l.categoria?.id === categoriaId) : lista
    }
    throw err
  }
}

export async function listarCategorias() {
  try {
    const res = await fetchComTimeout(`${BASE}/categoriaLixo`)
    return await tratar(res)
  } catch (err) {
    if (deveUsarFallback(err)) {
      return CATALOGO_FALLBACK.map((c) => c.lixo.categoria)
    }
    throw err
  }
}
