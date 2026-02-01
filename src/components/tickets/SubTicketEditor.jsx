import { useState, useEffect, useRef } from 'react'
import { useTicketStore } from '../../stores/ticketStore'
import { Edit3, Save, X, Sparkles, Loader2, CheckCircle } from 'lucide-react'
import { aiPlans } from '../../data/mockTickets'

export default function SubTicketEditor({ ticket, subTicketType, subTicket }) {
  const [isEditing, setIsEditing] = useState(false)
  const [notes, setNotes] = useState(subTicket.userNotes)
  const [isGenerating, setIsGenerating] = useState(false)
  const [displayedPlan, setDisplayedPlan] = useState(subTicket.aiPlan)
  const updateSubTicket = useTicketStore((state) => state.updateSubTicket)
  const updateSubTicketStatus = useTicketStore((state) => state.updateSubTicketStatus)
  const setAiPlan = useTicketStore((state) => state.setAiPlan)
  const generationRef = useRef(null)

  const isReviewed = subTicket.status === 'decorated' || subTicket.userNotes.trim() !== ''
  const canMarkReviewed = !isGenerating && (displayedPlan || subTicket.aiPlan) && !isReviewed

  // Check if we need to generate the AI plan
  useEffect(() => {
    // If the plan is empty and we have a plan to generate, start the animation
    if (!subTicket.aiPlan && aiPlans[ticket.id]?.[subTicketType]) {
      setIsGenerating(true)
      setDisplayedPlan('')

      const fullPlan = aiPlans[ticket.id][subTicketType]
      let currentIndex = 0

      // Clear any existing interval
      if (generationRef.current) {
        clearInterval(generationRef.current)
      }

      // Typing animation at 20ms per character
      generationRef.current = setInterval(() => {
        if (currentIndex < fullPlan.length) {
          currentIndex++
          setDisplayedPlan(fullPlan.slice(0, currentIndex))
        } else {
          // Generation complete
          clearInterval(generationRef.current)
          generationRef.current = null
          setIsGenerating(false)
          // Update the store with the full plan
          setAiPlan(ticket.id, subTicketType, fullPlan)
        }
      }, 15) // 15ms for faster typing
    } else {
      // Plan already exists, just display it
      setDisplayedPlan(subTicket.aiPlan)
    }

    // Cleanup on unmount
    return () => {
      if (generationRef.current) {
        clearInterval(generationRef.current)
      }
    }
  }, [ticket.id, subTicketType, subTicket.aiPlan, setAiPlan])

  // Update notes when switching tabs
  useEffect(() => {
    setNotes(subTicket.userNotes)
  }, [subTicket.userNotes, subTicketType])

  const handleSave = () => {
    updateSubTicket(ticket.id, subTicketType, { userNotes: notes })
    setIsEditing(false)
  }

  const handleCancel = () => {
    setNotes(subTicket.userNotes)
    setIsEditing(false)
  }

  const handleMarkReviewed = () => {
    updateSubTicketStatus(ticket.id, subTicketType, 'decorated')
  }

  const agentColors = {
    dev: 'border-agent-dev/30',
    qa: 'border-agent-qa/30',
    security: 'border-agent-security/30',
  }

  const agentBgColors = {
    dev: 'bg-agent-dev',
    qa: 'bg-agent-qa',
    security: 'bg-agent-security',
  }

  return (
    <div className="space-y-4">
      {/* AI Generated Plan */}
      <div className={`p-4 bg-slate-800/50 border ${agentColors[subTicketType]} rounded-lg`}>
        <div className="flex items-center gap-2 mb-3">
          {isGenerating ? (
            <Loader2 size={14} className="text-purple-400 animate-spin" />
          ) : (
            <Sparkles size={14} className="text-purple-400" />
          )}
          <h3 className="text-sm font-medium text-white">AI-Generated Plan</h3>
          <span className="text-xs text-slate-500 ml-auto">
            {isGenerating ? 'Generating...' : 'Auto-generated'}
          </span>
        </div>
        <div className="prose prose-sm prose-invert max-w-none">
          {!displayedPlan && !isGenerating ? (
            <div className="flex items-center gap-2 text-slate-500 text-sm py-4">
              <Loader2 size={14} className="animate-spin" />
              <span>Waiting for AI analysis...</span>
            </div>
          ) : (
            <pre className="text-xs text-slate-300 whitespace-pre-wrap font-mono bg-slate-900/50 p-3 rounded overflow-x-auto min-h-[100px]">
              {displayedPlan}
              {isGenerating && <span className="animate-pulse">▋</span>}
            </pre>
          )}
        </div>
      </div>

      {/* User Notes */}
      <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-white">Your Notes & Modifications</h3>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors"
            >
              <Edit3 size={12} />
              Edit
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={handleCancel}
                className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors"
              >
                <X size={12} />
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex items-center gap-1 text-xs text-green-400 hover:text-green-300 transition-colors"
              >
                <Save size={12} />
                Save
              </button>
            </div>
          )}
        </div>

        {isEditing ? (
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add your notes, modifications, or additional requirements for this sub-ticket..."
            className="w-full h-32 px-3 py-2 bg-slate-900 border border-slate-600 rounded text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 resize-none"
          />
        ) : (
          <div className="text-sm text-slate-400">
            {subTicket.userNotes || (
              <span className="italic">No notes added yet. Click Edit to add your modifications.</span>
            )}
          </div>
        )}
      </div>

      {/* Output (if any) */}
      {subTicket.output && (
        <div className="p-4 bg-slate-800/50 border border-green-500/30 rounded-lg">
          <h3 className="text-sm font-medium text-white mb-3">Agent Output</h3>
          <pre className="text-xs text-slate-300 whitespace-pre-wrap font-mono bg-slate-900/50 p-3 rounded overflow-x-auto max-h-96 overflow-y-auto">
            {subTicket.output}
          </pre>
        </div>
      )}

      {/* Status and Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-500">Status:</span>
          <span
            className={`${
              subTicket.status === 'complete'
                ? 'text-green-400'
                : subTicket.status === 'in-progress'
                ? 'text-yellow-400'
                : subTicket.status === 'decorated'
                ? 'text-blue-400'
                : 'text-slate-400'
            }`}
          >
            {subTicket.status}
          </span>
          {isReviewed && (
            <span className="flex items-center gap-1 text-green-400">
              <CheckCircle size={12} />
              Ready
            </span>
          )}
        </div>

        {/* Mark as Reviewed button */}
        {canMarkReviewed && subTicket.status === 'pending' && (
          <button
            onClick={handleMarkReviewed}
            className={`flex items-center gap-2 px-3 py-1.5 ${agentBgColors[subTicketType]} hover:opacity-90 text-white text-xs font-medium rounded-lg transition-all`}
          >
            <CheckCircle size={12} />
            Mark as Reviewed
          </button>
        )}
      </div>
    </div>
  )
}
