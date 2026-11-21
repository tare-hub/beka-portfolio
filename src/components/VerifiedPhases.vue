<template>
  <div class="rounded-3xl bg-[#0F0F0F] border border-gold/40 p-6 sm:p-10 shadow-2xl relative overflow-hidden mb-16">
    
    <!-- Ambient Gold Background Glows -->
    <div class="absolute -top-20 -right-20 w-80 h-80 bg-gold/10 rounded-full blur-[100px] pointer-events-none"></div>
    <div class="absolute -bottom-20 -left-20 w-80 h-80 bg-trading-green/5 rounded-full blur-[100px] pointer-events-none"></div>

    <!-- Header & Summary Stats -->
    <div class="flex flex-col lg:flex-row lg:items-center justify-between pb-8 mb-8 border-b border-[#222222] gap-6 relative z-10">
      <div class="space-y-2">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold-light text-xs font-mono uppercase tracking-wider">
          <Award :size="13" />
          <span>Verified Prop Firm Challenges & Payouts</span>
        </div>
        <h3 class="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
          Challenge Phases & <span class="text-gold-gradient">Profit Distributions.</span>
        </h3>
        <p class="text-xs sm:text-sm text-zinc-400 font-sans max-w-xl">
          Genuine, verified certificate records from <strong class="text-white">GOAT Funded Trader (GFT)</strong> awarded to Bereket Yared across 10K & 25K challenge tiers.
        </p>
      </div>

      <!-- Live KPI Badges -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
        <div class="p-3 rounded-xl bg-[#141414] border border-[#262626] text-center">
          <span class="text-[10px] text-zinc-500 uppercase block">Total Capital</span>
          <span class="text-sm font-bold text-white">$85,000+</span>
        </div>
        <div class="p-3 rounded-xl bg-[#141414] border border-[#262626] text-center">
          <span class="text-[10px] text-zinc-500 uppercase block">Total Payouts</span>
          <span class="text-sm font-bold text-trading-green">$1,049.53</span>
        </div>
        <div class="p-3 rounded-xl bg-[#141414] border border-[#262626] text-center">
          <span class="text-[10px] text-zinc-500 uppercase block">Pass Rate</span>
          <span class="text-sm font-bold text-gold">100%</span>
        </div>
        <div class="p-3 rounded-xl bg-[#141414] border border-[#262626] text-center">
          <span class="text-[10px] text-zinc-500 uppercase block">Certificates</span>
          <span class="text-sm font-bold text-zinc-200">7 Verified</span>
        </div>
      </div>
    </div>

    <!-- Filter Category Pills & Controls -->
    <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 relative z-10">
      
      <!-- Filter Tabs -->
      <div class="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar max-w-full">
        <button 
          v-for="filter in filterOptions" 
          :key="filter.value"
          @click="selectFilter(filter.value)"
          :class="[
            'px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-200 shrink-0 border flex items-center gap-1.5',
            activeFilter === filter.value 
              ? 'bg-gold text-black border-gold-light font-bold shadow-gold-sm' 
              : 'bg-[#141414] text-zinc-400 border-[#262626] hover:text-white hover:border-gold/30'
          ]"
        >
          <span>{{ filter.label }}</span>
          <span class="text-[10px] opacity-75">({{ filter.count }})</span>
        </button>
      </div>

      <!-- Autoplay & Navigation Controls -->
      <div class="flex items-center gap-2 self-end sm:self-auto shrink-0">
        <button 
          @click="toggleAutoplay"
          class="p-2 rounded-lg bg-[#161616] border border-[#2A2A2A] text-zinc-400 hover:text-gold transition-colors text-xs font-mono flex items-center gap-1.5"
          :title="isAutoplay ? 'Pause auto-rotation' : 'Start auto-rotation'"
        >
          <Pause v-if="isAutoplay" :size="14" />
          <Play v-else :size="14" />
          <span class="hidden md:inline">{{ isAutoplay ? 'Autoplay On' : 'Paused' }}</span>
        </button>

        <button 
          @click="prevSlide"
          class="p-2 rounded-lg bg-[#161616] border border-[#2A2A2A] text-zinc-400 hover:text-white hover:border-gold/50 transition-colors"
          aria-label="Previous Certificate"
        >
          <ChevronLeft :size="18" />
        </button>
        <button 
          @click="nextSlide"
          class="p-2 rounded-lg bg-[#161616] border border-[#2A2A2A] text-zinc-400 hover:text-white hover:border-gold/50 transition-colors"
          aria-label="Next Certificate"
        >
          <ChevronRight :size="18" />
        </button>
      </div>

    </div>

    <!-- Active Certificate Spotlight Showcase (Fluid Animation) -->
    <div 
      class="relative min-h-[440px] sm:min-h-[460px] flex items-center justify-center z-10"
      @mouseenter="handleMouseEnter"
      @mouseleave="handleMouseLeave"
    >
      <!-- Transition Container -->
      <transition 
        :name="transitionDirection"
        mode="out-in"
      >
        <div 
          :key="currentCert.id"
          class="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#131313] border border-gold/30 rounded-2xl p-6 sm:p-8 shadow-xl"
        >
          <!-- Left: High-Impact Certificate Display (5 cols) -->
          <div class="lg:col-span-5 relative flex justify-center">
            
            <div 
              @click="openModal(currentCert)"
              class="relative max-w-[340px] w-full aspect-[4/5] rounded-xl overflow-hidden border-2 border-gold/50 shadow-[0_0_30px_rgba(212,175,55,0.25)] group cursor-zoom-in bg-black"
            >
              <img 
                :src="currentCert.image" 
                :alt="currentCert.title" 
                class="w-full h-full object-cover object-center filter contrast-105 group-hover:scale-105 transition-transform duration-500"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span class="text-xs font-mono text-gold-light flex items-center gap-1.5 bg-black/80 px-3 py-1 rounded-full border border-gold/40">
                  <Maximize2 :size="13" /> Click to Inspect High-Res
                </span>
              </div>

              <!-- Top Left Phase Badge -->
              <div class="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/85 backdrop-blur-md border border-gold/40 text-[10px] font-mono text-gold font-bold">
                {{ currentCert.badge }}
              </div>
            </div>

          </div>

          <!-- Right: Certificate Story & Milestones (7 cols) -->
          <div class="lg:col-span-7 space-y-5 text-left">
            
            <div class="flex items-center justify-between">
              <span class="text-xs font-mono text-trading-green bg-trading-green-bg px-2.5 py-1 rounded-md border border-trading-green/30 flex items-center gap-1.5">
                <CheckCircle2 :size="13" /> Verified by GOAT Funded Trader
              </span>
              <span class="text-xs font-mono text-zinc-500">{{ currentCert.dateFormatted }}</span>
            </div>

            <div>
              <h4 class="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                {{ currentCert.title }}
              </h4>
              <p class="text-xs font-mono text-gold mt-1 tracking-wide">
                {{ currentCert.firm }} • {{ currentCert.accountSize }}
              </p>
            </div>

            <p class="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
              {{ currentCert.description }}
            </p>

            <!-- Highlights Grid -->
            <div class="grid grid-cols-2 gap-3 pt-2">
              <div class="p-3 rounded-lg bg-[#181818] border border-[#262626]">
                <span class="text-[10px] text-zinc-500 font-mono uppercase block">Trader Recipient</span>
                <span class="text-xs font-semibold text-white font-mono">Bereket Yared</span>
              </div>
              <div class="p-3 rounded-lg bg-[#181818] border border-[#262626]">
                <span class="text-[10px] text-zinc-500 font-mono uppercase block">Phase Milestone / Yield</span>
                <span class="text-xs font-bold text-trading-green font-mono">{{ currentCert.amount }}</span>
              </div>
              <div class="p-3 rounded-lg bg-[#181818] border border-[#262626]">
                <span class="text-[10px] text-zinc-500 font-mono uppercase block">Verification Date</span>
                <span class="text-xs font-medium text-zinc-300 font-mono">{{ currentCert.dateFormatted }}</span>
              </div>
              <div class="p-3 rounded-lg bg-[#181818] border border-[#262626]">
                <span class="text-[10px] text-zinc-500 font-mono uppercase block">Firm Signatories</span>
                <span class="text-xs font-medium text-zinc-400 font-mono truncate">{{ currentCert.founders }}</span>
              </div>
            </div>

            <!-- Inspect Button -->
            <div class="pt-2 flex flex-wrap items-center gap-3">
              <button 
                @click="openModal(currentCert)"
                class="gold-btn px-6 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider font-semibold flex items-center gap-2"
              >
                <span>Inspect Certificate</span>
                <Maximize2 :size="14" />
              </button>

              <span class="text-[11px] font-mono text-zinc-500">
                Item {{ activeIndex + 1 }} of {{ filteredCerts.length }}
              </span>
            </div>

          </div>

        </div>
      </transition>
    </div>

    <!-- Thumbnails Strip with Active Selection -->
    <div class="mt-8 pt-6 border-t border-[#222222] relative z-10">
      <div class="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
        <button 
          v-for="(c, idx) in filteredCerts" 
          :key="c.id"
          @click="selectCertByIndex(idx)"
          :class="[
            'relative w-20 sm:w-24 aspect-[4/5] rounded-lg overflow-hidden shrink-0 border-2 transition-all duration-300 group',
            activeIndex === idx 
              ? 'border-gold shadow-[0_0_15px_rgba(212,175,55,0.4)] scale-105' 
              : 'border-[#262626] opacity-60 hover:opacity-100 hover:border-gold/40'
          ]"
        >
          <img :src="c.image" :alt="c.title" class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors"></div>
          <div 
            v-if="activeIndex === idx" 
            class="absolute bottom-0 left-0 right-0 h-1 bg-gold"
          ></div>
        </button>
      </div>

      <!-- Autoplay Progress Indicator Bar -->
      <div v-if="isAutoplay" class="w-full bg-[#1A1A1A] h-1 rounded-full overflow-hidden mt-4">
        <div 
          class="bg-gold h-full transition-all duration-100 ease-linear"
          :style="{ width: `${progressPercent}%` }"
        ></div>
      </div>
    </div>

    <!-- Lightbox Modal -->
    <CertificateModal 
      :is-open="isModalOpen" 
      :cert="selectedCertForModal" 
      @close="isModalOpen = false" 
    />

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { certificatesData } from '@/data/certificates.js';
import CertificateModal from './CertificateModal.vue';
import { 
  Award, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Maximize2, 
  Pause, 
  Play 
} from 'lucide-vue-next';

