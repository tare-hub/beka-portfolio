<template>
  <section class="py-24 lg:py-32 bg-[#0C0C0C] relative overflow-hidden border-t border-[#1C1C1C]">
    <!-- Background gold glow -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gold/5 rounded-full blur-[180px] pointer-events-none"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#151515] border border-gold/30 text-gold-light text-xs font-mono tracking-wider uppercase">
          <MessageSquareQuote :size="13" />
          <span>Professional Endorsements</span>
        </div>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
          Trust Built Through <span class="text-gold-gradient">Experience.</span>
        </h2>
        <p class="text-zinc-400 text-sm sm:text-base leading-relaxed">
          Reflections from proprietary trading peers, quantitative collaborators, and mentees who have observed Bereket's discipline and execution firsthand.
        </p>
      </div>

      <!-- Testimonial Slider Card Container -->
      <div class="max-w-4xl mx-auto relative">
        
        <div class="rounded-3xl bg-[#111111] border border-gold/30 p-8 sm:p-12 shadow-2xl relative overflow-hidden min-h-[320px] flex flex-col justify-between">
          
          <!-- Large Decorative Quote Watermark -->
          <div class="absolute -top-4 right-6 font-serif text-8xl text-gold/10 select-none pointer-events-none">
            “
          </div>

          <!-- Active Testimonial Content with Transition -->
          <transition 
            mode="out-in"
            enter-active-class="transition duration-300 ease-out"
            enter-from-class="opacity-0 translate-x-4"
            enter-to-class="opacity-100 translate-x-0"
            leave-active-class="transition duration-200 ease-in"
            leave-from-class="opacity-100 translate-x-0"
            leave-to-class="opacity-0 -translate-x-4"
          >
            <div :key="currentTestimonial.id" class="space-y-6 relative z-10">
              
              <!-- Tag & Star Rating -->
              <div class="flex items-center justify-between">
                <span class="text-xs font-mono text-gold bg-gold/10 px-3 py-1 rounded-full border border-gold/25">
                  {{ currentTestimonial.tag }}
                </span>
                <div class="flex items-center gap-1 text-gold">
                  <Star v-for="s in currentTestimonial.rating" :key="s" :size="15" fill="#D4AF37" />
                </div>
              </div>

              <!-- Quote -->
              <blockquote class="text-lg sm:text-xl lg:text-2xl font-serif italic text-white leading-relaxed">
                "{{ currentTestimonial.quote }}"
              </blockquote>

              <!-- Author Info -->
              <div class="flex items-center gap-4 pt-4 border-t border-[#222222]">
                <img 
                  :src="currentTestimonial.avatar" 
                  :alt="currentTestimonial.name"
                  class="w-13 h-13 rounded-full object-cover border-2 border-gold/50 shadow-md"
                />
                <div>
                  <h4 class="text-base font-semibold text-white">{{ currentTestimonial.name }}</h4>
                  <p class="text-xs text-gold-light font-mono">{{ currentTestimonial.role }}</p>
                  <p class="text-[11px] text-zinc-500 font-sans">{{ currentTestimonial.company }}</p>
                </div>
              </div>

            </div>
          </transition>

          <!-- Slider Controls & Indicator Dots -->
          <div class="flex items-center justify-between pt-8 border-t border-[#1C1C1C] mt-6">
            
            <!-- Indicators -->
            <div class="flex items-center gap-2">
              <button 
                v-for="(_, idx) in testimonialsData" 
                :key="idx"
                @click="currentIndex = idx"
                :class="[
                  'h-2 rounded-full transition-all duration-300',
                  currentIndex === idx ? 'w-8 bg-gold shadow-gold-sm' : 'w-2 bg-[#2E2E2E] hover:bg-zinc-600'
                ]"
                :aria-label="`Slide ${idx + 1}`"
              ></button>
            </div>

            <!-- Arrow Buttons -->
            <div class="flex items-center gap-2">
              <button 
                @click="prev"
                class="p-2.5 rounded-full bg-[#181818] border border-[#2E2E2E] text-zinc-400 hover:text-white hover:border-gold/50 hover:bg-gold/10 transition-colors"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft :size="18" />
              </button>
              <button 
                @click="next"
                class="p-2.5 rounded-full bg-[#181818] border border-[#2E2E2E] text-zinc-400 hover:text-white hover:border-gold/50 hover:bg-gold/10 transition-colors"
                aria-label="Next Testimonial"
              >
                <ChevronRight :size="18" />
              </button>
            </div>

          </div>

        </div>

        <!-- Demonstration Notice under testimonials -->
        <p class="text-center text-[11px] text-zinc-400 font-mono mt-4">
          Demonstrative peer & collaborator endorsements. Real-world feedback will update upon verified partner sync.
        </p>

      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';
import { testimonialsData } from '@/data/testimonials.js';
import { MessageSquareQuote, Star, ChevronLeft, ChevronRight } from 'lucide-vue-next';

const currentIndex = ref(0);

const currentTestimonial = computed(() => {
  return testimonialsData[currentIndex.value];
});

const prev = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--;
  } else {
    currentIndex.value = testimonialsData.length - 1;
  }
};

const next = () => {
  if (currentIndex.value < testimonialsData.length - 1) {
    currentIndex.value++;
  } else {
    currentIndex.value = 0;
  }
};
</script>
