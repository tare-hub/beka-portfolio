export const strategyPrinciples = [
  {
    step: "01",
    title: "Market Structure",
    summary: "Understanding market direction and structural changes.",
    icon: "Network",
    description: "Every analysis begins with reading the dominant swing highs and swing lows. We identify whether price is forming higher highs (bullish expansion), lower lows (bearish distribution), or shifting character via structural breaks.",
    keyPoints: [
      "Multi-timeframe structural alignment (Daily/4H/15M)",
      "Identification of Break of Structure (BOS) vs Change of Character (CHoCH)",
      "Premium vs Discount valuation zones for favorable pricing"
    ]
  },
  {
    step: "02",
    title: "Liquidity Identification",
    summary: "Identifying important liquidity areas and market reactions.",
    icon: "Target",
    description: "Financial markets do not move randomly; they move toward resting liquidity. We locate clusters of retail stop orders resting above double tops or below equal lows where institutions seek counterparties.",
    keyPoints: [
      "Mapping Buy-Side Liquidity (BSL) and Sell-Side Liquidity (SSL)",
      "Spotting engineered liquidity and false breakouts",
      "Tracking institutional stop runs prior to genuine expansions"
    ]
  },
  {
    step: "03",
    title: "Supply & Demand Dynamics",
    summary: "Understanding price reactions around important zones.",
    icon: "Flame",
    description: "Prices react violently when imbalanced volume meets opposing resting liquidity. We isolate validated Order Blocks and Fair Value Gaps (FVG) where large institutional orders entered the auction.",
    keyPoints: [
      "Identification of unmitigated Order Blocks (OB)",
      "Fair Value Gaps (FVG) and Imbalance Fill zones",
      "Point of Interest (POI) validation through time & price confluence"
    ]
  },
  {
    step: "04",
    title: "Price Action Confirmation",
    summary: "Reading candlestick behavior and price movements.",
    icon: "ScanLine",
    description: "We do not guess turnarounds before price signals intent. We wait for decisive candlestick displacement, rejection wicks, and lower timeframe structure shifts to validate order flow presence.",
    keyPoints: [
      "Displacement candlesticks indicating smart money commitment",
      "Pin bar rejections at key institutional boundaries",
      "Momentum shifts before entering pending execution orders"
    ]
  },
  {
    step: "05",
    title: "Risk Management",
    summary: "Protecting trading capital through controlled exposure.",
    icon: "Shield",
    description: "Risk management is our competitive advantage. Prior to placing any order, the maximum dollar and percentage loss is strictly defined, with stop loss levels anchored to invalidation points, never arbitrary numbers.",
    keyPoints: [
      "Fixed 0.5% - 1.0% capital risk per trade",
      "Minimum 1:3 Risk-to-Reward ratio for all planned trades",
      "Strict daily maximum drawdown shutdown limit (2%)"
    ]
  },
  {
    step: "06",
    title: "Trade Execution & Management",
    summary: "Planning entries, stop losses, and take profits.",
    icon: "CheckCircle2",
    description: "Executing with zero emotional hesitation when all criteria align. Managing the active position with scale-outs at predetermined liquidity targets and trailing stops into breakeven to remove risk.",
    keyPoints: [
      "Limit entry orders at institutional discount / premium zones",
      "Systematic partial profit-taking at intermediate liquidity pools",
      "Comprehensive post-trade journaling and metric logging"
    ]
  }
];

export const processTimeline = [
  {
    phase: "PHASE 01",
    name: "MARKET ANALYSIS",
    icon: "Eye",
    tagline: "Macro Context & Bias",
    details: "Reviewing daily economic calendar, currency strength indexes, and multi-timeframe directional trend."
  },
  {
    phase: "PHASE 02",
    name: "SETUP IDENTIFICATION",
    icon: "Compass",
    tagline: "Key POI & Liquidity",
    details: "Marking unmitigated Fair Value Gaps, Order Blocks, and resting buy/sell-side stop clusters."
  },
  {
    phase: "PHASE 03",
    name: "RISK ASSESSMENT",
    icon: "Calculator",
    tagline: "Position Sizing & R:R",
    details: "Calculating exact lot sizes to risk exactly 0.5%–1.0%. Ensuring the setup offers at least 1:3 R:R."
  },
  {
    phase: "PHASE 04",
    name: "TRADE EXECUTION",
    icon: "Send",
    tagline: "Disciplined Entry",
    details: "Executing limit or market orders upon lower-timeframe confirmation with hard stop loss and take profit."
  },
  {
    phase: "PHASE 05",
    name: "TRADE REVIEW",
    icon: "BookOpenCheck",
    tagline: "Journal & Data Logging",
    details: "Taking entry/exit screenshots, logging psychological state, execution metrics, and lessons learned."
  }
];
