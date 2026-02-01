import { useAgentStore } from '../../stores/agentStore'
import { Plus, Minus, Bot } from 'lucide-react'

const agentTypes = [
  { type: 'dev', label: 'Development', color: 'bg-agent-dev', description: 'Code generation and file changes' },
  { type: 'qa', label: 'QA Testing', color: 'bg-agent-qa', description: 'Test cases and coverage' },
  { type: 'security', label: 'Security', color: 'bg-agent-security', description: 'Risk analysis and mitigation' },
]

export default function AgentSettings({ expanded = false }) {
  const poolCounts = useAgentStore((state) => state.poolCounts)
  const agents = useAgentStore((state) => state.agents)
  const scalePool = useAgentStore((state) => state.scalePool)

  return (
    <div className={expanded ? "space-y-4" : "p-4 space-y-4"}>
      {!expanded && (
        <div className="flex items-center gap-2 mb-2">
          <Bot size={16} className="text-slate-400" />
          <h3 className="text-xs font-medium text-slate-400 uppercase tracking-wider">
            Agent Pools
          </h3>
        </div>
      )}

      <div className={expanded ? "grid grid-cols-3 gap-4" : "space-y-3"}>

      {agentTypes.map(({ type, label, color, description }) => {
        const count = poolCounts[type]
        const working = agents.filter((a) => a.type === type && a.status === 'working').length
        const idle = agents.filter((a) => a.type === type && a.status === 'idle').length

        return (
          <div
            key={type}
            className={`p-4 bg-slate-700/50 rounded-lg space-y-3 ${expanded ? 'border border-slate-600' : ''}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${color}`} />
                <span className="text-sm font-medium text-white">{label}</span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => scalePool(type, -1)}
                  disabled={count <= 0}
                  className="p-1 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400 transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="w-6 text-center text-sm font-mono text-white">
                  {count}
                </span>
                <button
                  onClick={() => scalePool(type, 1)}
                  disabled={count >= 5}
                  className="p-1 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400 transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <p className="text-xs text-slate-500">{description}</p>

            <div className="flex items-center gap-3 text-xs">
              <span className="text-yellow-400">{working} working</span>
              <span className="text-green-400">{idle} idle</span>
            </div>
          </div>
        )
      })}
      </div>

      <div className="pt-2 border-t border-slate-700">
        <p className="text-xs text-slate-500">
          Scale agent pools up to 5 per type. Idle agents will automatically pick up
          ready tickets.
        </p>
      </div>
    </div>
  )
}
