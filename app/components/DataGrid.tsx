'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface StockData {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: number
  marketCap: string
}

export default function DataGrid() {
  const [stocks, setStocks] = useState<StockData[]>([
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      price: 165.80,
      change: 2.45,
      changePercent: 1.50,
      volume: 45678900,
      marketCap: '2.4T'
    },
    {
      symbol: 'MSFT',
      name: 'Microsoft Corp.',
      price: 380.20,
      change: -1.20,
      changePercent: -0.31,
      volume: 23456700,
      marketCap: '2.8T'
    },
    {
      symbol: 'GOOGL',
      name: 'Alphabet Inc.',
      price: 2850.30,
      change: 15.80,
      changePercent: 0.56,
      volume: 12345600,
      marketCap: '1.9T'
    },
    {
      symbol: 'AMZN',
      name: 'Amazon.com Inc.',
      price: 3120.50,
      change: -8.90,
      changePercent: -0.28,
      volume: 18765400,
      marketCap: '1.6T'
    },
    {
      symbol: 'TSLA',
      name: 'Tesla Inc.',
      price: 245.60,
      change: 12.30,
      changePercent: 5.28,
      volume: 78912300,
      marketCap: '780B'
    },
    {
      symbol: 'NVDA',
      name: 'NVIDIA Corp.',
      price: 890.40,
      change: 25.60,
      changePercent: 2.96,
      volume: 34567800,
      marketCap: '2.2T'
    }
  ])

  const [sortBy, setSortBy] = useState<keyof StockData>('symbol')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')

  const handleSort = (column: keyof StockData) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(column)
      setSortOrder('asc')
    }
  }

  const sortedStocks = [...stocks].sort((a, b) => {
    const aVal = a[sortBy]
    const bVal = b[sortBy]
    
    if (typeof aVal === 'string' && typeof bVal === 'string') {
      return sortOrder === 'asc' 
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal)
    }
    
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return sortOrder === 'asc' ? aVal - bVal : bVal - aVal
    }
    
    return 0
  })

  const getTrendIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="w-4 h-4 text-retro-green" />
    if (change < 0) return <TrendingDown className="w-4 h-4 text-retro-red" />
    return <Minus className="w-4 h-4 text-retro-amber" />
  }

  const getChangeColor = (change: number) => {
    if (change > 0) return 'text-retro-green'
    if (change < 0) return 'text-retro-red'
    return 'text-retro-amber'
  }

  return (
    <div className="retro-panel p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="retro-text text-2xl retro-glow">MARKET DATA</h2>
        <div className="retro-text text-sm opacity-80">
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-retro-border">
              {[
                { key: 'symbol', label: 'SYMBOL' },
                { key: 'name', label: 'NAME' },
                { key: 'price', label: 'PRICE' },
                { key: 'change', label: 'CHANGE' },
                { key: 'changePercent', label: 'CHANGE %' },
                { key: 'volume', label: 'VOLUME' },
                { key: 'marketCap', label: 'MARKET CAP' }
              ].map(({ key, label }) => (
                <th
                  key={key}
                  className="text-left py-3 px-4 retro-text cursor-pointer hover:text-retro-green transition-colors"
                  onClick={() => handleSort(key as keyof StockData)}
                >
                  <div className="flex items-center space-x-2">
                    <span>{label}</span>
                    {sortBy === key && (
                      <span className="text-retro-green">
                        {sortOrder === 'asc' ? '↑' : '↓'}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedStocks.map((stock, index) => (
              <motion.tr
                key={stock.symbol}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="border-b border-retro-border hover:bg-retro-panel transition-colors"
              >
                <td className="py-3 px-4">
                  <div className="retro-text font-bold text-retro-green">
                    {stock.symbol}
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="retro-text text-sm opacity-90">
                    {stock.name}
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="retro-text font-mono">
                    ${stock.price.toFixed(2)}
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className={`flex items-center space-x-1 ${getChangeColor(stock.change)}`}>
                    {getTrendIcon(stock.change)}
                    <span className="font-mono">
                      {stock.change > 0 ? '+' : ''}{stock.change.toFixed(2)}
                    </span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className={`font-mono ${getChangeColor(stock.change)}`}>
                    {stock.changePercent > 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="retro-text font-mono text-sm">
                    {(stock.volume / 1000000).toFixed(1)}M
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="retro-text font-mono">
                    ${stock.marketCap}
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
