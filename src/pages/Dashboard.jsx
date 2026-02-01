import Sidebar from '../components/layout/Sidebar'
import MainContent from '../components/layout/MainContent'
import ContextPanel from '../components/layout/ContextPanel'
import StatusBar from '../components/layout/StatusBar'
import { useTicketStore } from '../stores/ticketStore'

export default function Dashboard() {
  const selectedTicketId = useTicketStore((state) => state.selectedTicketId)

  return (
    <div className="flex flex-col h-screen bg-slate-900">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <MainContent />
        {selectedTicketId && <ContextPanel />}
      </div>
      <StatusBar />
    </div>
  )
}
