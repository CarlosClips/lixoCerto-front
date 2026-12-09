import { Trash2 } from 'lucide-react'

/**
 * Ícone grande de lixeira de coleta seletiva pintado na cor padrão CONAMA.
 */
export default function LixeiraConama({ conama, size = 56 }) {
  const cor = conama?.corHex || '#52525B'
  const corSuave = conama?.corSuave || '#F4F4F5'
  const corBorda = conama?.corBorda || '#D4D4D8'

  return (
    <div
      className="shrink-0 flex items-center justify-center rounded-2xl p-2.5"
      style={{
        backgroundColor: corSuave,
        border: `1.5px solid ${corBorda}`,
      }}
      aria-label={`Lixeira ${conama?.nomeLixeira || 'seletiva'}`}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-hidden="true"
      >
        {/* Alça da tampa */}
        <path
          d="M25 12C25 9.79086 26.7909 8 29 8H35C37.2091 8 39 9.79086 39 12V14H25V12Z"
          fill={cor}
        />
        {/* Tampa */}
        <rect x="11" y="13" width="42" height="7" rx="3.5" fill={cor} />
        {/* Corpo da lixeira */}
        <path
          d="M15 22H49L45.8 52.4C45.5 54.4 43.8 56 41.8 56H22.2C20.2 56 18.5 54.4 18.2 52.4L15 22Z"
          fill={cor}
        />
        {/* Símbolo sutil de coleta seletiva / reciclagem no corpo */}
        <path
          d="M36.5 34.5C35.4 32.6 33.3 31.5 31.1 31.7C28.8 31.9 26.9 33.5 26.3 35.7M27.5 43.5C28.6 45.4 30.7 46.5 32.9 46.3C35.2 46.1 37.1 44.5 37.7 42.3"
          stroke={conama?.textoContraste || '#FFFFFF'}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M37.5 31.2V35.2H33.5M26.5 46.8V42.8H30.5"
          stroke={conama?.textoContraste || '#FFFFFF'}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="sr-only">
        <Trash2 />
      </span>
    </div>
  )
}
