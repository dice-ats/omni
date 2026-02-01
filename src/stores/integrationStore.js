import { create } from 'zustand'

export const useIntegrationStore = create((set) => ({
  integrations: {
    jira: {
      id: 'jira',
      name: 'Jira',
      connected: false,
      url: '',
      project: '',
      lastSync: null,
      ticketCount: 0,
    },
    linear: {
      id: 'linear',
      name: 'Linear',
      connected: false,
      workspace: '',
      team: '',
      lastSync: null,
      ticketCount: 0,
    },
  },

  connect: (integrationId, config) =>
    set((state) => ({
      integrations: {
        ...state.integrations,
        [integrationId]: {
          ...state.integrations[integrationId],
          connected: true,
          ...config,
          lastSync: new Date().toISOString(),
        },
      },
    })),

  disconnect: (integrationId) =>
    set((state) => ({
      integrations: {
        ...state.integrations,
        [integrationId]: {
          ...state.integrations[integrationId],
          connected: false,
          lastSync: null,
          ticketCount: 0,
        },
      },
    })),

  updateTicketCount: (integrationId, count) =>
    set((state) => ({
      integrations: {
        ...state.integrations,
        [integrationId]: {
          ...state.integrations[integrationId],
          ticketCount: count,
        },
      },
    })),

  sync: (integrationId) =>
    set((state) => ({
      integrations: {
        ...state.integrations,
        [integrationId]: {
          ...state.integrations[integrationId],
          lastSync: new Date().toISOString(),
        },
      },
    })),
}))
