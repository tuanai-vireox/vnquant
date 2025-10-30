# VNQuant - Retro Financial Analysis Tool

A retro-style financial analysis and visualization tool built with Next.js and FastAPI, featuring a vintage computer aesthetic inspired by 80s terminal interfaces.

## Features

- 🖥️ **Retro Terminal Interface** - Interactive command-line interface with vintage styling
- 📊 **Real-time Market Data** - Live stock prices, charts, and market metrics
- 📈 **Data Visualization** - Interactive charts with retro styling
- 🎯 **Stock Analysis** - AI-powered stock recommendations and analysis
- 📰 **Financial News** - Latest market news and sentiment analysis
- 💼 **Portfolio Management** - Track your investments and performance

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Recharts** - Chart library
- **Lucide React** - Icon library

### Backend
- **FastAPI** - Modern Python web framework
- **Pydantic** - Data validation
- **Uvicorn** - ASGI server
- **Pandas** - Data manipulation
- **NumPy** - Numerical computing

## Getting Started

### Prerequisites
- Node.js 18+ 
- Python 3.8+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd vnquant
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   python main.py
   ```
   The API will be available at `http://localhost:8000`

2. **Start the frontend development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000`

### API Documentation

Once the backend is running, you can access the interactive API documentation at:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Project Structure

```
vnquant/
├── app/                    # Next.js app directory
│   ├── components/         # React components
│   │   ├── RetroTerminal.tsx
│   │   ├── DataGrid.tsx
│   │   ├── ChartContainer.tsx
│   │   └── MetricCard.tsx
│   ├── lib/               # Utility functions
│   │   └── api.ts         # API client
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── backend/               # FastAPI backend
│   ├── main.py           # Main application
│   └── requirements.txt  # Python dependencies
├── public/               # Static assets
├── package.json          # Node.js dependencies
├── tailwind.config.js    # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
└── README.md
```

## Features Overview

### Retro Terminal
- Interactive command-line interface
- Real-time command execution
- Vintage computer styling with scan lines and glow effects
- Commands: `analyze`, `chart`, `news`, `portfolio`, `clear`, `quit`

### Market Data Grid
- Sortable stock data table
- Real-time price updates
- Color-coded price changes
- Market cap and volume information

### Data Visualization
- Interactive line charts for price movement
- Bar charts for volume analysis
- Retro-styled chart components
- Responsive design

### Portfolio Management
- Track multiple positions
- Real-time portfolio value
- Performance metrics
- Day change calculations

## Customization

### Styling
The retro theme can be customized in `tailwind.config.js` and `app/globals.css`:

- **Colors**: Modify the retro color palette
- **Fonts**: Change the terminal font family
- **Animations**: Adjust glow and blink effects
- **Layout**: Customize component spacing and sizing

### API Endpoints
Add new endpoints in `backend/main.py`:

```python
@app.get("/your-endpoint")
async def your_function():
    return {"message": "Your response"}
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Inspired by 80s computer interfaces and terminal aesthetics
- Built with modern web technologies for optimal performance
- Designed for both functionality and visual appeal
