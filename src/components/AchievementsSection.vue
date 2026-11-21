<template>
  <section class="py-24 lg:py-32 bg-[#080808] relative overflow-hidden">
    <!-- Glow background -->
    <div class="absolute top-1/2 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[150px] pointer-events-none"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-16 lg:mb-20 space-y-4">
        <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#151515] border border-gold/30 text-gold-light text-xs font-mono tracking-wider uppercase">
          <Award :size="13" />
          <span>Evolution & Mastery</span>
        </div>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
          Experience. Growth. <span class="text-gold-gradient">Progress.</span>
        </h2>
        <p class="text-zinc-400 text-sm sm:text-base leading-relaxed">
          The compounding timeline of systematic market experience, risk management milestones, and technical development.
        </p>
      </div>

      <!-- Vertical Timeline -->
      <div class="relative max-w-4xl mx-auto mb-20">
        <!-- Central vertical line -->
        <div class="absolute top-2 bottom-2 left-4 md:left-1/2 md:-translate-x-1/2 w-0.5 bg-gradient-to-b from-gold/20 via-gold to-gold/20"></div>

        <div class="space-y-12 relative z-10">
          <div 
            v-for="(item, idx) in achievementsData" 
            :key="item.year"
            :class="[
              'flex flex-col md:flex-row items-start gap-8',
              idx % 2 === 0 ? 'md:flex-row-reverse' : ''
            ]"
          >
            <!-- Timeline Center Node -->
            <div class="hidden md:flex absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#080808] border-2 border-gold items-center justify-center shadow-gold-sm mt-5">
              <div class="w-2.5 h-2.5 rounded-full bg-gold"></div>
            </div>

            <!-- Content Card (half width on desktop) -->
            <div class="w-full md:w-[calc(50%-2rem)] ml-10 md:ml-0 p-6 rounded-2xl bg-[#111111] border border-[#222222] hover:border-gold/50 transition-all duration-300 group shadow-lg">
              
              <div class="flex items-center justify-between mb-3">
                <span class="text-xs font-mono font-bold text-gold px-2.5 py-1 rounded bg-gold/10 border border-gold/30">
                  {{ item.year }}
                </span>
                <span class="text-[10px] font-mono uppercase text-zinc-400">
                  {{ item.category }}
                </span>
              </div>

              <h3 class="text-base sm:text-lg font-serif font-bold text-white group-hover:text-gold-light transition-colors mb-2">
                {{ item.title }}
              </h3>

              <p class="text-xs text-zinc-400 leading-relaxed mb-4">
                {{ item.description }}
              </p>

              <!-- Milestone Bullets -->
              <div class="pt-3 border-t border-[#1C1C1C] space-y-1.5">
                <div 
                  v-for="(milestone, mIdx) in item.milestones" 
                  :key="mIdx"
                  class="flex items-start gap-2 text-[11px] text-zinc-300"
                >
                  <CheckCircle :size="13" class="text-gold shrink-0 mt-0.5" />
                  <span>{{ milestone }}</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>

      <!-- Professional Certifications & Education Section -->
      <div class="p-8 rounded-2xl bg-[#111111] border border-[#222222] shadow-xl">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-6 pb-4 border-b border-[#222222] gap-2">
          <div>
            <h3 class="text-lg font-serif font-bold text-white">Professional Accreditations & Standards</h3>
            <p class="text-xs text-zinc-400 font-mono mt-0.5">Continuous institutional coursework and compliance development</p>
          </div>
          <span class="text-xs font-mono text-zinc-400">3 Logged Credentials</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div 
            v-for="cert in certifications" 
            :key="cert.name"
            class="p-4 rounded-xl bg-[#161616] border border-[#242424] hover:border-gold/40 transition-colors flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="text-[10px] font-mono text-gold px-2 py-0.5 rounded bg-gold/10">
                  {{ cert.date }}
                </span>
                <span class="text-[10px] font-mono text-trading-green flex items-center gap-1">
                  <ShieldCheck :size="12" /> {{ cert.status }}
                </span>
              </div>
              <h4 class="text-sm font-semibold text-white mb-1">{{ cert.name }}</h4>
              <p class="text-xs text-zinc-400">{{ cert.issuer }}</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { achievementsData, certifications } from '@/data/achievements.js';
import { Award, CheckCircle, ShieldCheck } from 'lucide-vue-next';
</script>
