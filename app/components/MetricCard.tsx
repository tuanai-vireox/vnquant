'use client'

import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface MetricCardProps {
  title: string
  value: string
  change: string
  icon: React.ReactNode
  trend: 'up' | 'down' | 'neutral'
}

export default function MetricCard({ title, value, change, icon, trend }: MetricCardProps) {
  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return 'text-retro-green'
      case 'down':
        return 'text-retro-red'
      default:
        return 'text-retro-amber'
    }
  }

  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4" />
      case 'down':
        return <TrendingDown className="w-4 h-4" />
      default:
        return null
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="metric-card"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="retro-text text-sm opacity-80">{title}</div>
        <div className="text-retro-green">{icon}</div>
      </div>
      
      <div className="retro-text text-2xl font-bold mb-2">{value}</div>
      
      <div className={`flex items-center space-x-1 ${getTrendColor()}`}>
        {getTrendIcon()}
        <span className="text-sm font-mono">{change}</span>
      </div>
    </motion.div>
  )
}
