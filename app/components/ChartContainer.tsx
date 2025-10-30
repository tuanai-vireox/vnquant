'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, LineChart, Activity } from 'lucide-react'
import { LineChart as RechartsLineChart, BarChart as RechartsBarChart, Line, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts'

interface ChartContainerProps {
  title: string
  type: 'line' | 'bar'
}

export default function ChartContainer({ title, type }: ChartContainerProps) {
  const [data, setData] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Generate sample data
    const generateData = () => {
      const baseValue = type === 'line' ? 100 : 50
      const points = 30
      const data = []
      
      for (let i = 0; i < points; i++) {
        const date = new Date()
        date.setDate(date.getDate() - (points - i))
        
        const value = baseValue + Math.sin(i * 0.2) * 20 + Math.random() * 10 - 5
        const volume = Math.floor(Math.random() * 1000000) + 500000
        
        data.push({
          date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          value: Math.max(0, value),
          volume: volume,
          high: value + Math.random() * 5,
          low: value - Math.random() * 5
        })
      }
      
      return data
    }

    const timer = setTimeout(() => {
      setData(generateData())
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [type])

  const getIcon = () => {
    switch (type) {
      case 'line':
        return <LineChart className="w-5 h-5" />
      case 'bar':
        return <BarChart3 className="w-5 h-5" />
      default:
        return <Activity className="w-5 h-5" />
    }
  }

  if (isLoading) {
    return (
      <div className="chart-container">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            {getIcon()}
            <h3 className="retro-text text-xl">{title}</h3>
          </div>
        </div>
        <div className="h-64 flex items-center justify-center">
          <div className="retro-text retro-blink">LOADING DATA...</div>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="chart-container"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          {getIcon()}
          <h3 className="retro-text text-xl">{title}</h3>
        </div>
        <div className="retro-text text-sm opacity-80">
          {type === 'line' ? '30 DAYS' : 'VOLUME'}
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          {type === 'line' ? (
            <RechartsLineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333333" />
              <XAxis 
                dataKey="date" 
                stroke="#00ff00"
                fontSize={12}
                tick={{ fill: '#00ff00' }}
              />
              <YAxis 
                stroke="#00ff00"
                fontSize={12}
                tick={{ fill: '#00ff00' }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#00ff00"
                strokeWidth={2}
                dot={{ fill: '#00ff00', strokeWidth: 2, r: 3 }}
                activeDot={{ r: 6, fill: '#ff0040' }}
              />
            </RechartsLineChart>
          ) : (
            <RechartsBarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333333" />
              <XAxis 
                dataKey="date" 
                stroke="#00ff00"
                fontSize={12}
                tick={{ fill: '#00ff00' }}
              />
              <YAxis 
                stroke="#00ff00"
                fontSize={12}
                tick={{ fill: '#00ff00' }}
              />
              <Bar
                dataKey="volume"
                fill="#0080ff"
                radius={[2, 2, 0, 0]}
              />
            </RechartsBarChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="retro-text text-sm opacity-80">CURRENT</div>
          <div className="retro-text font-mono">
            {type === 'line' 
              ? `$${data[data.length - 1]?.value?.toFixed(2) || '0.00'}`
              : `${((data[data.length - 1]?.volume || 0) / 1000000).toFixed(1)}M`
            }
          </div>
        </div>
        <div>
          <div className="retro-text text-sm opacity-80">HIGH</div>
          <div className="retro-text font-mono text-retro-green">
            {type === 'line' 
              ? `$${Math.max(...data.map(d => d.value)).toFixed(2)}`
              : `${(Math.max(...data.map(d => d.volume)) / 1000000).toFixed(1)}M`
            }
          </div>
        </div>
        <div>
          <div className="retro-text text-sm opacity-80">LOW</div>
          <div className="retro-text font-mono text-retro-red">
            {type === 'line' 
              ? `$${Math.min(...data.map(d => d.value)).toFixed(2)}`
              : `${(Math.min(...data.map(d => d.volume)) / 1000000).toFixed(1)}M`
            }
          </div>
        </div>
      </div>
    </motion.div>
  )
}
