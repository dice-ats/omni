import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import TicketDetail from './pages/TicketDetail'
import AgentView from './pages/AgentView'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/ticket/:ticketId" element={<TicketDetail />} />
      <Route path="/agent/:agentId" element={<AgentView />} />
    </Routes>
  )
}

export default App
