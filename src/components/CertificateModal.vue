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
      v-if="isOpen && cert" 
      class="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
      @click.self="close"
    >
      <div 
        class="bg-[#111111] border border-gold/50 rounded-2xl max-w-4xl w-full overflow-hidden shadow-[0_0_50px_rgba(212,175,55,0.3)] relative flex flex-col md:flex-row"
      >
        <!-- Close Button -->
        <button 
          @click="close"
          class="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-black/70 border border-white/20 text-zinc-300 hover:text-white hover:border-gold transition-colors"
          aria-label="Close Certificate Preview"
        >
          <X :size="20" />
        </button>

        <!-- Left: High-Res Certificate Image -->
        <div class="md:w-3/5 bg-[#080808] p-4 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#222222] relative group">
          <img 
            :src="cert.image" 
            :alt="cert.title"
            class="max-h-[70vh] w-auto object-contain rounded-lg shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <div class="absolute bottom-6 left-6 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-gold/40 text-[11px] font-mono text-gold flex items-center gap-2">
            <ShieldCheck :size="14" class="text-trading-green" />
            <span>Official Verifiable Certificate</span>
          </div>
        </div>

        <!-- Right: Certificate Credential Breakdown -->
        <div class="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold-light text-xs font-mono uppercase tracking-wider mb-3">
              <Award :size="13" />
              <span>{{ cert.phase }}</span>
            </div>

            <h3 class="text-xl sm:text-2xl font-serif font-bold text-white leading-snug">
              {{ cert.title }}
            </h3>

            <p class="text-xs text-zinc-400 mt-2 leading-relaxed">
              {{ cert.description }}
            </p>

            <!-- Metadata List -->
            <div class="mt-6 space-y-3 pt-4 border-t border-[#222222] font-mono text-xs">
              <div class="flex items-center justify-between">
                <span class="text-zinc-500">Trader Name:</span>
                <span class="text-white font-bold">Bereket Yared</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-zinc-500">Issuing Entity:</span>
                <span class="text-gold-light">{{ cert.firm }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-zinc-500">Account / Challenge:</span>
                <span class="text-white">{{ cert.accountSize }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-zinc-500">Award / Yield:</span>
                <span class="text-trading-green font-bold text-sm">{{ cert.amount }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-zinc-500">Date Issued:</span>
                <span class="text-zinc-300">{{ cert.dateFormatted }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-zinc-500">Founders Signature:</span>
                <span class="text-zinc-400">{{ cert.founders }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-zinc-500">Verification Status:</span>
                <span class="text-trading-green flex items-center gap-1">
                  <CheckCircle :size="13" /> {{ cert.status }}
                </span>
              </div>
            </div>
          </div>

          <!-- Bottom Actions -->
          <div class="pt-4 border-t border-[#222222] flex items-center gap-3">
            <a 
              :href="cert.image" 
              target="_blank" 
              download
              class="flex-1 py-2.5 px-3 rounded-xl bg-[#1C1C1C] border border-[#2E2E2E] hover:border-gold/50 text-xs font-mono text-zinc-300 hover:text-white flex items-center justify-center gap-2 transition-colors"
            >
              <ExternalLink :size="14" />
              <span>Full Screen</span>
            </a>
            <button 
              @click="close"
              class="py-2.5 px-5 rounded-xl gold-btn text-xs font-mono uppercase font-semibold"
            >
              Close
            </button>
          </div>

        </div>

      </div>
    </div>
  </transition>
</template>

<script setup>
import { X, Award, ShieldCheck, CheckCircle, ExternalLink } from 'lucide-vue-next';

defineProps({
  isOpen: Boolean,
  cert: Object
});

const emit = defineEmits(['close']);

const close = () => {
  emit('close');
};
</script>
