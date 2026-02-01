import { useState, useEffect, useRef } from 'react'
import Editor from '@monaco-editor/react'
import { devCodeSamples } from '../../data/mockAgentContent'
import { FileCode, FolderTree, Terminal } from 'lucide-react'

export default function DevAgentView({ agent, ticket }) {
  const [displayedCode, setDisplayedCode] = useState('')
  const [currentLine, setCurrentLine] = useState(0)
  const fullCode = ticket ? devCodeSamples[ticket.id] || getDefaultCode() : getDefaultCode()
  const intervalRef = useRef(null)

  useEffect(() => {
    if (agent.status !== 'working') {
      setDisplayedCode(fullCode)
      return
    }

    // Typing animation
    const lines = fullCode.split('\n')
    let lineIndex = 0
    let charIndex = 0
    let currentText = ''

    intervalRef.current = setInterval(() => {
      if (lineIndex < lines.length) {
        const line = lines[lineIndex]
        if (charIndex < line.length) {
          currentText += line[charIndex]
          charIndex++
        } else {
          currentText += '\n'
          lineIndex++
          charIndex = 0
          setCurrentLine(lineIndex)
        }
        setDisplayedCode(currentText)
      } else {
        clearInterval(intervalRef.current)
      }
    }, 10) // Fast typing speed

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [agent.status, fullCode])

  const files = [
    { name: 'auth/config.js', type: 'file', status: 'new' },
    { name: 'services/authService.js', type: 'file', status: 'new' },
    { name: 'components/LoginButton.jsx', type: 'file', status: 'new' },
    { name: 'components/AuthCallback.jsx', type: 'file', status: 'new' },
    { name: 'components/ProtectedRoute.jsx', type: 'file', status: 'new' },
  ]

  return (
    <div className="h-full flex">
      {/* File tree */}
      <div className="w-56 border-r border-slate-700 bg-slate-900/50 p-3">
        <div className="flex items-center gap-2 mb-3 text-xs text-slate-400">
          <FolderTree size={14} />
          <span>Files to create</span>
        </div>
        <div className="space-y-1">
          {files.map((file, index) => (
            <div
              key={file.name}
              className={`flex items-center gap-2 px-2 py-1 rounded text-sm ${
                index <= currentLine / 10 ? 'text-white' : 'text-slate-500'
              }`}
            >
              <FileCode size={14} className="text-agent-dev" />
              <span className="truncate">{file.name}</span>
              {file.status === 'new' && index <= currentLine / 10 && (
                <span className="text-xs text-green-400 ml-auto">+</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Code editor */}
      <div className="flex-1 flex flex-col">
        <div className="px-4 py-2 border-b border-slate-700 bg-slate-800/50 flex items-center gap-2">
          <FileCode size={14} className="text-agent-dev" />
          <span className="text-sm text-slate-300">Generated Code</span>
          {agent.status === 'working' && (
            <span className="text-xs text-yellow-400 ml-auto animate-pulse">
              Writing code...
            </span>
          )}
        </div>
        <div className="flex-1">
          <Editor
            height="100%"
            defaultLanguage="javascript"
            theme="vs-dark"
            value={displayedCode}
            options={{
              readOnly: true,
              minimap: { enabled: false },
              fontSize: 12,
              lineNumbers: 'on',
              scrollBeyondLastLine: false,
              wordWrap: 'on',
              automaticLayout: true,
            }}
          />
        </div>

        {/* Terminal output */}
        <div className="h-32 border-t border-slate-700 bg-slate-900 p-3 overflow-auto">
          <div className="flex items-center gap-2 mb-2 text-xs text-slate-400">
            <Terminal size={14} />
            <span>Agent Output</span>
          </div>
          <div className="font-mono text-xs text-slate-300 space-y-1">
            <p className="text-green-400">$ Starting code generation...</p>
            {agent.progress > 10 && <p>Creating auth/config.js...</p>}
            {agent.progress > 30 && <p>Creating services/authService.js...</p>}
            {agent.progress > 50 && <p>Creating components/LoginButton.jsx...</p>}
            {agent.progress > 70 && <p>Creating components/AuthCallback.jsx...</p>}
            {agent.progress > 90 && <p>Creating components/ProtectedRoute.jsx...</p>}
            {agent.progress === 100 && (
              <p className="text-green-400">All files generated successfully!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function getDefaultCode() {
  return `// Waiting for ticket assignment...
// The development agent will generate code here.

// Example output:
export function example() {
  return "Hello, World!";
}
`
}
