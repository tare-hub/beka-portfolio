<template>
  <section id="expertise" class="py-24 lg:py-32 bg-[#080808] relative overflow-hidden">
    <!-- Atmospheric background gradient -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-gold/5 rounded-full blur-[160px] pointer-events-none"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-16 lg:mb-20 space-y-4">
        <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#151515] border border-gold/30 text-gold-light text-xs font-mono tracking-wider uppercase">
          <Layers :size="13" />
          <span>Institutional Competencies</span>
        </div>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
          Areas of <span class="text-gold-gradient">Expertise.</span>
        </h2>
        <p class="text-zinc-400 text-sm sm:text-base leading-relaxed">
          A multi-dimensional approach to currency markets, synthesizing macroeconomic dynamics, institutional order flow mechanics, and mathematical risk management.
        </p>
      </div>

      <!-- 3x3 Grid of 9 Expertise Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="item in expertiseList" 
          :key="item.id"
          class="group relative rounded-2xl bg-[#111111] p-6 lg:p-7 border border-[#222222] transition-all duration-300 hover:border-gold/60 hover:-translate-y-1.5 hover:shadow-gold-md flex flex-col justify-between overflow-hidden"
        >
          <!-- Corner gold shimmer effect -->
          <div class="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold/15 to-transparent rounded-bl-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          <div>
            <!-- Top Row: Icon & Category Tag -->
            <div class="flex items-center justify-between mb-5">
              <div class="w-12 h-12 rounded-xl bg-[#181818] border border-[#2A2A2A] group-hover:border-gold/50 group-hover:bg-gold/10 flex items-center justify-center text-gold transition-all duration-300">
                <component :is="getIcon(item.icon)" :size="22" />
              </div>
              <span class="text-[10px] font-mono tracking-wider uppercase px-2.5 py-1 rounded bg-[#181818] border border-[#222222] text-zinc-400 group-hover:text-gold-light group-hover:border-gold/30 transition-colors">
                {{ item.category }}
              </span>
            </div>

            <!-- Title & Short Description -->
            <h3 class="text-lg font-serif font-bold text-white group-hover:text-gold-light transition-colors mb-2.5">
              {{ item.title }}
            </h3>
            <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-4">
              {{ item.shortDesc }}
            </p>
          </div>

          <!-- Bottom: Expandable or Detailed Tools -->
          <div class="pt-4 border-t border-[#1C1C1C] space-y-2">
            <p class="text-[11px] text-zinc-500 font-sans italic">
              {{ item.details }}
            </p>
            <div class="flex flex-wrap gap-1.5 pt-1">
              <span 
                v-for="(tool, tIdx) in item.tools" 
                :key="tIdx"
                class="text-[10px] font-mono px-2 py-0.5 rounded bg-[#161616] border border-[#222222] text-zinc-300"
              >
                {{ tool }}
              </span>
            </div>
          </div>

          <!-- Bottom border highlight on hover -->
          <div class="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
      </div>

      <!-- Additional Section Footer Note -->
      <div class="mt-14 p-6 rounded-2xl bg-[#0F0F0F] border border-[#222222] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-gold/15 flex items-center justify-center text-gold shrink-0">
            <CheckCircle2 :size="18" />
          </div>
          <p class="text-xs sm:text-sm text-zinc-300">
            All nine methodologies are synthesized into a single repeatable execution playbook deployed on daily sessions.
          </p>
        </div>
        <a 
          href="#strategies" 
          class="shrink-0 text-xs font-mono text-gold-light hover:text-white flex items-center gap-1.5 transition-colors"
        >
          <span>View Execution Process</span>
          <ArrowRight :size="14" />
        </a>
      </div>

    </div>
  </section>
</template>

<script setup>
import { expertiseList } from '@/data/expertise.js';
import { 
  Layers, 
  Compass, 
  BarChart3, 
  FileSpreadsheet, 
  Activity, 
  Droplets, 
  Zap, 
  Calendar, 
  ShieldAlert, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-vue-next';

const iconsMap = {
  Compass,
  BarChart3,
  FileSpreadsheet,
  Activity,
  Layers,
  Droplets,
  Zap,
  Calendar,
  ShieldAlert
};

const getIcon = (iconName) => iconsMap[iconName] || Activity;
</script>
