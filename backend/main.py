from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
import asyncio
from datetime import datetime, timedelta
import uvicorn

app = FastAPI(
    title="VNQuant API",
    description="Retro Financial Analysis API",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class StockData(BaseModel):
    symbol: str
    name: str
    price: float
    change: float
    change_percent: float
    volume: int
    market_cap: str
    high_52w: float
    low_52w: float
    pe_ratio: float

class ChartData(BaseModel):
    date: str
    value: float
    volume: int
    high: float
    low: float

class NewsItem(BaseModel):
    title: str
    summary: str
    published_at: str
    sentiment: str

class PortfolioItem(BaseModel):
    symbol: str
    shares: int
    price: float
    value: float
    change: float
    change_percent: float

class Portfolio(BaseModel):
    total_value: float
    day_change: float
    day_change_percent: float
    positions: List[PortfolioItem]

# Sample data generators
def generate_stock_data(symbol: str) -> StockData:
    base_prices = {
        "AAPL": 165.80,
        "MSFT": 380.20,
        "GOOGL": 2850.30,
        "AMZN": 3120.50,
        "TSLA": 245.60,
        "NVDA": 890.40
    }
    
    names = {
        "AAPL": "Apple Inc.",
        "MSFT": "Microsoft Corp.",
        "GOOGL": "Alphabet Inc.",
        "AMZN": "Amazon.com Inc.",
        "TSLA": "Tesla Inc.",
        "NVDA": "NVIDIA Corp."
    }
    
    base_price = base_prices.get(symbol, 100.0)
    price = base_price + random.uniform(-10, 10)
    change = random.uniform(-5, 5)
    change_percent = (change / price) * 100
    
    return StockData(
        symbol=symbol,
        name=names.get(symbol, f"{symbol} Corp."),
        price=round(price, 2),
        change=round(change, 2),
        change_percent=round(change_percent, 2),
        volume=random.randint(1000000, 100000000),
        market_cap=f"{random.randint(100, 3000)}B",
        high_52w=round(price * 1.2, 2),
        low_52w=round(price * 0.8, 2),
        pe_ratio=round(random.uniform(15, 35), 1)
    )

def generate_chart_data(symbol: str, days: int = 30) -> List[ChartData]:
    data = []
    base_value = random.uniform(50, 200)
    
    for i in range(days):
        date = datetime.now() - timedelta(days=days-i-1)
        value = base_value + random.uniform(-20, 20) + (i * 0.5)
        volume = random.randint(500000, 2000000)
        
        data.append(ChartData(
            date=date.strftime("%Y-%m-%d"),
            value=round(max(0, value), 2),
            volume=volume,
            high=round(value + random.uniform(0, 5), 2),
            low=round(value - random.uniform(0, 5), 2)
        ))
    
    return data

def generate_news(symbol: str) -> List[NewsItem]:
    news_templates = [
        f"{symbol} reports strong quarterly earnings",
        f"Analysts upgrade {symbol} target price",
        f"{symbol} announces new product launch",
        f"Market volatility affects {symbol} trading",
        f"{symbol} CEO makes strategic announcement"
    ]
    
    sentiments = ["positive", "negative", "neutral"]
    
    news = []
    for i in range(3):
        news.append(NewsItem(
            title=news_templates[i],
            summary=f"Latest developments in {symbol} stock performance and market outlook.",
            published_at=(datetime.now() - timedelta(hours=i*2)).isoformat(),
            sentiment=random.choice(sentiments)
        ))
    
    return news

# API Endpoints
@app.get("/")
async def root():
    return {
        "message": "VNQuant API - Retro Financial Analysis System",
        "version": "1.0.0",
        "status": "online"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

@app.get("/stocks", response_model=List[StockData])
async def get_stocks():
    """Get all available stocks"""
    symbols = ["AAPL", "MSFT", "GOOGL", "AMZN", "TSLA", "NVDA"]
    return [generate_stock_data(symbol) for symbol in symbols]

@app.get("/stocks/{symbol}", response_model=StockData)
async def get_stock(symbol: str):
    """Get specific stock data"""
    return generate_stock_data(symbol.upper())

@app.get("/stocks/{symbol}/chart", response_model=List[ChartData])
async def get_stock_chart(symbol: str, days: int = 30):
    """Get chart data for a specific stock"""
    if days > 365:
        raise HTTPException(status_code=400, detail="Maximum 365 days allowed")
    return generate_chart_data(symbol.upper(), days)

@app.get("/stocks/{symbol}/news", response_model=List[NewsItem])
async def get_stock_news(symbol: str):
    """Get news for a specific stock"""
    return generate_news(symbol.upper())

@app.get("/portfolio", response_model=Portfolio)
async def get_portfolio():
    """Get portfolio data"""
    positions = [
        PortfolioItem(
            symbol="AAPL",
            shares=100,
            price=165.80,
            value=16580.0,
            change=245.0,
            change_percent=1.50
        ),
        PortfolioItem(
            symbol="MSFT",
            shares=50,
            price=380.20,
            value=19010.0,
            change=-60.0,
            change_percent=-0.31
        ),
        PortfolioItem(
            symbol="GOOGL",
            shares=25,
            price=2850.30,
            value=71257.5,
            change=395.0,
            change_percent=0.56
        )
    ]
    
    total_value = sum(pos.value for pos in positions)
    day_change = sum(pos.change for pos in positions)
    day_change_percent = (day_change / total_value) * 100
    
    return Portfolio(
        total_value=round(total_value, 2),
        day_change=round(day_change, 2),
        day_change_percent=round(day_change_percent, 2),
        positions=positions
    )

@app.get("/market/summary")
async def get_market_summary():
    """Get overall market summary"""
    return {
        "market_cap": "45.2T",
        "volume": "1.2B",
        "volatility": "24.5%",
        "advancing": 1247,
        "declining": 892,
        "unchanged": 156
    }

@app.post("/analyze/{symbol}")
async def analyze_stock(symbol: str):
    """Analyze a specific stock"""
    stock_data = generate_stock_data(symbol.upper())
    
    # Simple analysis logic
    recommendation = "HOLD"
    if stock_data.change_percent > 2:
        recommendation = "BUY"
    elif stock_data.change_percent < -2:
        recommendation = "SELL"
    
    return {
        "symbol": stock_data.symbol,
        "analysis": {
            "recommendation": recommendation,
            "confidence": random.uniform(0.6, 0.95),
            "target_price": round(stock_data.price * random.uniform(0.9, 1.2), 2),
            "risk_level": random.choice(["LOW", "MEDIUM", "HIGH"]),
            "key_metrics": {
                "pe_ratio": stock_data.pe_ratio,
                "market_cap": stock_data.market_cap,
                "volume": stock_data.volume
            }
        },
        "timestamp": datetime.now().isoformat()
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
