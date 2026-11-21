<template>
  <div class="inline-flex flex-wrap items-center gap-3 p-2 px-3 rounded-2xl bg-[#0D0D0D]/90 border border-[#222222] backdrop-blur-md font-mono text-xs shadow-lg">
    
    <!-- Live UTC Time -->
    <div class="flex items-center gap-2 pr-3 border-r border-[#242424]">
      <span class="w-2 h-2 rounded-full bg-gold animate-ping"></span>
      <span class="text-zinc-500 text-[10px] uppercase tracking-wider">GMT</span>
      <span class="text-white font-bold tracking-wider">{{ currentTimeGmt }}</span>
    </div>

    <!-- Sessions -->
    <div class="flex items-center gap-2.5">
      <!-- London -->
      <div class="flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-[#141414] border border-[#262626]">
        <span class="w-1.5 h-1.5 rounded-full" :class="isLondonOpen ? 'bg-trading-green animate-pulse' : 'bg-zinc-600'"></span>
        <span class="text-[11px] text-zinc-300">London</span>
        <span class="text-[9px] uppercase px-1 rounded" :class="isLondonOpen ? 'text-trading-green bg-trading-green-bg' : 'text-zinc-500 bg-white/5'">
          {{ isLondonOpen ? 'OPEN' : 'CLOSED' }}
        </span>
      </div>

      <!-- New York -->
      <div class="flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-[#141414] border border-[#262626]">
        <span class="w-1.5 h-1.5 rounded-full" :class="isNewYorkOpen ? 'bg-trading-green animate-pulse' : 'bg-zinc-600'"></span>
        <span class="text-[11px] text-zinc-300">New York</span>
        <span class="text-[9px] uppercase px-1 rounded" :class="isNewYorkOpen ? 'text-trading-green bg-trading-green-bg' : 'text-zinc-500 bg-white/5'">
          {{ isNewYorkOpen ? 'OPEN' : 'CLOSED' }}
        </span>
      </div>

      <!-- Tokyo / Asia -->
      <div class="hidden sm:flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-[#141414] border border-[#262626]">
        <span class="w-1.5 h-1.5 rounded-full" :class="isTokyoOpen ? 'bg-trading-green animate-pulse' : 'bg-zinc-600'"></span>
        <span class="text-[11px] text-zinc-300">Tokyo</span>
        <span class="text-[9px] uppercase px-1 rounded" :class="isTokyoOpen ? 'text-trading-green bg-trading-green-bg' : 'text-zinc-500 bg-white/5'">
          {{ isTokyoOpen ? 'OPEN' : 'CLOSED' }}
        </span>
      </div>

      <!-- Overlap Badge -->
      <div v-if="isLondonOpen && isNewYorkOpen" class="hidden md:flex items-center gap-1 text-[10px] font-bold text-gold px-2 py-0.5 rounded bg-gold/10 border border-gold/30">
        <span>⚡ LONDON / NY OVERLAP</span>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const currentTimeGmt = ref('--:--:--');
const isLondonOpen = ref(true);
const isNewYorkOpen = ref(true);
const isTokyoOpen = ref(false);

let clockTimer = null;

const updateClocks = () => {
  const now = new Date();
  const utcHours = now.getUTCHours();
  const utcMinutes = now.getUTCMinutes();
  const utcSeconds = now.getUTCSeconds();

  currentTimeGmt.value = `${String(utcHours).padStart(2, '0')}:${String(utcMinutes).padStart(2, '0')}:${String(utcSeconds).padStart(2, '0')}`;

  // London session: 08:00 - 16:30 GMT
  isLondonOpen.value = utcHours >= 8 && utcHours < 17;
  
  // New York session: 13:00 - 21:00 GMT
  isNewYorkOpen.value = utcHours >= 13 && utcHours < 21;

  // Tokyo session: 00:00 - 09:00 GMT
  isTokyoOpen.value = utcHours >= 0 && utcHours < 9;
};

onMounted(() => {
  updateClocks();
  clockTimer = setInterval(updateClocks, 1000);
});

onUnmounted(() => {
  if (clockTimer) clearInterval(clockTimer);
});
</script>
