import { create } from 'zustand'

const createAgent = (id, type) => ({
  id,
  type,
  status: 'idle',
  currentTicketId: null,
  progress: 0,
})

export const useAgentStore = create((set, get) => ({
  agents: [
    createAgent('dev-1', 'dev'),
    createAgent('qa-1', 'qa'),
    createAgent('security-1', 'security'),
  ],

  poolCounts: {
    dev: 1,
    qa: 1,
    security: 1,
  },

  scalePool: (type, delta) =>
    set((state) => {
      const newCount = Math.max(0, Math.min(5, state.poolCounts[type] + delta))
      const currentAgentsOfType = state.agents.filter((a) => a.type === type)
      let newAgents = [...state.agents]

      if (newCount > currentAgentsOfType.length) {
        // Add agents
        const toAdd = newCount - currentAgentsOfType.length
        for (let i = 0; i < toAdd; i++) {
          const newId = `${type}-${currentAgentsOfType.length + i + 1}`
          newAgents.push(createAgent(newId, type))
        }
      } else if (newCount < currentAgentsOfType.length) {
        // Remove idle agents first
        const toRemove = currentAgentsOfType.length - newCount
        let removed = 0
        newAgents = state.agents.filter((a) => {
          if (a.type === type && a.status === 'idle' && removed < toRemove) {
            removed++
            return false
          }
          return true
        })
      }

      return {
        poolCounts: {
          ...state.poolCounts,
          [type]: newCount,
        },
        agents: newAgents,
      }
    }),

  assignTicket: (agentId, ticketId) =>
    set((state) => ({
      agents: state.agents.map((a) =>
        a.id === agentId
          ? { ...a, status: 'working', currentTicketId: ticketId, progress: 0 }
          : a
      ),
    })),

  updateProgress: (agentId, progress) =>
    set((state) => ({
      agents: state.agents.map((a) =>
        a.id === agentId ? { ...a, progress } : a
      ),
    })),

  completeWork: (agentId) =>
    set((state) => ({
      agents: state.agents.map((a) =>
        a.id === agentId
          ? { ...a, status: 'idle', currentTicketId: null, progress: 0 }
          : a
      ),
    })),

  getIdleAgents: (type) => {
    const state = get()
    return state.agents.filter((a) => a.type === type && a.status === 'idle')
  },

  getWorkingAgents: () => {
    const state = get()
    return state.agents.filter((a) => a.status === 'working')
  },

  getAgentsByType: (type) => {
    const state = get()
    return state.agents.filter((a) => a.type === type)
  },
}))
