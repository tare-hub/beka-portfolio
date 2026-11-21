<template>
  <header 
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      isScrolled 
        ? 'bg-[#080808]/90 backdrop-blur-md border-b border-[#222222]/80 shadow-lg shadow-black/50 py-3.5' 
        : 'bg-transparent py-5'
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
      
      <!-- Logo: BY Monogram & Brand Text -->
      <a href="#home" class="flex items-center gap-3 group focus:outline-none" @click.prevent="scrollTo('#home')">
        <div class="relative w-10 h-10 rounded-lg bg-gradient-to-br from-[#1C180B] to-[#0D0D0D] border border-gold/40 flex items-center justify-center shadow-gold-sm transition-all duration-300 group-hover:border-gold group-hover:shadow-gold-md">
          <span class="font-serif text-lg font-bold text-gold-gradient tracking-wider">BY</span>
          <div class="absolute inset-0 rounded-lg bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
        <div class="flex flex-col">
          <span class="text-sm font-semibold tracking-[0.2em] text-white uppercase group-hover:text-gold-light transition-colors">
            BEREKET YARED
          </span>
          <span class="text-[10px] tracking-[0.15em] text-zinc-400 font-mono">
            FOREX TRADER
          </span>
        </div>
      </a>

      <!-- Desktop Navigation Menu -->
      <nav class="hidden lg:flex items-center gap-1 bg-[#121212]/70 border border-[#242424] px-4 py-1.5 rounded-full backdrop-blur-md">
        <a 
          v-for="item in navLinks" 
          :key="item.name"
          :href="item.href"
          @click.prevent="scrollTo(item.href)"
          :class="[
            'px-3.5 py-1.5 text-xs font-medium tracking-wide transition-all duration-200 rounded-full relative',
            activeSection === item.id 
              ? 'text-gold-light font-semibold' 
              : 'text-zinc-300 hover:text-white hover:bg-white/5'
          ]"
        >
          {{ item.name }}
          <span 
            v-if="activeSection === item.id" 
            class="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-gold rounded-full shadow-[0_0_8px_#D4AF37]"
          ></span>
        </a>
      </nav>

      <!-- Right Action: Connect Button & Mobile Toggle -->
      <div class="flex items-center gap-4">
        <a 
          href="#contact" 
          @click.prevent="scrollTo('#contact')"
          class="hidden sm:inline-flex items-center gap-2 text-xs uppercase tracking-wider px-5 py-2.5 rounded-full gold-btn font-semibold"
        >
          <span>Let's Connect</span>
          <ArrowUpRight :size="14" />
        </a>

        <!-- Mobile Menu Button -->
        <button 
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          aria-label="Toggle Navigation Menu"
          class="lg:hidden p-2 rounded-lg bg-[#151515] border border-[#2A2A2A] text-zinc-300 hover:text-gold hover:border-gold/40 transition-colors"
        >
          <Menu v-if="!isMobileMenuOpen" :size="22" />
          <X v-else :size="22" />
        </button>
      </div>

    </div>

    <!-- Mobile Drawer Navigation -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div 
        v-if="isMobileMenuOpen" 
        class="lg:hidden bg-[#0A0A0A]/98 border-b border-[#222222] backdrop-blur-xl px-6 py-6 space-y-4 shadow-2xl"
      >
        <div class="flex flex-col space-y-2">
          <a 
            v-for="item in navLinks" 
            :key="item.name"
            :href="item.href"
            @click.prevent="handleMobileNavClick(item.href)"
            :class="[
              'px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-between',
              activeSection === item.id 
                ? 'bg-gold/10 text-gold-light border-l-2 border-gold font-semibold' 
                : 'text-zinc-300 hover:text-white hover:bg-white/5'
            ]"
          >
            <span>{{ item.name }}</span>
            <ChevronRight :size="16" class="text-zinc-500" />
          </a>
        </div>

        <div class="pt-4 border-t border-[#222222] flex flex-col gap-3">
          <a 
            href="#contact" 
            @click.prevent="handleMobileNavClick('#contact')"
            class="w-full text-center py-3 rounded-xl gold-btn text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <span>Let's Connect</span>
            <ArrowUpRight :size="16" />
          </a>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { Menu, X, ArrowUpRight, ChevronRight } from 'lucide-vue-next';

const isScrolled = ref(false);
const isMobileMenuOpen = ref(false);
const activeSection = ref('home');

const navLinks = [
  { name: 'Home', href: '#home', id: 'home' },
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Expertise', href: '#expertise', id: 'expertise' },
  { name: 'Performance', href: '#performance', id: 'performance' },
  { name: 'Strategies', href: '#strategies', id: 'strategies' },
  { name: 'Insights', href: '#insights', id: 'insights' },
  { name: 'Contact', href: '#contact', id: 'contact' }
];

const handleScroll = () => {
  isScrolled.value = window.scrollY > 40;

  // Detect active section
  const sections = ['home', 'about', 'expertise', 'performance', 'strategies', 'insights', 'contact'];
  const scrollPosition = window.scrollY + 200;

  for (let i = sections.length - 1; i >= 0; i--) {
    const el = document.getElementById(sections[i]);
    if (el && el.offsetTop <= scrollPosition) {
      activeSection.value = sections[i];
      break;
    }
  }
};

const scrollTo = (targetHash) => {
  const targetId = targetHash.replace('#', '');
  const el = document.getElementById(targetId);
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

const handleMobileNavClick = (targetHash) => {
  isMobileMenuOpen.value = false;
  scrollTo(targetHash);
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>
