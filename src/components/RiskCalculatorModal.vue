<template>
  <transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0 scale-95"
    enter-to-class="opacity-100 scale-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100 scale-100"
    leave-to-class="opacity-0 scale-95"
  >
    <div 
      v-if="isOpen" 
      class="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      @click.self="close"
    >
      <div 
        class="bg-[#111111] border border-gold/40 rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-[0_0_50px_rgba(212,175,55,0.25)] relative text-left"
      >
        <!-- Modal Header -->
        <div class="flex items-center justify-between pb-4 border-b border-[#222222] mb-6">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-gold/10 border border-gold/40 flex items-center justify-center text-gold">
              <Calculator :size="20" />
            </div>
            <div>
              <h3 class="text-lg font-serif font-bold text-white">Institutional Risk & Lot Calculator</h3>
              <p class="text-[11px] font-mono text-zinc-400">Position Sizing Engine • Fixed Fractional Model</p>
            </div>
          </div>

          <button 
            @click="close"
            class="p-2 rounded-full bg-[#181818] border border-[#2A2A2A] text-zinc-400 hover:text-white hover:border-gold/50 transition-colors"
          >
            <X :size="18" />
          </button>
        </div>

        <!-- Form Inputs Grid -->
        <div class="space-y-5 font-mono text-xs">
          
          <!-- Pair & Balance Row -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-zinc-400 uppercase tracking-wider text-[10px] mb-1.5">Asset / Pair</label>
              <select 
                v-model="pair"
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#161616] border border-[#2A2A2A] text-white focus:outline-none focus:border-gold transition-colors font-sans text-xs"
              >
                <option value="EUR/USD">EUR/USD (Major FX)</option>
                <option value="GBP/USD">GBP/USD (Major FX)</option>
                <option value="USD/JPY">USD/JPY (Major FX)</option>
                <option value="XAU/USD">XAU/USD (Gold Spot)</option>
              </select>
            </div>

            <div>
              <label class="block text-zinc-400 uppercase tracking-wider text-[10px] mb-1.5">Account Size ($)</label>
              <div class="relative">
                <input 
                  v-model.number="accountSize" 
                  type="number"
                  step="1000"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-[#161616] border border-[#2A2A2A] text-white focus:outline-none focus:border-gold transition-colors font-mono text-xs"
                />
              </div>
              <!-- Presets -->
              <div class="flex gap-1.5 mt-1.5">
                <button 
                  v-for="preset in [10000, 25000, 50000, 100000]" 
                  :key="preset"
                  @click="accountSize = preset"
                  class="text-[9px] px-1.5 py-0.5 rounded bg-[#1C1C1C] text-zinc-400 hover:text-gold hover:border-gold/30 border border-transparent"
                >
                  ${{ preset / 1000 }}k
                </button>
              </div>
            </div>
          </div>

          <!-- Risk % and Stop Loss (Pips) -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div class="flex justify-between items-center mb-1.5">
                <label class="text-zinc-400 uppercase tracking-wider text-[10px]">Risk Per Trade (%)</label>
                <span class="text-gold font-bold">{{ riskPercent }}%</span>
              </div>
              <input 
                v-model.number="riskPercent" 
                type="range" 
                min="0.25" 
                max="2.5" 
                step="0.25"
                class="w-full accent-gold cursor-pointer"
              />
              <div class="flex justify-between text-[9px] text-zinc-500 mt-1">
                <span>0.25% (Conservative)</span>
                <span>1.0% (Standard)</span>
                <span>2.0% (Max)</span>
              </div>
            </div>

            <div>
              <label class="block text-zinc-400 uppercase tracking-wider text-[10px] mb-1.5">Stop Loss Distance (Pips)</label>
              <input 
                v-model.number="stopLossPips" 
                type="number"
                step="1"
                min="3"
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#161616] border border-[#2A2A2A] text-white focus:outline-none focus:border-gold transition-colors font-mono text-xs"
              />
              <div class="flex gap-1.5 mt-1.5">
                <button 
                  v-for="sl in [12, 18, 25, 35]" 
                  :key="sl"
                  @click="stopLossPips = sl"
                  class="text-[9px] px-1.5 py-0.5 rounded bg-[#1C1C1C] text-zinc-400 hover:text-gold border border-transparent"
                >
                  {{ sl }} pips
                </button>
              </div>
            </div>
          </div>

          <!-- Result Display Box -->
          <div class="p-5 rounded-xl bg-[#0A0A0A] border border-gold/40 shadow-inner space-y-4">
            
            <div class="flex items-center justify-between pb-3 border-b border-[#222222]">
              <div>
                <span class="text-[10px] text-zinc-500 uppercase tracking-wider block">Recommended Lot Sizing</span>
                <span class="text-2xl sm:text-3xl font-mono font-bold text-gold-gradient">{{ calculatedLotSize }} Lots</span>
              </div>
              <button 
                @click="copyLots"
                class="px-3 py-1.5 rounded-lg bg-gold/10 hover:bg-gold hover:text-black border border-gold/30 text-gold text-xs font-mono transition-colors"
              >
                {{ copied ? 'Copied!' : 'Copy Lots' }}
              </button>
            </div>

            <!-- Quantitative Breakdown -->
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div class="p-2.5 rounded-lg bg-[#141414] border border-[#222222]">
                <span class="text-[9px] text-zinc-500 uppercase block">Dollar Risk (1R)</span>
                <span class="text-xs font-bold text-trading-red font-mono">-${{ dollarRisk.toFixed(2) }}</span>
              </div>
              <div class="p-2.5 rounded-lg bg-[#141414] border border-[#222222]">
                <span class="text-[9px] text-zinc-500 uppercase block">Target Profit (1:3 R:R)</span>
                <span class="text-xs font-bold text-trading-green font-mono">+${{ (dollarRisk * 3).toFixed(2) }}</span>
              </div>
              <div class="p-2.5 rounded-lg bg-[#141414] border border-[#222222] col-span-2 sm:col-span-1">
                <span class="text-[9px] text-zinc-500 uppercase block">Pip Value</span>
                <span class="text-xs font-bold text-zinc-200 font-mono">${{ pipValue.toFixed(2) }}/pip</span>
              </div>
            </div>

            <!-- Risk Status Pill -->
            <div class="flex items-center gap-2 text-[11px] text-zinc-300 pt-1">
              <ShieldCheck :size="14" class="text-trading-green shrink-0" />
              <span>
                {{ riskPercent <= 1 ? 'Optimal Institutional Risk: Controlled exposure under 1.0% limit.' : 'Caution: High risk parameter exceeding standard 1.0% capital rule.' }}
              </span>
            </div>

          </div>

        </div>

        <!-- Footer -->
        <div class="mt-6 pt-4 border-t border-[#222222] flex items-center justify-between text-xs font-mono">
          <span class="text-[11px] text-zinc-500">Bereket Yared Risk Architecture</span>
          <button 
            @click="close"
            class="px-5 py-2 rounded-xl gold-btn text-xs font-semibold"
          >
            Apply to Trade Plan
          </button>
        </div>

      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, computed } from 'vue';
import { Calculator, X, ShieldCheck } from 'lucide-vue-next';

defineProps({
  isOpen: Boolean
});

const emit = defineEmits(['close']);

const pair = ref('EUR/USD');
const accountSize = ref(25000);
const riskPercent = ref(1.0);
const stopLossPips = ref(18);
const copied = ref(false);

const dollarRisk = computed(() => {
  return (accountSize.value * riskPercent.value) / 100;
});

const pipValue = computed(() => {
  if (stopLossPips.value <= 0) return 0;
  return dollarRisk.value / stopLossPips.value;
});

const calculatedLotSize = computed(() => {
  if (stopLossPips.value <= 0) return '0.00';
  // Standard FX lot: 1 lot = $10/pip on EUR/USD
  const lot = (dollarRisk.value / (stopLossPips.value * 10));
  return Math.max(0.01, lot).toFixed(2);
});

const copyLots = () => {
  navigator.clipboard.writeText(calculatedLotSize.value);
  copied.value = true;
  setTimeout(() => {
    copied.value = false;
  }, 2000);
};

const close = () => {
  emit('close');
};
</script>
