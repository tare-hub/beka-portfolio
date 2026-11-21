<template>
  <div class="bg-[#080808] text-white selection:bg-gold selection:text-black min-h-screen relative font-sans overflow-x-hidden">
    <!-- Sticky Navigation -->
    <Navbar />

    <main>
      <!-- Hero Section -->
      <HeroSection />

      <!-- Live Trading Ticker -->
      <LiveTicker />

      <!-- About The Trader -->
      <AboutSection />

      <!-- Trading Expertise -->
      <ExpertiseSection />

      <!-- Performance & Market Insights -->
      <PerformanceSection />

      <!-- Trading Philosophy & Strategy -->
      <StrategySection />

      <!-- Market Insights / Journal -->
      <InsightsSection />

      <!-- Achievements & Credentials -->
      <AchievementsSection />

      <!-- Testimonials -->
      <TestimonialsSection />

      <!-- Contact -->
      <ContactSection />
    </main>

    <!-- Footer -->
    <FooterSection />
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import Navbar from '@/components/Navbar.vue';
import LiveTicker from '@/components/LiveTicker.vue';
import HeroSection from '@/components/HeroSection.vue';
import AboutSection from '@/components/AboutSection.vue';
import ExpertiseSection from '@/components/ExpertiseSection.vue';
import PerformanceSection from '@/components/PerformanceSection.vue';
import StrategySection from '@/components/StrategySection.vue';
import InsightsSection from '@/components/InsightsSection.vue';
import AchievementsSection from '@/components/AchievementsSection.vue';
import TestimonialsSection from '@/components/TestimonialsSection.vue';
import ContactSection from '@/components/ContactSection.vue';
import FooterSection from '@/components/FooterSection.vue';
import { useAnimations } from '@/composables/useAnimations.js';

const { fadeUp } = useAnimations();

onMounted(() => {
  // Graceful staggered entrance for sections
  fadeUp('.section-animate', { y: 30, duration: 0.8 });
});
</script>
