import type { FaceTraits } from '../../shared/themes/faces.ts'
import type { ThemeItem } from '../../shared/themes/types.ts'
import { Avatar } from './Avatar.tsx'

interface Props {
  items: ThemeItem<FaceTraits>[]
  down: number[]
  guessMode?: boolean
  /** 只看不点（对手的面板） */
  readOnly?: boolean
  /** 只显示牌背，不露出人物正面和名字 */
  hideFaces?: boolean
  disabled?: boolean
  tone?: 'mine' | 'theirs'
  onTap?: (card: number) => void
}

/**
 * 3D 面板：底座向后倾斜，卡片立在底座上；倒下时向后平躺在底座上，变暗但仍能看到人物。
 * 尺寸都用容器宽度（cqw）表示，大小面板共用同一套比例。
 */
export function Board({
  items,
  down,
  guessMode = false,
  readOnly = false,
  hideFaces = false,
  disabled = false,
  tone = 'mine',
  onTap,
}: Props) {
  const downSet = new Set(down)
  return (
    <div className={`board3d ${tone === 'theirs' ? 'theirs' : ''}`}>
      {/* cqw 只能相对父级容器计算，所以透视和边距放在里面这一层 */}
      <div className="board-stage">
      <div className="board-plane">
        {items.map((it, i) => {
          const isDown = downSet.has(i)
          const pickable = guessMode && !isDown
          return (
            <div key={i} className="slot">
              <button
                type="button"
                disabled={readOnly || disabled || (guessMode && isDown)}
                onClick={() => onTap?.(i)}
                className={`card3d ${isDown ? 'down' : ''} ${pickable ? 'pickable' : ''}`}
                aria-label={
                  hideFaces ? `第 ${i + 1} 张牌${isDown ? '（已倒下）' : ''}` : `${it.name}${isDown ? '（已倒下）' : ''}`
                }
                aria-pressed={isDown}
              >
                {hideFaces ? (
                  <div className="card-face card-back">
                    <CardBack />
                  </div>
                ) : (
                  <div className="card-face">
                    <Avatar t={it.traits} className="block w-full" />
                    <div className="card-name">{it.name}</div>
                  </div>
                )}
              </button>
            </div>
          )
        })}
      </div>
      </div>
    </div>
  )
}

function CardBack() {
  return (
    <svg viewBox="0 0 100 142" className="block w-full" aria-hidden="true">
      <rect x="0" y="0" width="100" height="142" fill="var(--color-card-back-edge)" />
      <rect x="7" y="7" width="86" height="128" rx="6" fill="var(--color-card-back)" />
      <rect
        x="13"
        y="13"
        width="74"
        height="116"
        rx="4"
        fill="none"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="2"
      />
      <path
        d="M50 28 L72 71 L50 114 L28 71 Z"
        fill="rgba(255,255,255,0.08)"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.5"
      />
      <circle cx="50" cy="71" r="19" fill="rgba(0,0,0,0.16)" stroke="rgba(255,255,255,0.38)" strokeWidth="2" />
      <text
        x="50"
        y="80"
        textAnchor="middle"
        fill="#fff"
        fontSize="28"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        ?
      </text>
    </svg>
  )
}
