import type { CSSProperties } from 'react'
import { useNavigate } from 'react-router-dom'
import { stages } from '../data/stages'
import { useAppContext } from '../App'

// Derive the key output for a stage (first output from first SOP)
function getKeyOutput(stage: typeof stages[0]): string {
  return stage.sops?.[0]?.outputs?.[0] ?? stage.objective.slice(0, 20) + '…'
}

// Derive short dept label
function getDepts(stage: typeof stages[0]): string {
  return stage.departments.slice(0, 2).join(' · ')
}

// ─────────────────────────────────────────────
// Single node card (desktop rich card)
// ─────────────────────────────────────────────
function NodeCard({
  stage,
  isVisited,
  isCompleted,
  onClick,
  flipped,    // row is right-to-left
  delay,
}: {
  stage: typeof stages[0]
  isVisited: boolean
  isCompleted: boolean
  onClick: () => void
  flipped?: boolean
  delay: number
}) {
  const keyOutput = getKeyOutput(stage)
  const depts = getDepts(stage)
  const aiCount = stage.aiOpportunities.length

  return (
    <button
      onClick={onClick}
      className="group relative text-left rounded-2xl transition-all duration-250 animate-fade-in"
      style={{
        width: 156,
        flexShrink: 0,
        animationDelay: `${delay}ms`,
        background: isCompleted
          ? `linear-gradient(145deg, ${stage.color}14, ${stage.color}06)`
          : isVisited
          ? 'var(--surface)'
          : 'var(--surface)',
        border: `1.5px solid ${isCompleted ? stage.color + '60' : isVisited ? stage.color + '35' : 'var(--border)'}`,
        boxShadow: isCompleted
          ? `0 4px 20px ${stage.color}20, 0 1px 4px rgba(14,90,180,0.06)`
          : '0 1px 3px rgba(14,90,180,0.06), 0 2px 8px rgba(14,90,180,0.04)',
      }}
    >
      {/* Left color bar */}
      <div
        className="absolute top-0 left-0 w-1 h-full rounded-l-2xl transition-all duration-200 group-hover:w-1.5"
        style={{ background: isCompleted || isVisited ? stage.color : 'var(--border-2)' }}
      />

      <div className="pl-3.5 pr-3 py-3.5">
        {/* Header: order + icon */}
        <div className="flex items-start justify-between mb-2">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
            style={{
              background: `${stage.color}15`,
              border: `1.5px solid ${stage.color}30`,
              boxShadow: isCompleted ? `0 2px 8px ${stage.color}25` : undefined,
            }}
          >
            {stage.icon}
          </div>
          <div className="flex flex-col items-end gap-1">
            <span
              className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-md"
              style={{ background: `${stage.color}15`, color: stage.color }}
            >
              {String(stage.order).padStart(2, '0')}
            </span>
            {isCompleted && (
              <span className="text-[9px] px-1.5 py-0.5 rounded-full font-medium"
                style={{ background: '#D1FAE5', color: '#059669' }}>
                ✓
              </span>
            )}
          </div>
        </div>

        {/* Name */}
        <p
          className="text-[13px] font-bold leading-snug mb-1 transition-colors duration-150 group-hover:text-blue-600"
          style={{ color: 'var(--text-1)' }}
        >
          {stage.name}
        </p>
        <p className="text-[10px] mb-2.5" style={{ color: 'var(--text-4)' }}>{stage.englishName}</p>

        {/* Divider */}
        <div className="h-px mb-2.5" style={{ background: 'var(--border)' }} />

        {/* Dept */}
        <div className="flex items-start gap-1 mb-1.5">
          <span className="text-[9px] flex-shrink-0 mt-0.5" style={{ color: 'var(--text-4)' }}>🏢</span>
          <span className="text-[10px] leading-tight" style={{ color: 'var(--text-3)' }}>{depts}</span>
        </div>

        {/* Key output */}
        <div className="flex items-start gap-1 mb-2.5">
          <span className="text-[9px] flex-shrink-0 mt-0.5" style={{ color: 'var(--text-4)' }}>📤</span>
          <span className="text-[10px] leading-tight line-clamp-2" style={{ color: 'var(--text-3)' }}>
            {keyOutput}
          </span>
        </div>

        {/* AI count */}
        <div className="flex items-center gap-1.5">
          <span
            className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-medium"
            style={{ background: `${stage.color}12`, color: stage.color, border: `1px solid ${stage.color}25` }}
          >
            🤖 {aiCount} 个AI机会
          </span>
        </div>
      </div>

      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
        style={{ boxShadow: `0 6px 24px ${stage.color}20, 0 2px 8px rgba(14,90,180,0.08)` }}
      />
    </button>
  )
}

