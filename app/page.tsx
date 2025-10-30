'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Terminal, BarChart3, TrendingUp, Activity, DollarSign, Zap } from 'lucide-react'
import RetroTerminal from './components/RetroTerminal'
import DataGrid from './components/DataGrid'
import ChartContainer from './components/ChartContainer'
import MetricCard from './components/MetricCard'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-retro-bg">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="retro-text text-6xl mb-4"
          >
            VNQUANT
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="retro-text text-xl retro-blink"
          >
            INITIALIZING SYSTEM...
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-retro-bg p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="retro-panel p-6 text-center">
            <h1 className="retro-text text-4xl mb-2 retro-glow">VNQUANT</h1>
            <p className="retro-text text-lg opacity-80">
              RETRO FINANCIAL ANALYSIS SYSTEM
            </p>
            <div className="mt-4 flex justify-center space-x-4">
              <Terminal className="w-6 h-6 text-retro-green" />
              <BarChart3 className="w-6 h-6 text-retro-blue" />
              <TrendingUp className="w-6 h-6 text-retro-amber" />
              <Activity className="w-6 h-6 text-retro-red" />
            </div>
          </div>
        </motion.header>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Terminal Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <RetroTerminal />
          </motion.div>

          {/* Metrics Panel */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-4"
          >
            <MetricCard
              title="MARKET CAP"
              value="$2.4T"
              change="+12.5%"
              icon={<DollarSign className="w-6 h-6" />}
              trend="up"
            />
            <MetricCard
              title="VOLUME"
              value="1.2B"
              change="+8.3%"
              icon={<Activity className="w-6 h-6" />}
              trend="up"
            />
            <MetricCard
              title="VOLATILITY"
              value="24.5%"
              change="-2.1%"
              icon={<Zap className="w-6 h-6" />}
              trend="down"
            />
          </motion.div>
        </div>

        {/* Data Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-8"
        >
          <DataGrid />
        </motion.div>

        {/* Charts Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          <ChartContainer title="PRICE MOVEMENT" type="line" />
          <ChartContainer title="VOLUME ANALYSIS" type="bar" />
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-8 text-center retro-text opacity-60"
        >
          <p>SYSTEM STATUS: ONLINE | TIME: {currentTime.toLocaleTimeString()}</p>
        </motion.footer>
      </div>
    </main>
  )
}