const activeFilter = ref('all');
const activeIndex = ref(0);
const transitionDirection = ref('slide-right');
const isAutoplay = ref(true);
const progressPercent = ref(0);
const isModalOpen = ref(false);
const selectedCertForModal = ref(null);

let autoplayTimer = null;
let progressTimer = null;

const filterOptions = computed(() => [
  { label: 'All Certificates', value: 'all', count: certificatesData.length },
  { label: 'Phase 1 Passed', value: 'phase1', count: certificatesData.filter(c => c.type === 'phase1').length },
  { label: 'Phase 2 Passed', value: 'phase2', count: certificatesData.filter(c => c.type === 'phase2').length },
  { label: 'Funded Status', value: 'completed', count: certificatesData.filter(c => c.type === 'completed').length },
  { label: 'Payout Split', value: 'payout', count: certificatesData.filter(c => c.type === 'payout').length },
]);

const filteredCerts = computed(() => {
  if (activeFilter.value === 'all') return certificatesData;
  return certificatesData.filter(c => c.type === activeFilter.value);
});

const currentCert = computed(() => {
  return filteredCerts.value[activeIndex.value] || filteredCerts.value[0];
});

const selectFilter = (val) => {
  activeFilter.value = val;
  activeIndex.value = 0;
  resetProgress();
};