// ─────────────────────────────────────────────
// Horizontal arrow connector
// ─────────────────────────────────────────────
function HArrow({ flipped, color }: { flipped?: boolean; color: string }) {
  return (
    <div className="flex items-center flex-shrink-0" style={{ width: 32, marginTop: -8 }}>
      <svg width="32" height="12" viewBox="0 0 32 12" fill="none">
        {flipped ? (
          <>
            <line x1="30" y1="6" x2="8" y2="6" stroke={color} strokeWidth="1.5" strokeDasharray="3 2" />
            <path d="M10 3L5 6L10 9" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        ) : (
          <>
            <line x1="2" y1="6" x2="24" y2="6" stroke={color} strokeWidth="1.5" strokeDasharray="3 2" />
            <path d="M22 3L27 6L22 9" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
      </svg>
    </div>
  )
}

// ─────────────────────────────────────────────
// Turn connector: L-shaped corner
// ─────────────────────────────────────────────
function TurnConnector({ direction }: { direction: 'right-down' | 'left-down' }) {
  // right-down: at end of left-to-right row → go down on the right
  // left-down:  at end of right-to-left row → go down on the left
  return (
    <div
      className="flex-shrink-0"
      style={{
        height: 48,
        width: direction === 'right-down' ? '100%' : '100%',
        position: 'relative',
      }}
    >
      <svg
        width="100%"
        height="48"
        viewBox="0 0 100 48"
        preserveAspectRatio="none"
        fill="none"
        style={{ display: 'block' }}
      >
        {direction === 'right-down' ? (
          // Curve: right end of row 1 → down → left side of row 2
          <>
            {/* horizontal line on top right */}
            <line x1="95" y1="8" x2="95" y2="40" stroke="var(--border-2)" strokeWidth="1.5" strokeDasharray="4 3" />
            <path d="M92 36 L95 42 L98 36" stroke="var(--border-2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        ) : (
          // Curve: left end of row 2 → down → right start of row 3
          <>
            <line x1="5" y1="8" x2="5" y2="40" stroke="var(--border-2)" strokeWidth="1.5" strokeDasharray="4 3" />
            <path d="M2 36 L5 42 L8 36" stroke="var(--border-2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
      </svg>
    </div>
  )
}

// ─────────────────────────────────────────────
// Mobile: vertical node card
// ─────────────────────────────────────────────
function MobileNodeCard({
  stage,
  isVisited,
  isCompleted,
  onClick,
  isLast,
  delay,
}: {
  stage: typeof stages[0]
  isVisited: boolean
  isCompleted: boolean
  onClick: () => void
  isLast: boolean
  delay: number
}) {
  const keyOutput = getKeyOutput(stage)
  const aiCount = stage.aiOpportunities.length

  return (
    <div className="flex gap-3 animate-slide-up" style={{ animationDelay: `${delay}ms` }}>
      {/* Left connector line */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0 z-10"
          style={{
            background: isCompleted ? `${stage.color}20` : isVisited ? `${stage.color}12` : 'var(--surface-2)',
            border: `2px solid ${isCompleted ? stage.color : isVisited ? stage.color + '60' : 'var(--border)'}`,
            boxShadow: isCompleted ? `0 2px 10px ${stage.color}30` : undefined,
          }}
        >
          {stage.icon}
        </div>
        {!isLast && (
          <div
            className="w-px flex-1 mt-1"
            style={{
              minHeight: 24,
              background: `linear-gradient(to bottom, ${stage.color}60, var(--border))`,
            }}
          />
        )}
      </div>

      {/* Card */}
      <button
        onClick={onClick}
        className="flex-1 text-left rounded-2xl p-3.5 mb-3 transition-all duration-200 group"
        style={{
          background: isCompleted ? `${stage.color}08` : 'var(--surface)',
          border: `1.5px solid ${isCompleted ? stage.color + '50' : isVisited ? stage.color + '30' : 'var(--border)'}`,
          boxShadow: '0 1px 3px rgba(14,90,180,0.06)',
        }}
      >
        <div className="flex items-start justify-between mb-2">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-md"
                style={{ background: `${stage.color}15`, color: stage.color }}
              >
                {String(stage.order).padStart(2, '0')}
              </span>
              {isCompleted && (
                <span className="text-[9px] px-1.5 py-0.5 rounded-full" style={{ background: '#D1FAE5', color: '#059669' }}>
                  ✓ 完成
                </span>
              )}
            </div>
            <p
              className="text-sm font-bold transition-colors group-hover:text-blue-600"
              style={{ color: 'var(--text-1)' }}
            >
              {stage.name}
            </p>
          </div>
          <svg
            width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            className="flex-shrink-0 mt-1 opacity-30 group-hover:opacity-70 transition-opacity"
            style={{ color: stage.color }}
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg p-2" style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
            <p className="text-[9px] mb-0.5" style={{ color: 'var(--text-4)' }}>主要部门</p>
            <p className="text-[10px] font-medium leading-tight" style={{ color: 'var(--text-2)' }}>
              {stage.departments[0]}
            </p>
          </div>
          <div className="rounded-lg p-2" style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
            <p className="text-[9px] mb-0.5" style={{ color: 'var(--text-4)' }}>关键输出</p>
            <p className="text-[10px] font-medium leading-tight line-clamp-1" style={{ color: 'var(--text-2)' }}>
              {keyOutput}
            </p>
          </div>
        </div>

        <div className="mt-2">
          <span
            className="text-[10px] px-2 py-0.5 rounded-full font-medium"
            style={{ background: `${stage.color}12`, color: stage.color, border: `1px solid ${stage.color}25` }}
          >
            🤖 {aiCount} 个AI机会
          </span>
        </div>
      </button>
    </div>
  )
}

// ─────────────────────────────────────────────
// MAIN EXPORT
// ─────────────────────────────────────────────
export default function FlowDiagram() {
  const navigate = useNavigate()
  const { progress } = useAppContext()

  const isVisited = (id: string) => progress.visitedStages.includes(id)
  const isCompleted = (id: string) => progress.completedStages.includes(id)

  // Rows: 5 → 4 → 4 (serpentine)
  const row1 = stages.slice(0, 5)
  const row2 = stages.slice(5, 9)
  const row3 = stages.slice(9, 13)

  const connectorColor = 'var(--border-2)'

  return (
    <>
      {/* ── DESKTOP ── */}
      <div className="hidden md:block">
        <div className="overflow-x-auto pb-4">
          <div style={{ minWidth: 860 }}>

            {/* Row 1: left → right */}
            <div className="flex items-center gap-0 mb-0">
              {row1.map((stage, idx) => (
                <div key={stage.id} className="flex items-center">
                  <NodeCard
                    stage={stage}
                    isVisited={isVisited(stage.id)}
                    isCompleted={isCompleted(stage.id)}
                    onClick={() => navigate(`/stage/${stage.id}`)}
                    delay={idx * 60}
                  />
                  {idx < row1.length - 1 && (
                    <HArrow color={connectorColor} />
                  )}
                </div>
              ))}
              {/* Right-side down turn */}
              <div className="flex-1 flex justify-end items-end" style={{ minWidth: 32 }}>
                <div style={{ width: 32, marginRight: 8, marginBottom: 0 }}>
                  <svg width="32" height="56" viewBox="0 0 32 56" fill="none">
                    <path
                      d="M4 4 Q28 4 28 28 L28 52"
                      stroke={connectorColor} strokeWidth="1.5" strokeDasharray="4 3"
                      fill="none" strokeLinecap="round"
                    />
                    <path d="M24 48 L28 54 L32 48" stroke={connectorColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Row 2: right → left (reversed display) */}
            <div className="flex items-center gap-0 flex-row-reverse mb-0">
              {row2.map((stage, idx) => (
                <div key={stage.id} className="flex items-center flex-row-reverse">
                  <NodeCard
                    stage={stage}
                    isVisited={isVisited(stage.id)}
                    isCompleted={isCompleted(stage.id)}
                    onClick={() => navigate(`/stage/${stage.id}`)}
                    flipped
                    delay={idx * 60}
                  />
                  {idx < row2.length - 1 && (
                    <HArrow flipped color={connectorColor} />
                  )}
                </div>
              ))}
              {/* Left-side down turn */}
              <div className="flex-1 flex justify-start items-end" style={{ minWidth: 32 }}>
                <div style={{ width: 32, marginLeft: 8 }}>
                  <svg width="32" height="56" viewBox="0 0 32 56" fill="none">
                    <path
                      d="M28 4 Q4 4 4 28 L4 52"
                      stroke={connectorColor} strokeWidth="1.5" strokeDasharray="4 3"
                      fill="none" strokeLinecap="round"
                    />
                    <path d="M0 48 L4 54 L8 48" stroke={connectorColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Row 3: left → right */}
            <div className="flex items-center gap-0">
              {row3.map((stage, idx) => (
                <div key={stage.id} className="flex items-center">
                  <NodeCard
                    stage={stage}
                    isVisited={isVisited(stage.id)}
                    isCompleted={isCompleted(stage.id)}
                    onClick={() => navigate(`/stage/${stage.id}`)}
                    delay={idx * 60}
                  />
                  {idx < row3.length - 1 && (
                    <HArrow color={connectorColor} />
                  )}
                </div>
              ))}
              {/* End: loop-back label */}
              <div className="flex items-center ml-2">
                <svg width="48" height="12" viewBox="0 0 48 12" fill="none">
                  <line x1="0" y1="6" x2="32" y2="6" stroke={connectorColor} strokeWidth="1.5" strokeDasharray="3 2" />
                  <path d="M30 3L35 6L30 9" stroke={connectorColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div
                  className="ml-1 px-2.5 py-1.5 rounded-xl text-[10px] font-medium"
                  style={{ background: '#FEF3C7', color: '#D97706', border: '1px solid #FDE68A' }}
                >
                  复购循环 🔄
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-6 pt-4 mt-2" style={{ borderTop: '1px solid var(--border)' }}>
          {[
            { color: 'var(--border-2)', fill: 'var(--surface-2)', label: '未访问' },
            { color: '#3B82F680', fill: '#3B82F610', label: '已访问' },
            { color: '#22C55E80', fill: '#22C55E10', label: '已完成' },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded" style={{ background: item.fill, border: `1.5px solid ${item.color}` }} />
              <span className="text-[11px]" style={{ color: 'var(--text-3)' }}>{item.label}</span>
            </div>
          ))}
          <div className="flex items-center gap-1.5 ml-auto">
            <div className="w-5 h-px" style={{ background: 'var(--border-2)', borderTop: '1.5px dashed var(--border-2)' }} />
            <span className="text-[11px]" style={{ color: 'var(--text-4)' }}>流程走向</span>
          </div>
          <span className="text-[11px]" style={{ color: 'var(--text-4)' }}>点击节点查看详情 →</span>
        </div>
      </div>

      {/* ── MOBILE: vertical ── */}
      <div className="md:hidden">
        <div className="space-y-0">
          {stages.map((stage, idx) => (
            <MobileNodeCard
              key={stage.id}
              stage={stage}
              isVisited={isVisited(stage.id)}
              isCompleted={isCompleted(stage.id)}
              onClick={() => navigate(`/stage/${stage.id}`)}
              isLast={idx === stages.length - 1}
              delay={idx * 40}
            />
          ))}
        </div>
        {/* Loop-back label */}
        <div className="flex items-center gap-2 pl-12 mt-1">
          <div className="h-px flex-1" style={{ borderTop: '1.5px dashed var(--border-2)' }} />
          <span className="text-[11px] px-2 py-1 rounded-lg" style={{ background: '#FEF3C7', color: '#D97706' }}>
            复购循环 🔄
          </span>
        </div>
      </div>
    </>
  )
}
