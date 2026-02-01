import { create } from 'zustand'

export const useTicketStore = create((set, get) => ({
  tickets: [],
  selectedTicketId: null,

  setTickets: (tickets) => set({ tickets }),

  addTicket: (ticket) =>
    set((state) => ({
      tickets: [...state.tickets, ticket],
    })),

  selectTicket: (ticketId) => set({ selectedTicketId: ticketId }),

  getSelectedTicket: () => {
    const state = get()
    return state.tickets.find((t) => t.id === state.selectedTicketId)
  },

  updateTicketStatus: (ticketId, status) =>
    set((state) => ({
      tickets: state.tickets.map((t) =>
        t.id === ticketId ? { ...t, status } : t
      ),
    })),

  updateSubTicket: (ticketId, subTicketType, updates) =>
    set((state) => ({
      tickets: state.tickets.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              subTickets: {
                ...t.subTickets,
                [subTicketType]: {
                  ...t.subTickets[subTicketType],
                  ...updates,
                },
              },
            }
          : t
      ),
    })),

  updateSubTicketStatus: (ticketId, subTicketType, status) =>
    set((state) => ({
      tickets: state.tickets.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              subTickets: {
                ...t.subTickets,
                [subTicketType]: {
                  ...t.subTickets[subTicketType],
                  status,
                },
              },
            }
          : t
      ),
    })),

  updateSubTicketOutput: (ticketId, subTicketType, output) =>
    set((state) => ({
      tickets: state.tickets.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              subTickets: {
                ...t.subTickets,
                [subTicketType]: {
                  ...t.subTickets[subTicketType],
                  output,
                },
              },
            }
          : t
      ),
    })),

  approveTicket: (ticketId) =>
    set((state) => ({
      tickets: state.tickets.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              status: 'ready',
              subTickets: {
                dev: { ...t.subTickets.dev, status: 'decorated' },
                qa: { ...t.subTickets.qa, status: 'decorated' },
                security: { ...t.subTickets.security, status: 'decorated' },
              },
            }
          : t
      ),
    })),

  getTicketsByStatus: (status) => {
    const state = get()
    return state.tickets.filter((t) => t.status === status)
  },

  getReadyTickets: () => {
    const state = get()
    return state.tickets.filter((t) => t.status === 'ready')
  },

  completeTicket: (ticketId) =>
    set((state) => ({
      tickets: state.tickets.map((t) =>
        t.id === ticketId ? { ...t, status: 'done' } : t
      ),
    })),

  rejectTicket: (ticketId) =>
    set((state) => ({
      tickets: state.tickets.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              status: 'decorating',
              subTickets: {
                // Reset to 'decorated' so Dev can be restarted
                dev: { ...t.subTickets.dev, status: 'decorated', output: '' },
                qa: { ...t.subTickets.qa, status: 'decorated', output: '' },
                security: { ...t.subTickets.security, status: 'decorated', output: '' },
              },
            }
          : t
      ),
    })),

  setAiPlan: (ticketId, subTicketType, plan) =>
    set((state) => ({
      tickets: state.tickets.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              subTickets: {
                ...t.subTickets,
                [subTicketType]: {
                  ...t.subTickets[subTicketType],
                  aiPlan: plan,
                },
              },
            }
          : t
      ),
    })),
}))