const selectCertByIndex = (idx) => {
  transitionDirection.value = idx > activeIndex.value ? 'slide-left' : 'slide-right';
  activeIndex.value = idx;
  resetProgress();
};

const nextSlide = () => {
  transitionDirection.value = 'slide-left';
  if (activeIndex.value < filteredCerts.value.length - 1) {
    activeIndex.value++;
  } else {
    activeIndex.value = 0;
  }
  resetProgress();
};

const prevSlide = () => {
  transitionDirection.value = 'slide-right';
  if (activeIndex.value > 0) {
    activeIndex.value--;
  } else {
    activeIndex.value = filteredCerts.value.length - 1;
  }
  resetProgress();
};

const resetProgress = () => {
  progressPercent.value = 0;
};

const toggleAutoplay = () => {
  isAutoplay.value = !isAutoplay.value;
  if (!isAutoplay.value) {
    progressPercent.value = 0;
  }
};

const handleMouseEnter = () => {
  // Pause progress smoothly on hover
  isAutoplay.value = false;
};

const handleMouseLeave = () => {
  isAutoplay.value = true;
};

const openModal = (cert) => {
  selectedCertForModal.value = cert;
  isModalOpen.value = true;
};

// Autoplay tick
onMounted(() => {
  const tickInterval = 50; // ms
  const totalDuration = 6000; // 6s per slide

  progressTimer = setInterval(() => {
    if (isAutoplay.value && !isModalOpen.value) {
      progressPercent.value += (tickInterval / totalDuration) * 100;
      if (progressPercent.value >= 100) {
        progressPercent.value = 0;
        nextSlide();
      }
    }
  }, tickInterval);
});

onUnmounted(() => {
  if (progressTimer) clearInterval(progressTimer);
});
</script>

<style scoped>
/* Slide left animation */
.slide-left-enter-active,
.slide-left-leave-active {
  transition: all 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-left-enter-from {
  opacity: 0;
  transform: translateX(40px) scale(0.97);
}
.slide-left-leave-to {
  opacity: 0;
  transform: translateX(-40px) scale(0.97);
}

/* Slide right animation */
.slide-right-enter-active,
.slide-right-leave-active {
  transition: all 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-right-enter-from {
  opacity: 0;
  transform: translateX(-40px) scale(0.97);
}
.slide-right-leave-to {
  opacity: 0;
  transform: translateX(40px) scale(0.97);
}
</style>
