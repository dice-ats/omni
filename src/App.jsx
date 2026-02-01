import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import TicketDetail from './pages/TicketDetail'
import AgentView from './pages/AgentView'
import { useAgentSimulation } from './hooks/useAgentSimulation'
import { useIntegrationStore } from './stores/integrationStore'
import { useTicketStore } from './stores/ticketStore'
import { mockLinearTickets, mockJiraTickets } from './data/mockTickets'

function App() {
  // Run the agent simulation
  useAgentSimulation()

  const connect = useIntegrationStore((state) => state.connect)
  const updateTicketCount = useIntegrationStore((state) => state.updateTicketCount)
  const linearConnected = useIntegrationStore((state) => state.integrations.linear.connected)
  const jiraConnected = useIntegrationStore((state) => state.integrations.jira.connected)
  const setTickets = useTicketStore((state) => state.setTickets)

  // Auto-connect both Linear and Jira on startup
  useEffect(() => {
    const allTickets = [...mockLinearTickets, ...mockJiraTickets]

    if (!linearConnected) {
      connect('linear', {
        workspace: 'company',
        team: 'Engineering',
      })
      updateTicketCount('linear', mockLinearTickets.length)
    }

    if (!jiraConnected) {
      connect('jira', {
        url: 'https://company.atlassian.net',
        project: 'AUTH',
      })
      updateTicketCount('jira', mockJiraTickets.length)
    }

    setTickets(allTickets)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/tickets" element={<Dashboard />} />
      <Route path="/agents" element={<Dashboard />} />
      <Route path="/ticket/:ticketId" element={<TicketDetail />} />
      <Route path="/agent/:agentId" element={<AgentView />} />
    </Routes>
  )
}

export default App
