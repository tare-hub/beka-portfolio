<template>
  <div class="w-full bg-[#0A0A0A] border-y border-[#1E1E1E] py-2 overflow-hidden select-none relative z-30">
    <div class="flex items-center">
      <!-- Session Indicator Pill -->
      <div class="hidden md:flex items-center gap-2 pl-6 pr-4 border-r border-[#222222] shrink-0 text-xs font-mono">
        <span class="relative flex h-2 w-2">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-trading-green opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2 w-2 bg-trading-green"></span>
        </span>
        <span class="text-zinc-400">LONDON / NY OVERLAP</span>
        <span class="text-trading-green font-medium">ACTIVE</span>
      </div>

      <!-- Marquee Ticker -->
      <div class="flex overflow-hidden whitespace-nowrap">
        <div class="flex gap-8 items-center animate-ticker will-change-transform">
          <div 
            v-for="(item, idx) in [...tickerPairs, ...tickerPairs]" 
            :key="idx" 
            class="flex items-center gap-3 text-xs font-mono"
          >
            <span class="text-zinc-200 font-semibold tracking-wider">{{ item.pair }}</span>
            <span class="text-zinc-400">{{ item.price }}</span>
            <span 
              :class="item.isPositive ? 'text-trading-green bg-trading-green-bg' : 'text-trading-red bg-trading-red-bg'" 
              class="px-1.5 py-0.5 rounded text-[11px] font-medium flex items-center gap-0.5"
            >
              <span>{{ item.isPositive ? '▲' : '▼' }}</span>
              {{ item.change }}
            </span>
            <span class="text-zinc-600">|</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const tickerPairs = ref([
  { pair: 'EUR/USD', price: '1.0845', change: '+0.34%', isPositive: true },
  { pair: 'GBP/USD', price: '1.2980', change: '+0.48%', isPositive: true },
  { pair: 'USD/JPY', price: '154.20', change: '-0.22%', isPositive: false },
  { pair: 'XAU/USD', price: '2,735.40', change: '+1.15%', isPositive: true },
  { pair: 'USD/CHF', price: '0.8842', change: '-0.14%', isPositive: false },
  { pair: 'AUD/USD', price: '0.6580', change: '+0.27%', isPositive: true },
  { pair: 'USD/CAD', price: '1.3890', change: '+0.09%', isPositive: true },
  { pair: 'DXY (DOLLAR)', price: '104.15', change: '-0.31%', isPositive: false },
  { pair: 'BTC/USD', price: '94,200', change: '+2.45%', isPositive: true }
]);

let timer = null;

// Subtle random price fluctuations to give life to ticker
onMounted(() => {
  timer = setInterval(() => {
    const randomIndex = Math.floor(Math.random() * tickerPairs.value.length);
    const item = tickerPairs.value[randomIndex];
    const isGoldOrBtc = item.pair.includes('XAU') || item.pair.includes('BTC');
    
    // micro jitter
    const delta = (Math.random() - 0.48) * (isGoldOrBtc ? 2 : 0.0004);
    const currentNum = parseFloat(item.price.replace(',', ''));
    if (!isNaN(currentNum)) {
      const newPrice = (currentNum + delta).toFixed(item.pair.includes('JPY') ? 2 : (item.pair.includes('XAU') ? 2 : (item.pair.includes('BTC') ? 0 : 4)));
      item.price = item.pair.includes('BTC') || item.pair.includes('XAU') ? Number(newPrice).toLocaleString() : newPrice;
    }
  }, 3500);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});
</script>
