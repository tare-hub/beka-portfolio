<template>
  <section 
    id="home" 
    class="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center justify-center overflow-hidden bg-[#080808]"
  >
    <!-- Background Atmospheric Lighting & Grid Pattern -->
    <div class="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none"></div>
    <div class="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gold/10 rounded-full blur-[140px] pointer-events-none"></div>
    <div class="absolute bottom-10 right-10 w-[400px] h-[400px] bg-trading-green/5 rounded-full blur-[120px] pointer-events-none"></div>

    <!-- Decorative Floating Candlestick Illustrations (SVG) -->
    <div class="absolute left-6 top-1/3 opacity-20 pointer-events-none hidden xl:block animate-candle">
      <svg width="40" height="180" viewBox="0 0 40 180" fill="none">
        <line x1="20" y1="0" x2="20" y2="40" stroke="#16C784" stroke-width="1.5"/>
        <rect x="8" y="40" width="24" height="65" rx="3" fill="#16C784" fill-opacity="0.8"/>
        <line x1="20" y1="105" x2="20" y2="150" stroke="#16C784" stroke-width="1.5"/>
      </svg>
    </div>
    <div class="absolute right-12 top-1/2 opacity-25 pointer-events-none hidden xl:block animate-candle" style="animation-delay: 2s;">
      <svg width="40" height="200" viewBox="0 0 40 200" fill="none">
        <line x1="20" y1="10" x2="20" y2="50" stroke="#D4AF37" stroke-width="1.5"/>
        <rect x="8" y="50" width="24" height="80" rx="3" fill="#D4AF37" fill-opacity="0.8"/>
        <line x1="20" y1="130" x2="20" y2="180" stroke="#D4AF37" stroke-width="1.5"/>
      </svg>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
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

          <!-- CTAs -->
          <div class="flex flex-wrap items-center gap-4 pt-2">
            <a 
              href="#about" 
              @click.prevent="scrollTo('#about')"
              class="gold-btn px-7 py-3.5 rounded-xl text-xs sm:text-sm uppercase tracking-wider font-semibold flex items-center gap-2 group cursor-pointer"
            >
              <span>Discover My Journey</span>
              <Compass :size="16" class="transition-transform group-hover:rotate-45" />
            </a>

            <a 
              href="#contact" 
              @click.prevent="scrollTo('#contact')"
              class="gold-outline-btn px-7 py-3.5 rounded-xl text-xs sm:text-sm uppercase tracking-wider font-medium flex items-center gap-2 group cursor-pointer"
            >
              <span>Let's Connect</span>
              <ArrowRight :size="16" class="transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <!-- Stat Badges Row -->
          <div class="pt-6 border-t border-[#1F1F1F] grid grid-cols-3 gap-4 max-w-xl">
            <div class="space-y-0.5">
              <span class="text-2xl sm:text-3xl font-mono font-bold text-gold-gradient">5+ Years</span>
              <p class="text-[11px] text-zinc-400 font-sans tracking-wide">Market Experience</p>
            </div>
            <div class="space-y-0.5 border-x border-[#222222] px-3">
              <span class="text-2xl sm:text-3xl font-mono font-bold text-white">Price Action</span>
              <p class="text-[11px] text-zinc-400 font-sans tracking-wide">Structural Focus</p>
            </div>
            <div class="space-y-0.5 pl-1">
              <span class="text-2xl sm:text-3xl font-mono font-bold text-trading-green">1:3+ R:R</span>
              <p class="text-[11px] text-zinc-400 font-sans tracking-wide">Risk-First Model</p>
            </div>
          </div>

        </div>

        <!-- Right Column: Premium Trader Portrait Presentation (5 cols) -->
        <div class="lg:col-span-5 relative flex justify-center items-center">
          
          <!-- Outer Gold Glowing Ring -->
          <div class="relative w-full max-w-[420px] aspect-[4/5] rounded-3xl p-1 bg-gradient-to-b from-gold/50 via-gold/10 to-transparent shadow-gold-lg">
            
            <!-- Glassmorphic Card Housing the Portrait -->
            <div class="w-full h-full rounded-[22px] bg-[#111111] overflow-hidden relative border border-[#2A2A2A] group">
              
              <!-- Subtle Market Chart Background Layer -->
              <div class="absolute inset-0 opacity-15 pointer-events-none bg-cover bg-center" style="background-image: url('https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=800&q=80')"></div>
              
              <!-- High-Res Trader Portrait (Editorial Male Executive / Trader) -->
              <img 
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=85" 
                alt="Bereket Yared — Professional Forex Trader" 
                class="w-full h-full object-cover object-top filter brightness-95 contrast-105 group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="eager"
              />

              <!-- Gradient Vignette Overlays -->
              <div class="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/20 to-transparent"></div>
              <div class="absolute inset-0 bg-gradient-to-r from-[#080808]/40 via-transparent to-[#080808]/30"></div>

              <!-- Top Left Status Pill: Verified Trader -->
              <div class="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0D0D0D]/85 backdrop-blur-md border border-gold/40 shadow-md">
                <span class="w-2 h-2 rounded-full bg-trading-green animate-pulse"></span>
                <span class="text-[10px] font-mono tracking-wider uppercase text-zinc-200 font-medium">DISCIPLINED EXECUTION</span>
              </div>

              <!-- Top Right BY Monogram Watermark -->
              <div class="absolute top-4 right-4 z-20 w-8 h-8 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center">
                <span class="font-serif font-bold text-xs text-gold-gradient">BY</span>
              </div>

              <!-- Bottom Glass Info Badge -->
              <div class="absolute bottom-4 left-4 right-4 z-20 p-4 rounded-xl bg-[#141414]/90 backdrop-blur-md border border-gold/30 shadow-lg">
                <div class="flex items-center justify-between">
                  <div>
                    <h3 class="text-sm font-semibold text-white tracking-wide">Bereket Yared</h3>
                    <p class="text-[11px] text-gold-light font-mono">Market Analyst & FX Strategist</p>
                  </div>
                  <div class="text-right">
                    <span class="text-[10px] uppercase font-mono tracking-wider text-zinc-400">Trading Philosophy</span>
                    <p class="text-xs font-semibold text-trading-green flex items-center justify-end gap-1">
                      <ShieldCheck :size="13" /> Capital First
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          <!-- Decorative Floating Card: Session Performance -->
          <div class="hidden sm:flex absolute -bottom-6 -left-6 z-30 p-3.5 rounded-xl bg-[#141414]/95 backdrop-blur-md border border-gold/30 shadow-gold-md items-center gap-3">
            <div class="w-9 h-9 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
              <TrendingUp :size="18" />
            </div>
            <div>
              <p class="text-[10px] font-mono uppercase text-zinc-400 tracking-wider">Edge Consistency</p>
              <p class="text-xs font-bold text-white font-mono flex items-center gap-1.5">
                <span class="text-trading-green font-mono">67.4%</span> Win Rate Logged
              </p>
            </div>
          </div>

          <!-- Decorative Floating Card: Experience Stamp -->
          <div class="hidden sm:flex absolute -top-4 -right-4 z-30 p-3 rounded-xl bg-[#141414]/95 backdrop-blur-md border border-white/15 shadow-lg items-center gap-2.5">
            <div class="w-8 h-8 rounded-lg bg-[#222222] flex items-center justify-center text-gold">
              <Award :size="16" />
            </div>
            <div>
              <p class="text-[10px] font-mono text-zinc-400">Institutional Protocol</p>
              <p class="text-xs font-semibold text-zinc-200">5+ Years Market Edge</p>
            </div>
          </div>

        </div>

      </div>

      <!-- Bottom Scroll Down Indicator -->
      <div class="mt-14 lg:mt-20 flex flex-col items-center justify-center gap-2 text-zinc-400 cursor-pointer" @click="scrollTo('#about')">
        <span class="text-[10px] font-mono tracking-[0.25em] uppercase text-zinc-400 hover:text-gold transition-colors">
          SCROLL TO EXPLORE
        </span>
        <div class="w-5 h-9 rounded-full border border-zinc-600 flex items-start justify-center p-1">
          <div class="w-1 h-2 bg-gold rounded-full animate-bounce"></div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { Compass, ArrowRight, ShieldCheck, TrendingUp, Award } from 'lucide-vue-next';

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
