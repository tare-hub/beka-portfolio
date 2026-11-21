<template>
  <div class="w-full rounded-2xl bg-[#0B0B0B] border border-gold/40 shadow-[0_0_40px_rgba(212,175,55,0.2)] overflow-hidden font-mono select-none relative group">
    
    <!-- Terminal Top Header Bar -->
    <div class="px-4 py-3 bg-[#111111] border-b border-[#222222] flex flex-wrap items-center justify-between gap-2 text-xs">
      
      <!-- Pair & Price Status -->
      <div class="flex items-center gap-3">
        <!-- Pair Selector Tabs -->
        <div class="flex items-center gap-1 bg-[#171717] p-1 rounded-lg border border-[#282828]">
          <button 
            v-for="p in ['EUR/USD', 'XAU/USD', 'GBP/USD']" 
            :key="p"
            @click="activePair = p"
            :class="activePair === p ? 'bg-gold text-black font-bold shadow-sm' : 'text-zinc-400 hover:text-white'"
            class="px-2 py-0.5 rounded text-[11px] transition-colors"
          >
            {{ p }}
          </button>
        </div>

        <!-- Live Price with Flash Animation -->
        <div class="flex items-center gap-1.5 font-bold">
          <span class="text-white text-xs sm:text-sm">{{ currentPrice }}</span>
          <span 
            :class="isPriceUp ? 'text-trading-green bg-trading-green-bg' : 'text-trading-red bg-trading-red-bg'"
            class="text-[10px] px-1.5 py-0.5 rounded font-mono flex items-center gap-0.5 transition-colors duration-300"
          >
            {{ isPriceUp ? '▲ +0.42%' : '▼ -0.18%' }}
          </span>
        </div>
      </div>

      <!-- Timeframe Buttons & Latency -->
      <div class="flex items-center gap-2 text-[10px]">
        <div class="flex items-center gap-1 bg-[#171717] px-1.5 py-0.5 rounded border border-[#282828]">
          <button 
            v-for="tf in ['M15', 'H1', 'H4']" 
            :key="tf"
            @click="activeTf = tf"
            :class="activeTf === tf ? 'text-gold font-bold' : 'text-zinc-500 hover:text-zinc-300'"
            class="px-1"
          >
            {{ tf }}
          </button>
        </div>

        <div class="hidden sm:flex items-center gap-1 text-zinc-500">
          <span class="w-1.5 h-1.5 rounded-full bg-trading-green"></span>
          <span>8ms ECN</span>
        </div>
      </div>

    </div>

    <!-- Interactive Candlestick Chart Area -->
    <div 
      class="relative h-[220px] sm:h-[250px] w-full bg-[#080808] p-4 overflow-hidden cursor-crosshair"
      @mousemove="handleMouseMove"
      @mouseleave="showCrosshair = false"
    >
      <!-- Background Faint Grid -->
      <div class="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none"></div>

      <!-- Price Level Guide Lines & Values -->
      <div class="absolute right-2 top-4 text-[9px] text-zinc-600 font-mono">1.08950 — BSL Target</div>
      <div class="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] text-zinc-600 font-mono">1.08450 — Equilibrium</div>
      <div class="absolute right-2 bottom-4 text-[9px] text-zinc-600 font-mono">1.08050 — Invalidation</div>

      <!-- Horizontal Guide Lines -->
      <div class="absolute left-0 right-0 top-6 border-b border-dashed border-zinc-800 pointer-events-none"></div>
      <div class="absolute left-0 right-0 top-1/2 border-b border-dashed border-zinc-800 pointer-events-none"></div>
      <div class="absolute left-0 right-0 bottom-8 border-b border-dashed border-zinc-800 pointer-events-none"></div>

      <!-- Order Block (OB) Visual Zone -->
      <div class="absolute left-[20%] top-[45%] w-[28%] h-[35%] bg-gold/10 border border-gold/40 rounded flex items-center justify-center pointer-events-none">
        <span class="text-[9px] text-gold font-bold tracking-wider px-1 bg-black/60 rounded">
          4H Bullish OB
        </span>
      </div>

      <!-- Fair Value Gap (FVG) Highlight Box -->
      <div class="absolute left-[54%] top-[28%] w-[18%] h-[24%] bg-trading-green/10 border border-trading-green/40 rounded flex items-center justify-center pointer-events-none">
        <span class="text-[8px] text-trading-green font-bold px-1 bg-black/60 rounded">
          FVG Fill
        </span>
      </div>

      <!-- Buy-Side Liquidity Pool Target (BSL) -->
      <div class="absolute left-0 right-0 top-8 border-b border-trading-red/50 flex items-center justify-between px-3 pointer-events-none">
        <span class="text-[8px] text-trading-red bg-black/80 px-1 rounded">BSL POOL (PREVIOUS DAY HIGH)</span>
        <span class="text-[8px] text-trading-red">TARGET ▲</span>
      </div>

      <!-- Candlestick Visual Elements (SVG) -->
      <svg class="w-full h-full relative z-10 overflow-visible" preserveAspectRatio="none" viewBox="0 0 400 200">
        <!-- Candle 1 (Bullish) -->
        <line x1="25" y1="90" x2="25" y2="155" stroke="#16C784" stroke-width="1.5" />
        <rect x="20" y="105" width="10" height="40" rx="1" fill="#16C784" />

        <!-- Candle 2 (Bearish) -->
        <line x1="50" y1="95" x2="50" y2="160" stroke="#EA3943" stroke-width="1.5" />
        <rect x="45" y="110" width="10" height="35" rx="1" fill="#EA3943" />

        <!-- Candle 3 (Bearish Sweep) -->
        <line x1="75" y1="120" x2="75" y2="185" stroke="#EA3943" stroke-width="1.5" />
        <rect x="70" y="130" width="10" height="40" rx="1" fill="#EA3943" />

        <!-- Candle 4 (Bullish Pin Bar Rejection / Sweep) -->
        <line x1="100" y1="110" x2="100" y2="185" stroke="#16C784" stroke-width="1.5" />
        <rect x="95" y="115" width="10" height="20" rx="1" fill="#16C784" />

        <!-- Candle 5 (Bullish Displacement) -->
        <line x1="125" y1="75" x2="125" y2="135" stroke="#16C784" stroke-width="1.5" />
        <rect x="120" y="85" width="10" height="45" rx="1" fill="#16C784" />

        <!-- Candle 6 (Bullish Extension) -->
        <line x1="150" y1="55" x2="150" y2="110" stroke="#16C784" stroke-width="1.5" />
        <rect x="145" y="65" width="10" height="35" rx="1" fill="#16C784" />

        <!-- Candle 7 (Resting Retracement) -->
        <line x1="175" y1="65" x2="175" y2="115" stroke="#EA3943" stroke-width="1.5" />
        <rect x="170" y="75" width="10" height="25" rx="1" fill="#EA3943" />

        <!-- Candle 8 (OB Mitigation Candle) -->
        <line x1="200" y1="70" x2="200" y2="130" stroke="#EA3943" stroke-width="1.5" />
        <rect x="195" y="80" width="10" height="35" rx="1" fill="#EA3943" />

        <!-- Candle 9 (Aggressive Bullish CHoCH) -->
        <line x1="225" y1="40" x2="225" y2="105" stroke="#16C784" stroke-width="1.5" />
        <rect x="220" y="48" width="10" height="50" rx="1" fill="#16C784" />

        <!-- Candle 10 (Bullish Expansion) -->
        <line x1="250" y1="28" x2="250" y2="85" stroke="#16C784" stroke-width="1.5" />
        <rect x="245" y="35" width="10" height="40" rx="1" fill="#16C784" />

        <!-- Candle 11 (Minor Consolidation) -->
        <line x1="275" y1="32" x2="275" y2="70" stroke="#EA3943" stroke-width="1.5" />
        <rect x="270" y="38" width="10" height="18" rx="1" fill="#EA3943" />

        <!-- Candle 12 (Bullish Ignition) -->
        <line x1="300" y1="18" x2="300" y2="60" stroke="#16C784" stroke-width="1.5" />
        <rect x="295" y="24" width="10" height="32" rx="1" fill="#16C784" />

        <!-- Candle 13 (Latest Active Candle) -->
        <line x1="325" y1="10" x2="325" y2="50" stroke="#16C784" stroke-width="1.5" />
        <rect x="320" y="15" width="10" height="28" rx="1" fill="#16C784" />
      </svg>

      <!-- Active Ticking Price Marker on right edge -->
      <div class="absolute right-0 top-[26px] z-20 flex items-center">
        <div class="w-2 h-2 rounded-full bg-trading-green animate-ping mr-1"></div>
        <div class="bg-trading-green text-black px-2 py-0.5 rounded-l text-[10px] font-bold shadow-md">
          {{ currentPrice }}
        </div>
      </div>

      <!-- Interactive Crosshair -->
      <div 
        v-if="showCrosshair"
        class="absolute inset-0 pointer-events-none z-30"
      >
        <div 
          class="absolute top-0 bottom-0 border-l border-dashed border-gold/60"
          :style="{ left: `${crosshairX}px` }"
        ></div>
        <div 
          class="absolute left-0 right-0 border-t border-dashed border-gold/60"
          :style="{ top: `${crosshairY}px` }"
        ></div>
        <div 
          class="absolute bg-gold text-black text-[9px] px-1 py-0.5 rounded font-bold"
          :style="{ left: `${crosshairX + 8}px`, top: `${crosshairY - 18}px` }"
        >
          {{ hoveredPrice }}
        </div>
      </div>

    </div>

    <!-- Active Trade Execution Ticket (Footer) -->
    <div class="p-3.5 bg-[#0D0D0D] border-t border-[#1F1F1F] text-xs space-y-2">
      
      <div class="flex items-center justify-between pb-2 border-b border-[#1E1E1E]">
        <div class="flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-trading-green animate-pulse"></span>
          <span class="text-white font-bold tracking-wider">EXECUTION: {{ activePair }} LONG</span>
          <span class="text-[10px] text-zinc-400 font-mono px-1.5 py-0.5 rounded bg-[#161616] border border-[#262626]">
            SMC Entry
          </span>
        </div>
        <span class="text-[10px] text-gold font-bold px-2 py-0.5 rounded bg-gold/10 border border-gold/30">
          1:3.89 R:R
        </span>
      </div>

      <!-- Trade Coordinates -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px] text-zinc-400">
        <div>
          <span class="text-zinc-500 block">Entry Level</span>
          <span class="text-zinc-200 font-bold">1.08240</span>
        </div>
        <div>
          <span class="text-zinc-500 block">Stop Loss (Invalidation)</span>
          <span class="text-trading-red font-bold">1.08050 (-19p)</span>
        </div>
        <div>
          <span class="text-zinc-500 block">Target TP1</span>
          <span class="text-trading-green font-bold">1.08980 (+74p)</span>
        </div>
        <div>
          <span class="text-zinc-500 block">Risk Status</span>
          <span class="text-trading-green font-bold">RISK FREE (BE)</span>
        </div>
      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const activePair = ref('EUR/USD');
