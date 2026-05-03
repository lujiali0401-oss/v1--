import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { stages } from '../data/stages'
import { useAppContext } from '../App'
import FlowMap from '../components/FlowMap'
import FlowDiagram from '../components/FlowDiagram'

type FlowView = 'card' | 'diagram'

export default function Home() {
  const navigate = useNavigate()
  const { progress } = useAppContext()
  const [flowView, setFlowView] = useState<FlowView>('diagram')

  const totalAI   = stages.reduce((sum, s) => sum + s.aiOpportunities.length, 0)
  const totalSOP  = stages.reduce((sum, s) => sum + s.sops.length, 0)
  const totalRoles = stages.reduce((sum, s) => sum + s.roles.length, 0)
  const completedCount = progress.completedStages.length

  const USERS = [
    { role: 'ITBP 信息化业务伙伴', desc: '理解业务语言，推动数字化项目落地', icon: '💼', color: '#3B82F6', bg: '#DBEAFE' },
    { role: 'CIO / 数字化负责人', desc: '掌握全链路，制定数字化路线图', icon: '🎯', color: '#8B5CF6', bg: '#EDE9FE' },
    { role: '企业老板 / 业务负责人', desc: '识别业务短板，评估AI投入价值', icon: '📊', color: '#10B981', bg: '#D1FAE5' },
    { role: 'AI / RPA 方案顾问', desc: '建立领域知识，精准定位AI机会点', icon: '🤖', color: '#F97316', bg: '#FEF3C7' },
    { role: '售前 / 实施顾问', desc: '快速了解制造业流程，提升沟通质量', icon: '🚀', color: '#06B6D4', bg: '#E0F2FE' },
    { role: '客户成功经理', desc: '深度理解客户场景，挖掘增值机会', icon: '⭐', color: '#EC4899', bg: '#FCE7F3' },
  ]

  return (
    <div className="space-y-10 animate-fade-in">

      {/* ── Hero ── */}
      <section className="relative rounded-3xl overflow-hidden" style={{ minHeight: 300 }}>
        <div className="absolute inset-0 hero-mesh" />
        <div className="absolute inset-0 grid-pattern" />
        {/* Floating orbs */}
        <div className="absolute top-8 right-16 w-40 h-40 rounded-full opacity-20 animate-float"
          style={{ background: 'radial-gradient(circle, #3B82F6, transparent)', animationDelay: '0s' }} />
        <div className="absolute bottom-4 right-40 w-24 h-24 rounded-full opacity-15 animate-float"
          style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)', animationDelay: '2s' }} />
        <div className="absolute top-16 right-64 w-16 h-16 rounded-full opacity-10 animate-float"
          style={{ background: 'radial-gradient(circle, #10B981, transparent)', animationDelay: '4s' }} />

        <div className="relative px-6 sm:px-10 py-12">
          {/* Labels */}
          <div className="inline-flex items-center gap-2 mb-5 animate-slide-up flex-wrap">
            <span className="px-3 py-1 rounded-full text-xs font-semibold"
              style={{ background: '#DBEAFE', color: '#2563EB', border: '1px solid #BFDBFE' }}>
              Manufacturing Knowledge Base
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium"
              style={{ background: '#D1FAE5', color: '#059669', border: '1px solid #A7F3D0' }}>
              v1.0 · 13 业务节点
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-4 animate-slide-up delay-75"
            style={{ color: 'var(--text-1)' }}>
            制造业业务全链路<br />
            <span className="text-gradient-blue">AI 数字化机会图谱</span>
          </h1>
          <p className="text-sm sm:text-base leading-relaxed max-w-xl mb-8 animate-slide-up delay-150"
            style={{ color: 'var(--text-2)' }}>
            覆盖从获客到复购的{' '}
            <span className="font-semibold" style={{ color: 'var(--blue)' }}>13 个核心业务节点</span>，
            帮助 ITBP、CIO 和 AI 顾问快速建立制造业认知，精准识别数字化与 AI 化机会。
          </p>

          {/* Stats pills */}
          <div className="flex flex-wrap gap-3 animate-slide-up delay-200">
            {[
              { value: '13',                  label: '业务节点',   color: '#3B82F6', bg: '#DBEAFE' },
              { value: totalRoles.toString(),  label: '岗位角色',   color: '#8B5CF6', bg: '#EDE9FE' },
              { value: totalSOP.toString(),    label: 'SOP流程',    color: '#10B981', bg: '#D1FAE5' },
              { value: totalAI.toString(),     label: 'AI机会点',   color: '#F97316', bg: '#FEF3C7' },
              { value: `${completedCount}/13`, label: '已完成',     color: '#06B6D4', bg: '#E0F2FE' },
            ].map(s => (
              <div key={s.label} className="stat-pill">
                <span className="text-xl font-bold font-mono" style={{ color: s.color }}>{s.value}</span>
                <span className="text-[11px]" style={{ color: 'var(--text-3)' }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 全链路流程图（含视图切换）── */}
      <section className="animate-slide-up delay-200">
        {/* Section header + toggle */}
        <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
          <div className="section-header mb-0">
            <div className="section-header-icon" style={{ background: '#3B82F612', border: '1px solid #3B82F625', color: '#3B82F6' }}>
              🗺
            </div>
            <div>
              <h2 className="text-base font-semibold" style={{ color: 'var(--text-1)' }}>制造业全链路流程图</h2>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-3)' }}>
                市场获客 → 客户询盘 → … → 复购经营 · 13 个核心节点
              </p>
            </div>
          </div>

          {/* View toggle */}
          <div className="tab-bar flex-shrink-0" style={{ padding: 3, gap: 2 }}>
            <button
              onClick={() => setFlowView('diagram')}
              className={`tab-btn ${flowView === 'diagram' ? 'active' : ''}`}
              style={{ fontSize: 12, padding: '6px 12px', gap: 5 }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="3" width="8" height="8" rx="2" />
                <rect x="14" y="3" width="8" height="8" rx="2" />
                <rect x="2" y="13" width="8" height="8" rx="2" />
                <path d="M10 7h4M22 7v6a4 4 0 01-4 4h-4" strokeLinecap="round" />
              </svg>
              流程图视图
            </button>
            <button
              onClick={() => setFlowView('card')}
              className={`tab-btn ${flowView === 'card' ? 'active' : ''}`}
              style={{ fontSize: 12, padding: '6px 12px', gap: 5 }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
              </svg>
              卡片视图
            </button>
          </div>
        </div>

        {/* Flow content */}
        <div className="card p-5 sm:p-6">
          {flowView === 'diagram' ? (
            <FlowDiagram />
          ) : (
            <FlowMap />
          )}
        </div>
      </section>

      {/* ── 目标用户 ── */}
      <section className="animate-slide-up delay-300">
        <SectionHeader icon="👥" title="适合哪些人使用" color="#8B5CF6" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {USERS.map((item, i) => (
            <div key={item.role} className="card p-4 card-hover group animate-slide-up"
              style={{ animationDelay: `${i * 60}ms` }}>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 transition-transform group-hover:scale-110"
                  style={{ background: item.bg, border: `1px solid ${item.color}25` }}>
                  {item.icon}
                </div>
                <div>
                  <p className="text-sm font-semibold mb-1" style={{ color: 'var(--text-1)' }}>{item.role}</p>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-3)' }}>{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 快速入口 ── */}
      <section className="animate-slide-up delay-300">
        <SectionHeader icon="⚡" title="快速进入业务节点" subtitle="13 个核心节点全覆盖" color="#F97316" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {stages.map((stage, i) => {
            const isVisited = progress.visitedStages.includes(stage.id)
            const isCompleted = progress.completedStages.includes(stage.id)
            return (
              <button
                key={stage.id}
                onClick={() => navigate(`/stage/${stage.id}`)}
                className="card card-hover group p-4 text-left flex flex-col gap-3 animate-scale-in"
                style={{
                  animationDelay: `${i * 40}ms`,
                  borderColor: isCompleted ? `${stage.color}50` : undefined,
                  boxShadow: isCompleted ? `0 4px 16px ${stage.color}15` : undefined,
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg transition-transform group-hover:scale-110"
                    style={{ background: `${stage.color}15`, border: `1.5px solid ${stage.color}30` }}>
                    {stage.icon}
                  </div>
                  {isCompleted
                    ? <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full"
                        style={{ background: '#D1FAE5', color: '#059669' }}>✓</span>
                    : isVisited
                    ? <span className="w-2 h-2 rounded-full" style={{ background: stage.color }} />
                    : null}
                </div>
                <div>
                  <p className="text-xs font-mono mb-0.5" style={{ color: 'var(--text-4)' }}>
                    {String(stage.order).padStart(2, '0')}
                  </p>
                  <p className="text-sm font-semibold leading-tight transition-colors group-hover:text-blue-600"
                    style={{ color: 'var(--text-1)' }}>
                    {stage.name}
                  </p>
                </div>
                <div className="flex gap-1.5 flex-wrap">
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full"
                    style={{ background: 'var(--surface-2)', color: 'var(--text-3)', border: '1px solid var(--border)' }}>
                    {stage.roles.length} 岗位
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full"
                    style={{ background: `${stage.color}12`, color: stage.color, border: `1px solid ${stage.color}25` }}>
                    {stage.aiOpportunities.length} AI
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* ── 使用指南 ── */}
      <section className="animate-slide-up delay-400 pb-4">
        <SectionHeader icon="📖" title="如何使用本系统" color="#10B981" />
        <div className="card p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: '01', title: '了解业务全貌', desc: '从流程图视图浏览 13 个核心节点，建立制造业整体认知框架', icon: '🗺', color: '#3B82F6', bg: '#DBEAFE' },
              { step: '02', title: '深入单个节点', desc: '进入感兴趣的节点，查看岗位职责、SOP 流程与 AI 机会，收藏重点内容', icon: '🔬', color: '#8B5CF6', bg: '#EDE9FE' },
              { step: '03', title: '标记学习进度', desc: '访问节点自动记录，手动标记"已掌握"，在进度页查看完成情况', icon: '✅', color: '#10B981', bg: '#D1FAE5' },
            ].map((item, i) => (
              <div key={item.step} className={`flex gap-4 ${i > 0 ? 'md:border-l md:pl-6' : ''}`}
                style={{ borderColor: 'var(--border)' }}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: item.bg, border: `1px solid ${item.color}25` }}>
                  {item.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded"
                      style={{ background: item.bg, color: item.color }}>
                      {item.step}
                    </span>
                    <p className="text-sm font-semibold" style={{ color: 'var(--text-1)' }}>{item.title}</p>
                  </div>
                  <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-3)' }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function SectionHeader({ icon, title, subtitle, color }: { icon: string; title: string; subtitle?: string; color: string }) {
  return (
    <div className="section-header">
      <div className="section-header-icon" style={{ background: `${color}12`, border: `1px solid ${color}25`, color }}>
        {icon}
      </div>
      <div>
        <h2 className="text-base font-semibold" style={{ color: 'var(--text-1)' }}>{title}</h2>
        {subtitle && <p className="text-xs mt-0.5" style={{ color: 'var(--text-3)' }}>{subtitle}</p>}
      </div>
    </div>
  )
}
