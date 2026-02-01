import { useState } from 'react'
import { Ticket, Plug } from 'lucide-react'
import TicketQueue from './TicketQueue'
import IntegrationPanel from '../integrations/IntegrationPanel'

const tabs = [
  { id: 'tickets', label: 'Tickets', icon: Ticket },
  { id: 'integrations', label: 'Integrations', icon: Plug },
]

export default function TicketsView() {
  const [activeTab, setActiveTab] = useState('tickets')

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
        {activeTab === 'tickets' && <TicketQueue />}
        {activeTab === 'integrations' && <IntegrationsPanel />}
      </div>
    </div>
  )
}

// Expanded Integrations Panel for the tab view
function IntegrationsPanel() {
  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-white mb-2">Integrations</h2>
        <p className="text-sm text-slate-400">
          Connect your project management tools to sync tickets automatically.
        </p>
      </div>
      <IntegrationPanel expanded />
    </div>
  )
}