const activeTf = ref('M15');
const currentPrice = ref('1.08485');
const isPriceUp = ref(true);

const showCrosshair = ref(false);
const crosshairX = ref(0);
const crosshairY = ref(0);
const hoveredPrice = ref('1.08450');

let priceTimer = null;

const handleMouseMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  crosshairX.value = e.clientX - rect.left;
  crosshairY.value = e.clientY - rect.top;
  showCrosshair.value = true;

  // Approximate price based on height
  const percent = 1 - (crosshairY.value / rect.height);
  const base = activePair.value.includes('XAU') ? 2730 : 1.0800;
  const range = activePair.value.includes('XAU') ? 15 : 0.0100;
  const calc = (base + (percent * range)).toFixed(activePair.value.includes('XAU') ? 2 : 5);
  hoveredPrice.value = `${calc}`;
};

onMounted(() => {
  priceTimer = setInterval(() => {
    const isGold = activePair.value.includes('XAU');
    const baseNum = isGold ? 2735.40 : (activePair.value.includes('GBP') ? 1.2982 : 1.0848);
    const delta = (Math.random() - 0.47) * (isGold ? 0.8 : 0.00015);
    const newPrice = (baseNum + delta).toFixed(isGold ? 2 : 5);
    
    isPriceUp.value = parseFloat(newPrice) >= parseFloat(currentPrice.value);
    currentPrice.value = newPrice;
  }, 2200);
});

onUnmounted(() => {
  if (priceTimer) clearInterval(priceTimer);
});
</script>
