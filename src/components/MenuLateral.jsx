import { useEffect } from 'react'

/** Menu lateral deslizante exibido a partir do botão hambúrguer do cabeçalho. */
export default function MenuLateral({ aberto, onFechar, onSelecionarTela }) {
  useEffect(() => {
    if (!aberto) return undefined
    function aoPressionarTecla(e) {
      if (e.key === 'Escape') onFechar()
    }
    window.addEventListener('keydown', aoPressionarTecla)
    return () => window.removeEventListener('keydown', aoPressionarTecla)
  }, [aberto, onFechar])

  if (!aberto) return null

  return (
    <div className="drawer-overlay" role="presentation" onClick={onFechar}>
      <aside
        className="drawer-painel"
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="drawer-fechar"
          onClick={onFechar}
          aria-label="Fechar menu"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <nav className="drawer-nav" aria-label="Opções do menu">
          <button
            type="button"
            className="drawer-item"
            onClick={() => onSelecionarTela('horarios')}
          >
            Horários de coleta
          </button>
          <button
            type="button"
            className="drawer-item"
            onClick={() => onSelecionarTela('dicas')}
          >
            Dicas de reciclagem
          </button>
        </nav>
      </aside>
    </div>
  )
}
