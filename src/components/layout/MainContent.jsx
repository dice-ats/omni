import { useLocation } from 'react-router-dom'
import { LayoutDashboard, Ticket, Bot } from 'lucide-react'
import TicketsView from '../tickets/TicketsView'
import AgentsView from '../agents/AgentsView'
import DashboardOverview from '../dashboard/DashboardOverview'

const pages = {
  dashboard: { label: 'Dashboard', icon: LayoutDashboard, description: 'Overview of tickets and agents' },
  tickets: { label: 'Tickets', icon: Ticket, description: 'Manage and process tickets' },
  agents: { label: 'Agents', icon: Bot, description: 'Monitor and configure agents' },
}

export default function MainContent() {
  const location = useLocation()

  // Determine active page based on pathname
  const getActivePage = () => {
    if (location.pathname === '/agents') return 'agents'
    if (location.pathname === '/tickets') return 'tickets'
    return 'dashboard'
  }

  const activePage = getActivePage()
  const page = pages[activePage]
  const Icon = page.icon

  return (
    <main className="flex-1 flex flex-col overflow-hidden">
      {/* Page Header */}
      <div className="px-6 py-4 border-b border-slate-700 bg-slate-800/50">
        <div className="flex items-center gap-3">
          <Icon size={24} className="text-slate-400" />
          <div>
            <h1 className="text-xl font-semibold text-white">{page.label}</h1>
            <p className="text-sm text-slate-400">{page.description}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {activePage === 'dashboard' && (
          <div className="h-full overflow-auto p-4">
            <DashboardOverview />
          </div>
        )}
        {activePage === 'tickets' && <TicketsView />}
        {activePage === 'agents' && <AgentsView />}
      </div>
    </main>
  )
}
