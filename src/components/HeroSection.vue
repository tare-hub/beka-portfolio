<template>
  <section 
    id="home" 
    class="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center justify-center overflow-hidden bg-[#080808]"
  >
    <!-- Background Atmospheric Lighting & Grid Pattern -->
    <div class="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none"></div>
    <div class="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gold/10 rounded-full blur-[140px] pointer-events-none"></div>
    <div class="absolute bottom-10 right-10 w-[450px] h-[450px] bg-trading-green/5 rounded-full blur-[140px] pointer-events-none"></div>

    <!-- Decorative Financial Price Coordinates on Border -->
    <div class="hidden 2xl:flex flex-col justify-between absolute left-4 top-32 bottom-32 text-[10px] font-mono text-zinc-700 pointer-events-none select-none">
      <span>1.09500 [BSL]</span>
      <span>1.09000 [EQH]</span>
      <span>1.08500 [MID]</span>
      <span>1.08000 [OB]</span>
      <span>1.07500 [SSL]</span>
    </div>
    <div class="hidden 2xl:flex flex-col justify-between absolute right-4 top-32 bottom-32 text-[10px] font-mono text-zinc-700 pointer-events-none select-none text-right">
      <span>2760.00 XAU</span>
      <span>2740.00 POI</span>
      <span>2720.00 FVG</span>
      <span>2700.00 LIQ</span>
      <span>2680.00 VAL</span>
    </div>

    <!-- Floating Candlestick Illustrations (SVG) -->
    <div class="absolute left-6 top-1/3 opacity-25 pointer-events-none hidden xl:block animate-candle">
      <svg width="40" height="180" viewBox="0 0 40 180" fill="none">
        <line x1="20" y1="0" x2="20" y2="40" stroke="#16C784" stroke-width="1.5"/>
        <rect x="8" y="40" width="24" height="65" rx="3" fill="#16C784" fill-opacity="0.8"/>
        <line x1="20" y1="105" x2="20" y2="150" stroke="#16C784" stroke-width="1.5"/>
      </svg>
    </div>
    <div class="absolute right-10 top-1/2 opacity-25 pointer-events-none hidden xl:block animate-candle" style="animation-delay: 2s;">
      <svg width="40" height="200" viewBox="0 0 40 200" fill="none">
        <line x1="20" y1="10" x2="20" y2="50" stroke="#D4AF37" stroke-width="1.5"/>
        <rect x="8" y="50" width="24" height="80" rx="3" fill="#D4AF37" fill-opacity="0.8"/>
        <line x1="20" y1="130" x2="20" y2="180" stroke="#D4AF37" stroke-width="1.5"/>
      </svg>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full space-y-10">
      
      <!-- Top Live Session Clocks Bar -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <LiveSessionClocks />

        <!-- Live Status Pill -->
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-gold/40 text-[11px] font-mono text-zinc-300 shadow-gold-sm">
          <span class="w-2 h-2 rounded-full bg-trading-green animate-ping"></span>
          <span class="text-zinc-400">DESK STATUS:</span>
          <span class="text-gold font-bold">ACTIVE TRADING TERMINAL</span>
        </div>
      </div>

      <!-- Main Hero 2-Column Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
        
        <!-- Left Column: Editorial Headline & Actions (7 cols) -->
        <div class="lg:col-span-7 space-y-7 text-left">
          
          <!-- Small Label -->
          <div class="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#151515] border border-gold/30 shadow-gold-sm">
            <span class="w-2 h-2 rounded-full bg-gold animate-ping"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-gold -ml-3.5"></span>
            <span class="text-[11px] font-mono tracking-[0.2em] uppercase text-gold-light font-semibold">
              INDEPENDENT FOREX TRADER | 5+ YEARS EXPERIENCE
            </span>
          </div>

          <!-- Main Headline -->
          <h1 class="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-serif font-bold text-white leading-[1.08] tracking-tight">
            MASTERING THE <span class="text-gold-gradient text-gold-glow">MARKETS.</span>
            <br />
            BUILDING A <span class="text-gold-gradient text-gold-glow">LEGACY.</span>
          </h1>

          <!-- Tagline & Description -->
          <div class="space-y-3 max-w-2xl">
            <p class="text-lg sm:text-xl font-medium text-gold/90 font-serif italic tracking-wide">
              "Trade With Precision. Think Beyond The Market."
            </p>
            <p class="text-zinc-300 text-sm sm:text-base leading-relaxed font-sans">
              Meet <strong class="text-white font-medium">Bereket Yared</strong>, a dedicated Forex Trader with over five years of experience navigating the global financial markets. Driven by market analysis, strategic thinking, disciplined execution, and intelligent risk management.
            </p>
            <p class="text-zinc-400 text-xs sm:text-sm font-mono border-l-2 border-gold/50 pl-3">
              "Understanding the markets is an art. Mastering discipline is the strategy."
            </p>
          </div>

          <!-- CTAs with Quick Tools Trigger -->
          <div class="flex flex-wrap items-center gap-3.5 pt-2">
            <a 
              href="#about" 
              @click.prevent="scrollTo('#about')"
              class="gold-btn px-6 py-3.5 rounded-xl text-xs sm:text-sm uppercase tracking-wider font-semibold flex items-center gap-2 group cursor-pointer"
            >
              <span>Discover My Journey</span>
              <Compass :size="16" class="transition-transform group-hover:rotate-45" />
            </a>

            <a 
              href="#contact" 
              @click.prevent="scrollTo('#contact')"
              class="gold-outline-btn px-6 py-3.5 rounded-xl text-xs sm:text-sm uppercase tracking-wider font-medium flex items-center gap-2 group cursor-pointer"
            >
              <span>Let's Connect</span>
              <ArrowRight :size="16" class="transition-transform group-hover:translate-x-1" />
            </a>

            <!-- Authentic Trader Tool Button: Risk Calculator -->
            <button 
              @click="isCalculatorOpen = true"
              class="px-5 py-3.5 rounded-xl bg-[#151515] hover:bg-[#1C1C1C] border border-[#2D2D2D] hover:border-gold/50 text-xs sm:text-sm font-mono text-zinc-300 hover:text-gold flex items-center gap-2 transition-all cursor-pointer shadow-md"
            >
              <Calculator :size="15" class="text-gold" />
              <span>Position Sizing Calculator</span>
            </button>
          </div>

          <!-- Verified Prop Capital Stat Badges Row -->
          <div class="pt-6 border-t border-[#1F1F1F] grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl font-mono">
            <div class="p-3 rounded-xl bg-[#111111] border border-[#222222]">
              <span class="text-lg sm:text-xl font-bold text-gold-gradient block">5+ Years</span>
              <p class="text-[10px] text-zinc-400 font-sans tracking-wide">Market Experience</p>
            </div>
            <div class="p-3 rounded-xl bg-[#111111] border border-[#222222]">
              <span class="text-lg sm:text-xl font-bold text-white block">SMC & Price</span>
              <p class="text-[10px] text-zinc-400 font-sans tracking-wide">Liquidity Execution</p>
            </div>
            <div class="p-3 rounded-xl bg-[#111111] border border-[#222222]">
              <span class="text-lg sm:text-xl font-bold text-trading-green block">$85K+ GFT</span>
              <p class="text-[10px] text-zinc-400 font-sans tracking-wide">Verified Challenges</p>
            </div>
            <div class="p-3 rounded-xl bg-[#111111] border border-[#222222]">
              <span class="text-lg sm:text-xl font-bold text-trading-green block">1:3+ R:R</span>
              <p class="text-[10px] text-zinc-400 font-sans tracking-wide">Risk-First Model</p>
            </div>
          </div>

        </div>

        <!-- Right Column: Institutional Trading Terminal HUD + Bereket Yared Official Photo (5 cols) -->
        <div class="lg:col-span-5 space-y-4">
          
          <!-- Live Interactive Trading Terminal Widget -->
          <TraderTerminalWidget />

          <!-- Trader Executive Portrait Card with Bereket Yared's Genuine Photo -->
          <div class="p-4 rounded-2xl bg-[#121212] border border-[#222222] shadow-xl flex items-center gap-4 relative overflow-hidden group">
            
            <!-- Real Photo Thumbnail with Gold Glowing Border & Photo Selector -->
            <div class="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden shrink-0 border-2 border-gold/50 shadow-gold-sm bg-black">
              <img 
                :src="selectedHeroPhoto" 
                alt="Bereket Yared — Professional Forex Trader" 
                class="w-full h-full object-cover object-top filter contrast-105 group-hover:scale-105 transition-transform duration-500"
              />
              <div class="absolute bottom-0 left-0 right-0 h-1 bg-gold"></div>

              <!-- Quick Photo Switcher Toggle Button -->
              <button 
                @click="togglePhoto"
                title="Switch Photo"
                class="absolute top-1 right-1 p-1 rounded-md bg-black/80 text-[9px] text-gold hover:text-white border border-gold/40 transition-colors"
              >
                ⟳
              </button>
            </div>

            <!-- Identity & Verified GFT Status -->
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <h3 class="text-base sm:text-lg font-serif font-bold text-white">Bereket Yared</h3>
                <span class="text-[9px] font-mono px-2 py-0.5 rounded bg-gold/10 border border-gold/30 text-gold font-bold">
                  PRO TRADER
                </span>
              </div>
              <p class="text-[11px] font-mono text-zinc-300">
                GOAT Funded Trader: 25K & 10K Passed + Payouts
              </p>
              <div class="flex items-center gap-3 pt-0.5 text-[10px] font-mono text-trading-green">
                <span class="flex items-center gap-1">
                  <ShieldCheck :size="12" /> Verified Payouts
                </span>
                <span class="text-zinc-600">•</span>
                <span class="text-zinc-400">Institutional Order Flow</span>
              </div>
            </div>

            <!-- Monogram Watermark -->
            <div class="absolute right-3 top-3 text-gold/15 font-serif font-bold text-3xl pointer-events-none">
              BY
            </div>

          </div>

        </div>

      </div>

      <!-- Bottom Scroll Down Indicator -->
      <div class="pt-6 flex flex-col items-center justify-center gap-2 text-zinc-400 cursor-pointer" @click="scrollTo('#about')">
        <span class="text-[10px] font-mono tracking-[0.25em] uppercase text-zinc-400 hover:text-gold transition-colors">
          SCROLL TO EXPLORE MARKET JOURNEY
        </span>
        <div class="w-5 h-9 rounded-full border border-zinc-600 flex items-start justify-center p-1">
          <div class="w-1 h-2 bg-gold rounded-full animate-bounce"></div>
        </div>
      </div>

    </div>

    <!-- Position Sizing & Risk Calculator Modal -->
    <RiskCalculatorModal 
      :is-open="isCalculatorOpen" 
      @close="isCalculatorOpen = false" 
    />
  </section>
</template>

<script setup>
import { ref } from 'vue';
import LiveSessionClocks from './LiveSessionClocks.vue';
import TraderTerminalWidget from './TraderTerminalWidget.vue';
import RiskCalculatorModal from './RiskCalculatorModal.vue';
import { Compass, ArrowRight, Calculator, ShieldCheck } from 'lucide-vue-next';

const isCalculatorOpen = ref(false);
const selectedHeroPhoto = ref('/images/bereket-portrait.jpg');

const togglePhoto = () => {
  selectedHeroPhoto.value = selectedHeroPhoto.value === '/images/bereket-portrait.jpg'
    ? '/images/bereket-lifestyle.jpg'
    : '/images/bereket-portrait.jpg';
};

const scrollTo = (selector) => {
  const el = document.querySelector(selector);
  if (el) {
    const navOffset = 75;
    const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - navOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
};
</script>
