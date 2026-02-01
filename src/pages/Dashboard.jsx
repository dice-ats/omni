import Sidebar from '../components/layout/Sidebar'
import MainContent from '../components/layout/MainContent'
import ContextPanel from '../components/layout/ContextPanel'
import StatusBar from '../components/layout/StatusBar'

export default function Dashboard() {
  return (
    <div className="flex flex-col h-screen bg-slate-900">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <MainContent />
        <ContextPanel />
      </div>
      <StatusBar />
    </div>
  )
}
