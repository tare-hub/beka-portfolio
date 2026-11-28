<template>
  <section id="about" class="py-24 lg:py-32 bg-[#0C0C0C] relative overflow-hidden border-t border-[#1C1C1C]">
    <!-- Background Accents -->
    <div class="absolute -top-32 -left-32 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none"></div>
    <div class="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[150px] pointer-events-none"></div>
    <div class="gold-divider absolute top-0 left-0"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      
      <!-- Section Header -->
      <div class="mb-16 max-w-3xl">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151515] border border-gold/30 text-gold-light text-xs font-mono tracking-wider uppercase mb-3">
          <Sparkles :size="12" />
          <span>About Bereket Yared</span>
        </div>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
          Behind Every Trade, <br class="hidden sm:block" />
          <span class="text-gold-gradient">There Is A Strategy.</span>
        </h2>
        <p class="mt-4 text-zinc-400 text-base sm:text-lg font-sans">
          "Beyond the Charts." Exploring the discipline, structural mindset, and relentless execution behind high-performance currency trading.
        </p>
      </div>

      <!-- Main Two-Column Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        <!-- Left Column: Bereket Yared Authentic Photos & Key Cards (5 cols) -->
        <div class="lg:col-span-5 space-y-6">
          <div class="relative rounded-2xl overflow-hidden border border-gold/30 shadow-2xl bg-[#141414] group">
            
            <!-- Real Photo Presentation with Transition -->
            <div class="aspect-[4/5] w-full overflow-hidden relative bg-black">
              <transition 
                mode="out-in"
                enter-active-class="transition duration-300 ease-out"
                enter-from-class="opacity-0 scale-98"
                enter-to-class="opacity-100 scale-100"
                leave-active-class="transition duration-200 ease-in"
                leave-from-class="opacity-100 scale-100"
                leave-to-class="opacity-0 scale-98"
              >
                <img 
                  :key="currentPhotoIndex"
                  :src="photos[currentPhotoIndex].src" 
                  :alt="photos[currentPhotoIndex].label" 
                  class="w-full h-full object-cover object-top filter contrast-105 group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </transition>
              <div class="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-transparent to-black/20 pointer-events-none"></div>

              <!-- Photo Switcher Interactive Pill -->
              <div class="absolute top-4 left-4 z-20 flex items-center gap-1.5 p-1 rounded-xl bg-black/80 backdrop-blur-md border border-gold/40">
                <button 
                  v-for="(photo, pIdx) in photos" 
                  :key="photo.id"
                  @click="currentPhotoIndex = pIdx"
                  :class="[
                    'px-2.5 py-1 rounded-lg text-[10px] font-mono transition-all',
                    currentPhotoIndex === pIdx 
                      ? 'bg-gold text-black font-bold shadow-sm' 
                      : 'text-zinc-400 hover:text-white'
                  ]"
                >
                  {{ photo.tag }}
                </button>
              </div>

              <!-- Monogram badge -->
              <div class="absolute top-4 right-4 px-3 py-1 rounded bg-black/80 backdrop-blur-md border border-gold/40 text-gold text-xs font-serif font-bold">
                BEREKET YARED
              </div>

              <!-- Quote overlay on image -->
              <div class="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#0F0F0F]/90 backdrop-blur-md border border-[#2A2A2A]">
                <p class="text-xs italic font-serif text-zinc-200">
                  "Understanding the markets is an art. Mastering discipline is the strategy."
                </p>
                <span class="block mt-1 text-[10px] font-mono uppercase text-gold tracking-wider">
                  — Bereket Yared • Professional Forex Trader
                </span>
              </div>
            </div>

          </div>

          <!-- Bottom Micro Highlight -->
          <div class="p-5 rounded-2xl glass-card border border-[#222222] flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <CheckCircle :size="20" />
              </div>
              <div>
                <p class="text-xs font-semibold text-white">Institutional Execution</p>
                <p class="text-[11px] text-zinc-400">Strict adherence to written trade plans</p>
              </div>
            </div>
            <span class="text-xs font-mono font-bold text-trading-green bg-trading-green-bg px-2.5 py-1 rounded border border-trading-green/20">
              GFT VERIFIED
            </span>
          </div>
        </div>

        <!-- Right Column: Editorial Biography & Pillars (7 cols) -->
        <div class="lg:col-span-7 space-y-8">
          
          <!-- Editorial Bio Paragraphs -->
          <div class="space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
            <p class="text-base sm:text-lg text-white font-medium">
              Bereket Yared is a Forex Trader passionate about understanding financial markets, identifying trading opportunities, and continuously improving his trading discipline. With more than five years of experience, he focuses on strategic market analysis, technical insights, and responsible risk management.
            </p>
            <p>
              Starting his journey in the currency markets over half a decade ago, Bereket recognized early that longevity in trading is determined not by predicting the future, but by managing probability, liquidity sweeps, and capital exposure.
            </p>
            <p>
              His methodology bridges macro-economic fundamentals with precision price delivery. By deciphering how institutional market makers position liquidity across London and New York sessions, he formulates asymmetric risk-to-reward setups.
            </p>
            <p>
              Beyond the terminal screens, Bereket treats trading as a refined discipline of emotional mastery, statistical edge, and rigorous journaling. Every single market engagement is governed by predefined checklists, leaving zero room for impulsive decisions.
            </p>
          </div>

          <!-- 3 Information Cards (Specified in Requirements) -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div class="p-4 rounded-xl bg-[#141414] border border-[#242424] hover:border-gold/50 transition-all duration-300 space-y-2 group">
              <div class="w-8 h-8 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center text-gold group-hover:scale-110 transition-transform">
                <TrendingUp :size="16" />
              </div>
              <h3 class="text-sm font-semibold text-white group-hover:text-gold transition-colors">
                5+ Years Experience
              </h3>
              <p class="text-xs text-zinc-400 leading-relaxed">
                Weathered volatile market cycles, geopolitical shifts, and central bank monetary regimes.
              </p>
            </div>

            <div class="p-4 rounded-xl bg-[#141414] border border-[#242424] hover:border-gold/50 transition-all duration-300 space-y-2 group">
              <div class="w-8 h-8 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center text-gold group-hover:scale-110 transition-transform">
                <Globe :size="16" />
              </div>
              <h3 class="text-sm font-semibold text-white group-hover:text-gold transition-colors">
                Global FX Focus
              </h3>
              <p class="text-xs text-zinc-400 leading-relaxed">
                Specialized in high-liquidity currency pairs: EUR/USD, GBP/USD, USD/JPY, and Gold (XAU/USD).
              </p>
            </div>

            <div class="p-4 rounded-xl bg-[#141414] border border-[#242424] hover:border-gold/50 transition-all duration-300 space-y-2 group">
              <div class="w-8 h-8 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center text-gold group-hover:scale-110 transition-transform">
                <ShieldCheck :size="16" />
              </div>
              <h3 class="text-sm font-semibold text-white group-hover:text-gold transition-colors">
                Risk-First Philosophy
              </h3>
              <p class="text-xs text-zinc-400 leading-relaxed">
                Capital preservation precedes capital growth. Controlled drawdown models with non-negotiable stops.
              </p>
            </div>
          </div>

          <!-- Four Core Pillars -->
          <div class="pt-6 border-t border-[#1F1F1F]">
            <h4 class="text-xs font-mono uppercase tracking-[0.2em] text-gold-light mb-4 font-semibold">
              Core Strategic Foundations
            </h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div 
                v-for="(pillar, index) in pillars" 
                :key="index"
                class="flex items-start gap-3 p-3 rounded-lg bg-[#111111] border border-[#1E1E1E]"
              >
                <span class="w-5 h-5 rounded-full bg-gold/15 text-gold text-[10px] font-mono flex items-center justify-center shrink-0 mt-0.5">
                  0{{ index + 1 }}
                </span>
                <div>
                  <h5 class="text-xs font-semibold text-white">{{ pillar.title }}</h5>
                  <p class="text-[11px] text-zinc-400 mt-0.5 leading-normal">{{ pillar.desc }}</p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { Sparkles, TrendingUp, Globe, ShieldCheck, CheckCircle } from 'lucide-vue-next';

const currentPhotoIndex = ref(0);

const photos = [
  {
    id: 'portrait',
    tag: 'Portrait',
    label: 'Bereket Yared Portrait',
    src: '/images/bereket-portrait.jpg'
  },
  {
    id: 'lifestyle',
    tag: 'Discipline',
    label: 'Bereket Yared Physical Discipline',
    src: '/images/bereket-lifestyle.jpg'
  }
];

const pillars = [
  { title: "Statistical Edge", desc: "Backtested data models with over 2,000 recorded execution logs." },
  { title: "Psychological Fortitude", desc: "Unwavering commitment to process regardless of short-term variance." },
  { title: "Liquidity Dynamics", desc: "Understanding the footprints of institutional volume and order blocks." },
  { title: "Systematic Review", desc: "Weekly post-market debriefs and continuous parameter optimization." }
];
</script>
