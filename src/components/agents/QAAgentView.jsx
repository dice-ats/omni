import { useState, useEffect } from 'react'
import { qaTestResults } from '../../data/mockAgentContent'
import { CheckCircle, XCircle, Clock, AlertTriangle, BarChart3 } from 'lucide-react'

export default function QAAgentView({ agent, ticket }) {
  const [visibleTests, setVisibleTests] = useState(0)
  const results = ticket ? qaTestResults[ticket.id] : null

  useEffect(() => {
    if (agent.status !== 'working' || !results) {
      setVisibleTests(results?.tests?.length || 0)
      return
    }

    // Simulate tests running one by one
    const interval = setInterval(() => {
      setVisibleTests((prev) => {
        if (prev < results.tests.length) {
          return prev + 1
        }
        clearInterval(interval)
        return prev
      })
    }, 800)

    return () => clearInterval(interval)
  }, [agent.status, results])

  if (!results) {
    return (
      <div className="h-full flex items-center justify-center text-slate-400">
        <div className="text-center">
          <Clock size={48} className="mx-auto mb-4 opacity-50" />
          <p>Waiting for test execution...</p>
        </div>
      </div>
    )
  }

  const displayedTests = results.tests.slice(0, visibleTests)

  return (
    <div className="h-full flex">
      {/* Test Results */}
      <div className="flex-1 overflow-auto p-4">
        <h3 className="text-sm font-medium text-white mb-4 flex items-center gap-2">
          <CheckCircle size={16} className="text-agent-qa" />
          Test Execution
        </h3>

        <div className="space-y-2">
          {displayedTests.map((test, index) => (
            <div
              key={index}
              className={`p-3 rounded-lg border ${
                test.status === 'passed'
                  ? 'bg-green-500/5 border-green-500/20'
                  : test.status === 'failed'
                  ? 'bg-red-500/5 border-red-500/20'
                  : 'bg-yellow-500/5 border-yellow-500/20'
              }`}
            >
              <div className="flex items-center gap-2">
                {test.status === 'passed' && (
                  <CheckCircle size={14} className="text-green-400" />
                )}
                {test.status === 'failed' && (
                  <XCircle size={14} className="text-red-400" />
                )}
                {test.status === 'skipped' && (
                  <AlertTriangle size={14} className="text-yellow-400" />
                )}
                <span className="text-sm text-white">{test.name}</span>
              </div>
              {test.error && (
                <p className="text-xs text-red-400 mt-2 font-mono">{test.error}</p>
              )}
              {test.reason && (
                <p className="text-xs text-yellow-400 mt-2">{test.reason}</p>
              )}
            </div>
          ))}

          {agent.status === 'working' && visibleTests < results.tests.length && (
            <div className="p-3 rounded-lg border border-slate-700 bg-slate-800/50 animate-pulse">
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-slate-400" />
                <span className="text-sm text-slate-400">Running tests...</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Summary Panel */}
      <div className="w-72 border-l border-slate-700 bg-slate-900/50 p-4">
        <h3 className="text-sm font-medium text-white mb-4 flex items-center gap-2">
          <BarChart3 size={16} className="text-agent-qa" />
          Summary
        </h3>

        {/* Test Summary */}
        <div className="p-3 bg-slate-800 rounded-lg mb-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs text-slate-400">Total Tests</p>
              <p className="text-xl font-bold text-white">{results.summary.total}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Duration</p>
              <p className="text-xl font-bold text-white">{results.summary.duration}</p>
            </div>
          </div>

          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-green-400">Passed</span>
              <span className="text-sm font-mono text-white">{results.summary.passed}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-red-400">Failed</span>
              <span className="text-sm font-mono text-white">{results.summary.failed}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-yellow-400">Skipped</span>
              <span className="text-sm font-mono text-white">{results.summary.skipped}</span>
            </div>
          </div>
        </div>

        {/* Coverage */}
        <h4 className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-3">
          Code Coverage
        </h4>
        <div className="space-y-3">
          {Object.entries(results.coverage).map(([key, value]) => (
            <div key={key}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-slate-300 capitalize">{key}</span>
                <span className={`text-xs font-mono ${
                  value >= 80 ? 'text-green-400' : value >= 60 ? 'text-yellow-400' : 'text-red-400'
                }`}>
                  {value}%
                </span>
              </div>
              <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    value >= 80 ? 'bg-green-400' : value >= 60 ? 'bg-yellow-400' : 'bg-red-400'
                  }`}
                  style={{ width: `${value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
