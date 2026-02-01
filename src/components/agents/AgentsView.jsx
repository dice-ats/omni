import { useState } from 'react'
import { Play, Settings } from 'lucide-react'
import AgentWorkspaceList from './AgentWorkspaceList'
import AgentSettings from './AgentSettings'

const tabs = [
  { id: 'running', label: 'Running', icon: Play },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export default function AgentsView() {
  const [activeTab, setActiveTab] = useState('running')

  return (
    <div className="h-full flex flex-col">
      {/* Sub-tabs */}
      <div className="flex border-b border-slate-700 bg-slate-800/30 px-4">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors relative ${
                isActive
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Icon size={14} />
              {tab.label}
              {isActive && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />
              )}
            </button>
          )
        })}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4">
        {activeTab === 'running' && <AgentWorkspaceList />}
        {activeTab === 'settings' && <AgentSettingsPanel />}
      </div>
    </div>
  )
}

// Expanded Agent Settings Panel for the tab view
function AgentSettingsPanel() {
  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-white mb-2">Agent Settings</h2>
        <p className="text-sm text-slate-400">
          Configure the number of agents in each pool. Agents automatically pick up ready tickets.
        </p>
      </div>
      <AgentSettings expanded />
    </div>
  )
}
