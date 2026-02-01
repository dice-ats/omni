import { useEffect, useRef } from 'react'
import { useAgentStore } from '../stores/agentStore'
import { useTicketStore } from '../stores/ticketStore'

export function useAgentSimulation() {
  const intervalRef = useRef(null)

  useEffect(() => {
    // Main simulation loop - uses getState() to always get fresh state
    intervalRef.current = setInterval(() => {
      const { agents, assignTicket, updateProgress, completeWork } = useAgentStore.getState()
      const { tickets, updateTicketStatus, updateSubTicketStatus, updateSubTicketOutput } = useTicketStore.getState()

      // Find idle agents and ready tickets
      const idleAgents = agents.filter((a) => a.status === 'idle')
      const readyTickets = tickets.filter((t) => t.status === 'ready')

      // Assign tickets to idle agents
      for (const agent of idleAgents) {
        // Find a ready ticket that needs this agent type
        const ticket = readyTickets.find((t) => {
          const subTicket = t.subTickets[agent.type]
          return subTicket.status === 'decorated'
        })

        if (ticket) {
          // Assign the ticket to the agent
          assignTicket(agent.id, ticket.id)
          updateSubTicketStatus(ticket.id, agent.type, 'in-progress')

          // Update ticket status if not already in progress
          if (ticket.status === 'ready') {
            updateTicketStatus(ticket.id, 'in-progress')
          }
        }
      }

      // Update progress for working agents
      const workingAgents = agents.filter((a) => a.status === 'working')
      for (const agent of workingAgents) {
        const newProgress = Math.min(100, agent.progress + Math.random() * 5 + 2)
        updateProgress(agent.id, Math.round(newProgress))

        // Check if work is complete
        if (newProgress >= 100) {
          // Mark sub-ticket as complete
          updateSubTicketStatus(agent.currentTicketId, agent.type, 'complete')

          // Add some output
          const outputs = {
            dev: 'Code generation complete. All files created successfully.',
            qa: 'All tests passed. Coverage thresholds met.',
            security: 'Security analysis complete. See findings for details.',
          }
          updateSubTicketOutput(agent.currentTicketId, agent.type, outputs[agent.type])

          // Complete the agent's work
          completeWork(agent.id)

          // Check if all sub-tickets are complete
          const ticket = tickets.find((t) => t.id === agent.currentTicketId)
          if (ticket) {
            const allDone = Object.values(ticket.subTickets).every(
              (st) => st.status === 'complete'
            )

            if (allDone) {
              updateTicketStatus(ticket.id, 'review')
            }
          }
        }
      }
    }, 500) // Run every 500ms

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  return null
}
