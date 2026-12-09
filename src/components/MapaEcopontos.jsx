import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const CENTRO_CANOAS = [-29.9178, -51.1839]

const iconeEcoponto = L.divIcon({
    className: 'ecoponto-marker',
    html: '<span>♻</span>',
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -20],
})

function esc(texto) {
    return String(texto ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
}

// A descrição do back traz "o que pode" e "o que não pode" no mesmo texto
function separarDescarte(descricao) {
    if (!descricao) return { aceita: null, naoAceita: null }
    const i = descricao.search(/Não é permitido/i)
    if (i === -1) return { aceita: descricao.trim(), naoAceita: null }
    return {
        aceita: descricao.slice(0, i).trim(),
        naoAceita: descricao.slice(i).trim(),
    }
}

function montarPopup(p) {
    const rua = [p.rua, p.num].filter(Boolean).join(', ')
    const local = [p.bairro, p.cidade].filter(Boolean).join(', ')
    const endereco = [rua, local].filter(Boolean).join(' – ')
    const { aceita, naoAceita } = separarDescarte(p.descricao)

    return `
    <div class="ecoponto-popup">
      <h3>${esc(p.nome)}</h3>

      <p class="popup-rotulo">📍 Endereço</p>
      <p>${esc(endereco)}${p.cep ? ` · CEP ${esc(p.cep)}` : ''}</p>

      <p class="popup-rotulo">🕒 Horário de funcionamento</p>
      <p>${esc(p.horario_funcionamento || 'Horário não informado')}</p>

      <p class="popup-rotulo">♻️ O que pode ser descartado</p>
      <p>${esc(aceita || 'Informação não disponível')}</p>

      ${naoAceita
            ? `<p class="popup-rotulo nao">🚫 O que não é aceito</p><p>${esc(naoAceita)}</p>`
            : ''
        }
    </div>`
}

export default function MapaEcopontos({ pontos = [] }) {
    const containerRef = useRef(null)
    const mapaRef = useRef(null)
    const camadaRef = useRef(null)

    // cria o mapa uma única vez
    useEffect(() => {
        const mapa = L.map(containerRef.current, { zoomControl: false }).setView(CENTRO_CANOAS, 12)
        L.control.zoom({ position: 'bottomright' }).addTo(mapa)

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        }).addTo(mapa)

        camadaRef.current = L.featureGroup().addTo(mapa)
        mapaRef.current = mapa

        return () => {
            mapa.remove()
            mapaRef.current = null
            camadaRef.current = null
        }
    }, [])

    // redesenha os marcadores sempre que a lista chegar/mudar
    useEffect(() => {
        const mapa = mapaRef.current
        const camada = camadaRef.current
        if (!mapa || !camada) return

        camada.clearLayers()

        // a API devolve também os INATIVOS: no mapa só entram os ativos
        const ativos = pontos.filter(
            (p) =>
                (p.status ?? 'ATIVO').toUpperCase() === 'ATIVO' &&
                p.latitude != null &&
                p.longitude != null
        )

        ativos.forEach((p) => {
            L.marker([p.latitude, p.longitude], { icon: iconeEcoponto, title: p.nome })
                .bindPopup(montarPopup(p), { maxWidth: 260, maxHeight: 230, autoPanPadding: [16, 16] })
                .addTo(camada)
        })

        if (ativos.length > 0) mapa.fitBounds(camada.getBounds().pad(0.25))
    }, [pontos])

    return (
        <div
            ref={containerRef}
            className="mapa-ecopontos"
            role="region"
            aria-label="Mapa dos ecopontos de Canoas"
        />
    )
}