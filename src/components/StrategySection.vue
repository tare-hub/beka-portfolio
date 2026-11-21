<template>
  <section id="strategies" class="py-24 lg:py-32 bg-[#080808] relative overflow-hidden">
    <!-- Atmospheric gold glow -->
    <div class="absolute top-1/4 left-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[150px] pointer-events-none"></div>
    <div class="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[150px] pointer-events-none"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-16 lg:mb-20 space-y-4">
        <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#151515] border border-gold/30 text-gold-light text-xs font-mono tracking-wider uppercase">
          <Workflow :size="13" />
          <span>Execution & Evaluation Phases</span>
        </div>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
          Strategy Before <span class="text-gold-gradient">Execution.</span>
        </h2>
        <p class="text-zinc-400 text-sm sm:text-base leading-relaxed">
          "Understanding the markets is an art. Mastering discipline is the strategy." Verified prop firm challenge phases, institutional funding certifications, and a surgical 5-phase trade execution model.
        </p>
      </div>

      <!-- PART 1: VERIFIED PROP FIRM CHALLENGE PHASES & PAYOUT CERTIFICATES -->
      <VerifiedPhases />

      <!-- PART 2: 5-PHASE DAILY TRADE EXECUTION FLOW -->
      <div class="mb-20 p-6 lg:p-10 rounded-2xl bg-[#111111] border border-[#222222] shadow-2xl relative overflow-hidden">
        
        <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-4 border-b border-[#222222] gap-2">
          <div>
            <h3 class="text-lg font-serif font-bold text-white">Daily Execution Flow (5 Phases)</h3>
            <p class="text-xs text-zinc-400 font-mono mt-0.5">Click any phase below to inspect the operational checklist</p>
          </div>
          <span class="text-xs font-mono text-gold-light bg-gold/10 px-3 py-1 rounded-full border border-gold/30 self-start sm:self-auto">
            Active: Phase {{ selectedPhaseIndex + 1 }} of 5
          </span>
        </div>

        <!-- Flowchart Steps -->
        <div class="relative">
          
          <!-- Background Connecting Line (desktop) -->
          <div class="hidden lg:block absolute top-7 left-12 right-12 h-0.5 bg-gradient-to-r from-gold/20 via-gold to-gold/20 z-0"></div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            <div 
              v-for="(step, idx) in processTimeline" 
              :key="step.phase"
              @click="selectedPhaseIndex = idx"
              :class="[
                'p-4 rounded-xl cursor-pointer transition-all duration-300 border text-center flex flex-col items-center group',
                selectedPhaseIndex === idx 
                  ? 'bg-[#181818] border-gold shadow-gold-sm -translate-y-1' 
                  : 'bg-[#141414] border-[#262626] hover:border-gold/40'
              ]"
            >
              <!-- Number Icon Circle -->
              <div 
                :class="[
                  'w-14 h-14 rounded-full flex items-center justify-center font-mono font-bold text-sm mb-3 transition-colors duration-300 border',
                  selectedPhaseIndex === idx 
                    ? 'bg-gold text-black border-gold-light shadow-[0_0_15px_#D4AF37]' 
                    : 'bg-[#1E1E1E] text-gold border-[#2E2E2E] group-hover:border-gold/50'
                ]"
              >
                <component :is="getPhaseIcon(step.icon)" :size="20" />
              </div>

              <!-- Phase Name & Tagline -->
              <span class="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">{{ step.phase }}</span>
              <h4 class="text-xs font-bold text-white mt-1 uppercase tracking-wider group-hover:text-gold transition-colors">
                {{ step.name }}
              </h4>
              <p class="text-[11px] text-zinc-400 mt-1 font-mono leading-tight">
                {{ step.tagline }}
              </p>
            </div>
          </div>

        </div>

        <!-- Active Phase Deep Inspection Card with Animated Transition -->
        <transition 
          mode="out-in"
          enter-active-class="transition duration-300 ease-out"
          enter-from-class="opacity-0 translate-y-3"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-200 ease-in"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 -translate-y-3"
        >
          <div 
            :key="selectedPhaseIndex"
            class="mt-8 p-5 sm:p-6 rounded-xl bg-[#0D0D0D] border border-gold/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-xl bg-gold/10 border border-gold/40 flex items-center justify-center text-gold shrink-0">
                <component :is="getPhaseIcon(processTimeline[selectedPhaseIndex].icon)" :size="24" />
              </div>
              <div>
                <span class="text-[10px] font-mono uppercase text-gold tracking-widest">
                  {{ processTimeline[selectedPhaseIndex].phase }} IN ACTION
                </span>
                <h4 class="text-sm sm:text-base font-semibold text-white">
                  {{ processTimeline[selectedPhaseIndex].name }} — {{ processTimeline[selectedPhaseIndex].tagline }}
                </h4>
                <p class="text-xs text-zinc-400 mt-0.5 leading-relaxed">
                  {{ processTimeline[selectedPhaseIndex].details }}
                </p>
              </div>
            </div>

            <div class="flex items-center gap-2 shrink-0 self-end sm:self-center">
              <button 
                @click="prevPhase"
                class="p-2 rounded-lg bg-[#181818] border border-[#2E2E2E] text-zinc-400 hover:text-white hover:border-gold/40 transition-colors"
                aria-label="Previous Phase"
              >
                <ChevronLeft :size="18" />
              </button>
              <button 
                @click="nextPhase"
                class="p-2 rounded-lg bg-[#181818] border border-[#2E2E2E] text-zinc-400 hover:text-white hover:border-gold/40 transition-colors"
                aria-label="Next Phase"
              >
                <ChevronRight :size="18" />
              </button>
            </div>
          </div>
        </transition>

      </div>

      <!-- PART 3: SIX CORE STRATEGY PRINCIPLES -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="principle in strategyPrinciples" 
          :key="principle.step"
          class="p-6 lg:p-7 rounded-2xl bg-[#121212] border border-[#222222] hover:border-gold/50 transition-all duration-300 flex flex-col justify-between group"
        >
          <div>
            <!-- Step Badge & Icon -->
            <div class="flex items-center justify-between mb-4">
              <span class="text-xs font-mono font-bold text-gold px-2.5 py-1 rounded bg-gold/10 border border-gold/25">
                {{ principle.step }}
              </span>
              <div class="w-10 h-10 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center text-zinc-400 group-hover:text-gold group-hover:border-gold/40 transition-colors">
                <component :is="getPrincipleIcon(principle.icon)" :size="20" />
              </div>
            </div>

            <h3 class="text-lg font-serif font-bold text-white group-hover:text-gold transition-colors mb-2">
              {{ principle.title }}
            </h3>
            <p class="text-xs font-mono text-gold-light/90 mb-3">
              {{ principle.summary }}
            </p>
            <p class="text-xs text-zinc-400 leading-relaxed mb-5">
              {{ principle.description }}
            </p>
          </div>

          <!-- Key Checklist Points -->
          <div class="pt-4 border-t border-[#1C1C1C] space-y-2">
            <div 
              v-for="(point, pIdx) in principle.keyPoints" 
              :key="pIdx"
              class="flex items-start gap-2 text-[11px] text-zinc-300"
            >
              <Check :size="13" class="text-gold shrink-0 mt-0.5" />
              <span>{{ point }}</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { strategyPrinciples, processTimeline } from '@/data/strategy.js';
import VerifiedPhases from './VerifiedPhases.vue';
import { 
  Workflow, 
  Network, 
  Target, 
  Flame, 
  ScanLine, 
  Shield, 
  CheckCircle2, 
  Check, 
  ChevronLeft, 
  ChevronRight,
  Eye,
  Compass,
  Calculator,
  Send,
  BookOpenCheck
} from 'lucide-vue-next';

const selectedPhaseIndex = ref(0);

const principleIcons = {
  Network,
  Target,
  Flame,
  ScanLine,
  Shield,
  CheckCircle2
};

const phaseIcons = {
  Eye,
  Compass,
  Calculator,
  Send,
  BookOpenCheck
};

const getPrincipleIcon = (name) => principleIcons[name] || Network;
const getPhaseIcon = (name) => phaseIcons[name] || Eye;

const prevPhase = () => {
  if (selectedPhaseIndex.value > 0) {
    selectedPhaseIndex.value--;
  } else {
    selectedPhaseIndex.value = processTimeline.length - 1;
  }
};

const nextPhase = () => {
  if (selectedPhaseIndex.value < processTimeline.length - 1) {
    selectedPhaseIndex.value++;
  } else {
    selectedPhaseIndex.value = 0;
  }
};
</script>
