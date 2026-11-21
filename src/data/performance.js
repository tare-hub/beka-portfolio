export const performanceStats = [
  {
    id: "win-rate",
    label: "Win Rate",
    value: "67.4%",
    numeric: 67.4,
    change: "+3.2%",
    timeframe: "Last 12 Months",
    desc: "Consistent high-probability execution across A+ setups"
  },
  {
    id: "rr-ratio",
    label: "Average Risk-to-Reward",
    value: "1:3.2",
    numeric: 3.2,
    change: "Asymmetric",
    timeframe: "Structural Targets",
    desc: "Targeting 3 units of reward for every 1 unit risked"
  },
  {
    id: "monthly-return",
    label: "Avg. Monthly Return",
    value: "4.85%",
    numeric: 4.85,
    change: "Compound",
    timeframe: "Demonstration Model",
    desc: "Disciplined capital growth prioritizing drawdown minimization"
  },
  {
    id: "max-drawdown",
    label: "Max Drawdown",
    value: "4.12%",
    numeric: 4.12,
    change: "Protected",
    timeframe: "Strict Ceiling",
    desc: "Strictly enforced multi-layered risk shutdown parameters"
  },
  {
    id: "total-trades",
    label: "Logged Trades",
    value: "1,240+",
    numeric: 1240,
    change: "Audited",
    timeframe: "5-Year Period",
    desc: "Comprehensive trading journal across all major market pairs"
  },
  {
    id: "profit-factor",
    label: "Profit Factor",
    value: "2.41",
    numeric: 2.41,
    change: "High Edge",
    timeframe: "Gross Gain / Loss",
    desc: "Gross trading profits relative to total realized trading losses"
  }
];

export const monthlyPerformanceData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  datasets: [
    {
      label: "Monthly Net Return (%)",
      data: [4.2, 5.8, -1.2, 6.4, 3.9, 5.1, 2.8, -0.9, 7.3, 4.6, 5.2, 3.8],
      backgroundColor: [
        "#16C784", "#16C784", "#EA3943", "#16C784", "#16C784", 
        "#16C784", "#16C784", "#EA3943", "#16C784", "#16C784", "#16C784", "#16C784"
      ],
      borderRadius: 6,
    }
  ]
};

export const equityGrowthData = {
  labels: ["Q1 '25", "Q2 '25", "Q3 '25", "Q4 '25", "Q1 '26", "Q2 '26", "Q3 '26", "Q4 '26"],
  data: [100000, 114500, 126800, 142100, 158300, 177900, 196400, 218500],
  growthPercentage: "+118.5%"
};

export const assetDistribution = [
  { pair: "EUR/USD", percentage: 38, type: "Major", color: "#D4AF37" },
  { pair: "GBP/USD", percentage: 26, type: "Major", color: "#F5D77A" },
  { pair: "XAU/USD", percentage: 20, type: "Commodity", color: "#16C784" },
  { pair: "USD/JPY", percentage: 11, type: "Major", color: "#60A5FA" },
  { pair: "Others", percentage: 5, type: "Crosses", color: "#A1A1AA" },
];

export const tradeMetrics = [
  { metric: "Average Trade Duration", value: "4h 22m (Intraday/Swing)" },
  { metric: "Winning Trades P&L Avg.", value: "+2.84% per trade" },
  { metric: "Losing Trades P&L Avg.", value: "-0.88% per trade" },
  { metric: "Long vs Short Ratio", value: "52% Long / 48% Short" },
  { metric: "Average Daily Trades", value: "1.4 executions" },
  { metric: "Sharpe Ratio (Annualized)", value: "2.18" }
];
