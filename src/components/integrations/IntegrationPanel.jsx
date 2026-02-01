import { useIntegrationStore } from '../../stores/integrationStore'
import { useTicketStore } from '../../stores/ticketStore'
import { mockJiraTickets, mockLinearTickets } from '../../data/mockTickets'
import { Check, X, RefreshCw, ExternalLink } from 'lucide-react'
import { useState } from 'react'

export default function IntegrationPanel({ expanded = false }) {
  const integrations = useIntegrationStore((state) => state.integrations)
  const connect = useIntegrationStore((state) => state.connect)
  const disconnect = useIntegrationStore((state) => state.disconnect)
  const updateTicketCount = useIntegrationStore((state) => state.updateTicketCount)
  const setTickets = useTicketStore((state) => state.setTickets)
  const tickets = useTicketStore((state) => state.tickets)

  const [syncing, setSyncing] = useState(null)

  const handleConnect = async (integrationId) => {
    // Simulate connection
    setSyncing(integrationId)
    await new Promise((r) => setTimeout(r, 1000))

    if (integrationId === 'jira') {
      connect(integrationId, {
        url: 'https://company.atlassian.net',
        project: 'PROJ',
      })
      updateTicketCount(integrationId, mockJiraTickets.length)
      // Add Jira tickets if not already present
      const existingIds = tickets.map((t) => t.id)
      const newTickets = mockJiraTickets.filter((t) => !existingIds.includes(t.id))
      if (newTickets.length > 0) {
        setTickets([...tickets, ...newTickets])
      }
    } else if (integrationId === 'linear') {
      connect(integrationId, {
        workspace: 'company',
        team: 'Engineering',
      })
      updateTicketCount(integrationId, mockLinearTickets.length)
      // Add Linear tickets if not already present
      const existingIds = tickets.map((t) => t.id)
      const newTickets = mockLinearTickets.filter((t) => !existingIds.includes(t.id))
      if (newTickets.length > 0) {
        setTickets([...tickets, ...newTickets])
      }
    }

    setSyncing(null)
  }

  const handleDisconnect = (integrationId) => {
    disconnect(integrationId)
    // Remove tickets from this source
    const sourceTickets = integrationId === 'jira' ? 'jira' : 'linear'
    setTickets(tickets.filter((t) => t.source !== sourceTickets))
  }

  const handleSync = async (integrationId) => {
    setSyncing(integrationId)
    await new Promise((r) => setTimeout(r, 1500))
    setSyncing(null)
  }

  return (
    <div className={expanded ? "space-y-4" : "p-4 space-y-3"}>
      {!expanded && (
        <h3 className="text-xs font-medium text-slate-400 uppercase tracking-wider">
          Integrations
        </h3>
      )}

      <div className={expanded ? "grid grid-cols-2 gap-4" : "space-y-3"}>
      {Object.values(integrations).map((integration) => (
        <div
          key={integration.id}
          className={`p-4 bg-slate-700/50 rounded-lg space-y-3 ${expanded ? 'border border-slate-600' : ''}`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <IntegrationIcon type={integration.id} />
              <span className="text-sm font-medium text-white">
                {integration.name}
              </span>
            </div>
            {integration.connected ? (
              <span className="flex items-center gap-1 text-xs text-green-400">
                <Check size={12} />
                Connected
              </span>
            ) : (
              <span className="text-xs text-slate-500">Not connected</span>
            )}
          </div>

          {integration.connected ? (
            <>
              <div className="text-xs text-slate-400 space-y-1">
                {integration.id === 'jira' && (
                  <>
                    <p className="flex items-center gap-1">
                      <ExternalLink size={10} />
                      {integration.url}
                    </p>
                    <p>Project: {integration.project}</p>
                  </>
                )}
                {integration.id === 'linear' && (
                  <>
                    <p>Workspace: {integration.workspace}</p>
                    <p>Team: {integration.team}</p>
                  </>
                )}
                <p>{integration.ticketCount} tickets synced</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleSync(integration.id)}
                  disabled={syncing === integration.id}
                  className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 bg-slate-600 hover:bg-slate-500 text-white text-xs rounded transition-colors disabled:opacity-50"
                >
                  <RefreshCw
                    size={12}
                    className={syncing === integration.id ? 'animate-spin' : ''}
                  />
                  {syncing === integration.id ? 'Syncing...' : 'Sync'}
                </button>
                <button
                  onClick={() => handleDisconnect(integration.id)}
                  className="flex items-center justify-center gap-1 px-2 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs rounded transition-colors"
                >
                  <X size={12} />
                  Disconnect
                </button>
              </div>
            </>
          ) : (
            <button
              onClick={() => handleConnect(integration.id)}
              disabled={syncing === integration.id}
              className="w-full px-3 py-1.5 bg-blue-500 hover:bg-blue-600 text-white text-xs rounded transition-colors disabled:opacity-50"
            >
              {syncing === integration.id ? 'Connecting...' : 'Connect'}
            </button>
          )}
        </div>
      ))}
      </div>
    </div>
  )
}

function IntegrationIcon({ type }) {
  if (type === 'jira') {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path
          d="M11.571 11.513H0a5.218 5.218 0 0 0 5.232 5.215h2.13v2.057A5.215 5.215 0 0 0 12.575 24V12.518a1.005 1.005 0 0 0-1.005-1.005zm5.723-5.756H5.736a5.215 5.215 0 0 0 5.215 5.214h2.129v2.058a5.218 5.218 0 0 0 5.215 5.214V6.758a1.001 1.001 0 0 0-1.001-1.001zM23 0H11.455a5.215 5.215 0 0 0 5.215 5.215h2.129v2.057A5.215 5.215 0 0 0 24 12.483V1.005A1.005 1.005 0 0 0 23 0z"
          fill="#2684FF"
        />
      </svg>
    )
  }

  if (type === 'linear') {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path
          d="M3.025 12.967a9.07 9.07 0 0 0 8.008 8.008l-8.008-8.008zm-.78 1.94a10.018 10.018 0 0 0 7.848 7.848L2.245 14.907zm-.78 1.94a10.018 10.018 0 0 0 5.907 5.907L1.465 16.847zM1.465 18.787a10.018 10.018 0 0 0 3.968 3.968L1.465 18.787zm20.29-7.754a9.07 9.07 0 0 0-8.008-8.008l8.008 8.008zm.78-1.94a10.018 10.018 0 0 0-7.848-7.848l7.848 7.848zm.78-1.94a10.018 10.018 0 0 0-5.907-5.907l5.907 5.907zm-1 1.94L12 1.245l9.315 9.315v-.467zM12 1.245L2.685 10.56H12V1.245zm0 21.51l9.315-9.315H12v9.315z"
          fill="#5E6AD2"
        />
      </svg>
    )
  }

  return null
}
