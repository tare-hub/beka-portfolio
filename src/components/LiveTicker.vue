<template>
  <div class="w-full bg-[#070707] border-y border-[#1C1C1C] overflow-hidden select-none relative z-30 font-mono">
    
    <!-- Top News Flash Alert Bar -->
    <div class="bg-[#0B0B0B] border-b border-[#181818] py-1.5 px-4 flex items-center justify-between text-[11px] text-zinc-400">
      <div class="flex items-center gap-2 overflow-hidden whitespace-nowrap">
        <span class="flex items-center gap-1.5 text-trading-red font-bold px-2 py-0.5 rounded bg-trading-red-bg border border-trading-red/30">
          <span class="w-2 h-2 rounded-full bg-trading-red animate-ping"></span>
          HIGH-IMPACT NEWS RADAR
        </span>
        <span class="text-zinc-300 truncate">
          Federal Reserve Rate Decision & US Core CPI • Strict 30-Minute No-Trade Event Window Enforced
        </span>
      </div>
      <div class="hidden md:flex items-center gap-3 text-zinc-500 shrink-0 text-[10px]">
        <span>Prime Liquidity: <strong class="text-zinc-300">Currenex / LMAX</strong></span>
        <span>Avg Spread: <strong class="text-gold">0.2 Pips</strong></span>
      </div>
    </div>

    <!-- Scrolling Market Quotes Strip -->
    <div class="py-2.5 flex items-center">
      <!-- Session Indicator Pill -->
      <div class="hidden lg:flex items-center gap-2 pl-6 pr-4 border-r border-[#222222] shrink-0 text-xs">
        <span class="relative flex h-2 w-2">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-trading-green opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2 w-2 bg-trading-green"></span>
        </span>
        <span class="text-zinc-400">SESSION:</span>
        <span class="text-trading-green font-bold">LONDON / NY OVERLAP</span>
      </div>

      <!-- Marquee Ticker -->
      <div class="flex overflow-hidden whitespace-nowrap w-full">
        <div class="flex gap-8 items-center animate-ticker will-change-transform">
          <div 
            v-for="(item, idx) in [...tickerPairs, ...tickerPairs]" 
            :key="idx" 
            class="flex items-center gap-3 text-xs"
          >
            <span class="text-white font-bold tracking-wider">{{ item.pair }}</span>
            
            <!-- Bid / Ask -->
            <span class="text-zinc-400 flex items-center gap-1">
              <span class="text-[10px] text-zinc-600">B</span> {{ item.bid }}
              <span class="text-[10px] text-zinc-600 ml-1">A</span> {{ item.ask }}
            </span>

            <span 
              :class="item.isPositive ? 'text-trading-green bg-trading-green-bg border-trading-green/20' : 'text-trading-red bg-trading-red-bg border-trading-red/20'" 
              class="px-1.5 py-0.5 rounded text-[10px] font-bold flex items-center gap-0.5 border"
            >
              <span>{{ item.isPositive ? '▲' : '▼' }}</span>
              {{ item.change }}
            </span>

            <span class="text-[10px] text-zinc-500 px-1 rounded bg-[#121212]">
              {{ item.spread }}p
            </span>

            <span class="text-zinc-700">|</span>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const tickerPairs = ref([
  { pair: 'EUR/USD', bid: '1.0844', ask: '1.0846', spread: '0.2', change: '+0.34%', isPositive: true },
  { pair: 'GBP/USD', bid: '1.2979', ask: '1.2982', spread: '0.3', change: '+0.48%', isPositive: true },
  { pair: 'USD/JPY', bid: '154.18', ask: '154.21', spread: '0.3', change: '-0.22%', isPositive: false },
  { pair: 'XAU/USD', bid: '2735.2', ask: '2735.6', spread: '0.4', change: '+1.15%', isPositive: true },
  { pair: 'USD/CHF', bid: '0.8841', ask: '0.8844', spread: '0.3', change: '-0.14%', isPositive: false },
  { pair: 'AUD/USD', bid: '0.6579', ask: '0.6582', spread: '0.3', change: '+0.27%', isPositive: true },
  { pair: 'USD/CAD', bid: '1.3888', ask: '1.3891', spread: '0.3', change: '+0.09%', isPositive: true },
  { pair: 'DXY (DOLLAR)', bid: '104.14', ask: '104.16', spread: '0.2', change: '-0.31%', isPositive: false },
  { pair: 'BTC/USD', bid: '94,180', ask: '94,220', spread: '4.0', change: '+2.45%', isPositive: true }
]);

let timer = null;

onMounted(() => {
  timer = setInterval(() => {
    const randomIndex = Math.floor(Math.random() * tickerPairs.value.length);
    const item = tickerPairs.value[randomIndex];
    const isGoldOrBtc = item.pair.includes('XAU') || item.pair.includes('BTC');
    
    const delta = (Math.random() - 0.48) * (isGoldOrBtc ? 1.5 : 0.0003);
    const currentNum = parseFloat(item.bid.replace(',', ''));
    if (!isNaN(currentNum)) {
      const decimals = item.pair.includes('JPY') ? 2 : (item.pair.includes('XAU') ? 1 : (item.pair.includes('BTC') ? 0 : 4));
      const newBid = (currentNum + delta).toFixed(decimals);
      const newAsk = (parseFloat(newBid) + parseFloat(item.spread) * (item.pair.includes('JPY') ? 0.01 : 0.0001)).toFixed(decimals);
      
      item.bid = item.pair.includes('BTC') ? Number(newBid).toLocaleString() : newBid;
      item.ask = item.pair.includes('BTC') ? Number(newAsk).toLocaleString() : newAsk;
    }
  }, 2500);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});
</script>
