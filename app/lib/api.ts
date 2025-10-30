import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Types
export interface StockData {
  symbol: string
  name: string
  price: number
  change: number
  change_percent: number
  volume: number
  market_cap: string
  high_52w: number
  low_52w: number
  pe_ratio: number
}

export interface ChartData {
  date: string
  value: number
  volume: number
  high: number
  low: number
}

export interface NewsItem {
  title: string
  summary: string
  published_at: string
  sentiment: string
}

export interface PortfolioItem {
  symbol: string
  shares: number
  price: number
  value: number
  change: number
  change_percent: number
}

export interface Portfolio {
  total_value: number
  day_change: number
  day_change_percent: number
  positions: PortfolioItem[]
}

export interface MarketSummary {
  market_cap: string
  volume: string
  volatility: string
  advancing: number
  declining: number
  unchanged: number
}

export interface StockAnalysis {
  symbol: string
  analysis: {
    recommendation: string
    confidence: number
    target_price: number
    risk_level: string
    key_metrics: {
      pe_ratio: number
      market_cap: string
      volume: number
    }
  }
  timestamp: string
}

// API functions
export const apiClient = {
  // Health check
  async healthCheck() {
    const response = await api.get('/health')
    return response.data
  },

  // Get all stocks
  async getStocks(): Promise<StockData[]> {
    const response = await api.get('/stocks')
    return response.data
  },

  // Get specific stock
  async getStock(symbol: string): Promise<StockData> {
    const response = await api.get(`/stocks/${symbol}`)
    return response.data
  },

  // Get stock chart data
  async getStockChart(symbol: string, days: number = 30): Promise<ChartData[]> {
    const response = await api.get(`/stocks/${symbol}/chart?days=${days}`)
    return response.data
  },

  // Get stock news
  async getStockNews(symbol: string): Promise<NewsItem[]> {
    const response = await api.get(`/stocks/${symbol}/news`)
    return response.data
  },

  // Get portfolio
  async getPortfolio(): Promise<Portfolio> {
    const response = await api.get('/portfolio')
    return response.data
  },

  // Get market summary
  async getMarketSummary(): Promise<MarketSummary> {
    const response = await api.get('/market/summary')
    return response.data
  },

  // Analyze stock
  async analyzeStock(symbol: string): Promise<StockAnalysis> {
    const response = await api.post(`/analyze/${symbol}`)
    return response.data
  },
}

export default apiClient
