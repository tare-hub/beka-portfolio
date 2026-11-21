<template>
  <footer class="bg-[#050505] border-t border-[#1C1C1C] text-zinc-400 text-xs relative overflow-hidden">
    <div class="gold-divider absolute top-0 left-0"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
      
      <!-- Top Row: Logo, Links & Back to Top -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#1C1C1C] items-start">
        
        <!-- Brand Column (5 cols) -->
        <div class="md:col-span-5 space-y-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-[#1C180B] to-[#0D0D0D] border border-gold/50 flex items-center justify-center shadow-gold-sm">
              <span class="font-serif text-lg font-bold text-gold-gradient tracking-wider">BY</span>
            </div>
            <div>
              <span class="text-sm font-semibold tracking-[0.2em] text-white uppercase block">
                BEREKET YARED
              </span>
              <span class="text-[10px] tracking-widest text-gold-light font-mono block">
                FOREX TRADER | MARKET ANALYST
              </span>
            </div>
          </div>

          <p class="text-xs text-zinc-400 leading-relaxed max-w-sm">
            Navigating global financial markets through strategic analysis, disciplined execution, and intelligent risk management. Dedicated to mastering the art of currency trading.
          </p>

          <!-- Socials -->
          <div class="flex items-center gap-3 pt-2">
            <a 
              :href="`https://t.me/${traderData.contact.telegram.replace('@', '')}`" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Telegram"
              class="w-9 h-9 rounded-lg bg-[#111111] border border-[#222222] hover:border-gold/40 hover:text-gold flex items-center justify-center text-zinc-400 transition-colors"
            >
              <Send :size="15" />
            </a>
            <a 
              :href="traderData.contact.linkedin" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              class="w-9 h-9 rounded-lg bg-[#111111] border border-[#222222] hover:border-gold/40 hover:text-gold flex items-center justify-center text-zinc-400 transition-colors"
            >
              <Linkedin :size="15" />
            </a>
            <a 
              :href="traderData.contact.instagram" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Instagram"
              class="w-9 h-9 rounded-lg bg-[#111111] border border-[#222222] hover:border-gold/40 hover:text-gold flex items-center justify-center text-zinc-400 transition-colors"
            >
              <Instagram :size="15" />
            </a>
            <a 
              :href="`mailto:${traderData.contact.email}`" 
              aria-label="Email"
              class="w-9 h-9 rounded-lg bg-[#111111] border border-[#222222] hover:border-gold/40 hover:text-gold flex items-center justify-center text-zinc-400 transition-colors"
            >
              <Mail :size="15" />
            </a>
          </div>
        </div>

        <!-- Navigation Links Column (4 cols) -->
        <div class="md:col-span-4 grid grid-cols-2 gap-6">
          <div class="space-y-3">
            <h4 class="text-xs font-mono uppercase tracking-wider text-white font-semibold">Navigation</h4>
            <ul class="space-y-2 text-xs">
              <li><a href="#home" @click.prevent="scrollTo('#home')" class="hover:text-gold transition-colors">Home</a></li>
              <li><a href="#about" @click.prevent="scrollTo('#about')" class="hover:text-gold transition-colors">About Bereket</a></li>
              <li><a href="#expertise" @click.prevent="scrollTo('#expertise')" class="hover:text-gold transition-colors">Expertise</a></li>
              <li><a href="#performance" @click.prevent="scrollTo('#performance')" class="hover:text-gold transition-colors">Performance</a></li>
            </ul>
          </div>
          <div class="space-y-3">
            <h4 class="text-xs font-mono uppercase tracking-wider text-white font-semibold">Frameworks</h4>
            <ul class="space-y-2 text-xs">
              <li><a href="#strategies" @click.prevent="scrollTo('#strategies')" class="hover:text-gold transition-colors">Trading Strategy</a></li>
              <li><a href="#insights" @click.prevent="scrollTo('#insights')" class="hover:text-gold transition-colors">Market Journal</a></li>
              <li><a href="#contact" @click.prevent="scrollTo('#contact')" class="hover:text-gold transition-colors">Let's Connect</a></li>
            </ul>
          </div>
        </div>

        <!-- Back to Top Column (3 cols) -->
        <div class="md:col-span-3 flex flex-col md:items-end justify-between space-y-4">
          <button 
            @click="scrollToTop"
            class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#141414] border border-[#2A2A2A] hover:border-gold text-zinc-300 hover:text-white transition-all duration-300 text-xs font-mono group"
          >
            <span>Back to Top</span>
            <ArrowUp :size="14" class="transition-transform group-hover:-translate-y-1 text-gold" />
          </button>
          <span class="text-[11px] font-mono text-zinc-400">
            5+ Years Market Discipline
          </span>
        </div>

      </div>

      <!-- Financial Risk Disclaimer Section -->
      <div class="py-8 border-b border-[#1C1C1C] text-[11px] leading-relaxed text-zinc-400 space-y-2 font-mono">
        <p class="font-bold text-zinc-400 uppercase tracking-wider">
          FINANCIAL RISK DISCLAIMER
        </p>
        <p>
          Forex trading involves substantial risk and may not be suitable for every investor. Past performance is not indicative of future results. Nothing on this website constitutes financial advice, investment advisory, or a recommendation to buy or sell any financial instrument or currency pair. Trading leverage carries significant risk to capital.
        </p>
      </div>

      <!-- Bottom Copyright Row -->
      <div class="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-400 gap-4">
        <p>© 2026 Bereket Yared. All Rights Reserved.</p>
        <p class="font-mono text-[11px] text-zinc-400">
          Designed with Precision & Luxury Financial Architecture.
        </p>
      </div>

    </div>
  </footer>
</template>

<script setup>
import { traderData } from '@/data/trader.js';
import { Send, Linkedin, Instagram, Mail, ArrowUp } from 'lucide-vue-next';

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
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
