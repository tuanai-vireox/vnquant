'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Terminal as TerminalIcon, Send, Trash2 } from 'lucide-react'

interface TerminalLine {
  id: number
  text: string
  type: 'input' | 'output' | 'error'
  timestamp: Date
}

export default function RetroTerminal() {
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      text: 'VNQUANT Terminal v1.0.0 - Ready for commands',
      type: 'output',
      timestamp: new Date()
    },
    {
      id: 2,
      text: 'Type "help" for available commands',
      type: 'output',
      timestamp: new Date()
    }
  ])
  const [currentInput, setCurrentInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const terminalRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const commands = {
    help: () => [
      'Available commands:',
      '  analyze <symbol> - Analyze stock data',
      '  chart <symbol> - Display price chart',
      '  news <symbol> - Get latest news',
      '  portfolio - Show portfolio',
      '  clear - Clear terminal',
      '  quit - Exit terminal'
    ],
    analyze: (symbol: string) => [
      `Analyzing ${symbol.toUpperCase()}...`,
      'Market Cap: $2.4T',
      'P/E Ratio: 24.5',
      '52W High: $180.50',
      '52W Low: $120.30',
      'Current Price: $165.80',
      'Recommendation: BUY'
    ],
    chart: (symbol: string) => [
      `Loading chart for ${symbol.toUpperCase()}...`,
      'Chart data loaded successfully',
      'Displaying 1-year price movement'
    ],
    news: (symbol: string) => [
      `Latest news for ${symbol.toUpperCase()}:`,
      '1. Strong Q4 earnings beat expectations',
      '2. New product launch scheduled for Q1',
      '3. Analyst upgrades target price to $200'
    ],
    portfolio: () => [
      'Portfolio Summary:',
      'Total Value: $125,430.50',
      'Day Change: +$2,340.20 (+1.89%)',
      'Positions:',
      '  AAPL: 100 shares @ $165.80',
      '  MSFT: 50 shares @ $380.20',
      '  GOOGL: 25 shares @ $2,850.30'
    ],
    clear: () => []
  }

  const executeCommand = (input: string) => {
    const [command, ...args] = input.trim().split(' ')
    const symbol = args.join(' ')

    // Add input line
    const inputLine: TerminalLine = {
      id: Date.now(),
      text: `> ${input}`,
      type: 'input',
      timestamp: new Date()
    }

    setLines(prev => [...prev, inputLine])

    // Execute command
    setTimeout(() => {
      if (command === 'clear') {
        setLines([])
        return
      }

      if (command === 'quit') {
        setLines(prev => [...prev, {
          id: Date.now() + 1,
          text: 'Terminal session ended.',
          type: 'output',
          timestamp: new Date()
        }])
        return
      }

      const commandFn = commands[command as keyof typeof commands]
      if (commandFn) {
        const output = commandFn(symbol)
        const outputLines: TerminalLine[] = output.map((text, index) => ({
          id: Date.now() + index + 1,
          text,
          type: 'output',
          timestamp: new Date()
        }))
        setLines(prev => [...prev, ...outputLines])
      } else {
        setLines(prev => [...prev, {
          id: Date.now() + 1,
          text: `Command not found: ${command}. Type "help" for available commands.`,
          type: 'error',
          timestamp: new Date()
        }])
      }
    }, 500)

    setCurrentInput('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      executeCommand(currentInput)
    }
  }

  const clearTerminal = () => {
    setLines([])
  }

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [lines])

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  return (
    <div className="terminal-window">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <TerminalIcon className="w-5 h-5 text-retro-green" />
          <span className="retro-text text-lg">TERMINAL</span>
        </div>
        <button
          onClick={clearTerminal}
          className="retro-button p-2"
          title="Clear terminal"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div
        ref={terminalRef}
        className="h-80 overflow-y-auto bg-black rounded border-2 border-retro-border p-4 font-mono text-sm"
        style={{ fontFamily: 'Courier New, monospace' }}
      >
        {lines.map((line) => (
          <motion.div
            key={line.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className={`mb-1 ${
              line.type === 'input'
                ? 'text-retro-green'
                : line.type === 'error'
                ? 'text-retro-red'
                : 'text-retro-amber'
            }`}
          >
            {line.type === 'input' && <span className="text-retro-green">$ </span>}
            {line.text}
          </motion.div>
        ))}
        {isTyping && (
          <div className="text-retro-green retro-blink">
            $ {currentInput}_
          </div>
        )}
      </div>

      <div className="mt-4 flex space-x-2">
        <input
          ref={inputRef}
          type="text"
          value={currentInput}
          onChange={(e) => setCurrentInput(e.target.value)}
          onKeyPress={handleKeyPress}
          className="retro-input flex-1"
          placeholder="Enter command..."
          disabled={isTyping}
        />
        <button
          onClick={() => executeCommand(currentInput)}
          className="retro-button flex items-center space-x-2"
          disabled={!currentInput.trim() || isTyping}
        >
          <Send className="w-4 h-4" />
          <span>EXECUTE</span>
        </button>
      </div>
    </div>
  )
}
