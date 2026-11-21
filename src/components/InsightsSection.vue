<template>
  <section id="insights" class="py-24 lg:py-32 bg-[#0C0C0C] relative overflow-hidden border-t border-[#1C1C1C]">
    <!-- Background gold glow -->
    <div class="absolute bottom-10 left-1/4 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[160px] pointer-events-none"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      
      <!-- Section Header -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
        <div class="space-y-4 max-w-2xl">
          <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#151515] border border-gold/30 text-gold-light text-xs font-mono tracking-wider uppercase">
            <BookOpen :size="13" />
            <span>Trading Journal & Education</span>
          </div>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
            Insights From <span class="text-gold-gradient">The Markets.</span>
          </h2>
          <p class="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Analytical breakdowns, session debriefs, and strategic frameworks authored from active market execution.
          </p>
        </div>

        <div class="text-xs text-zinc-500 font-mono self-start lg:self-end">
          Sample Educational Records
        </div>
      </div>

      <!-- Category Filter Pills -->
      <div class="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
        <button 
          v-for="cat in categories" 
          :key="cat"
          @click="selectedCategory = cat"
          :class="[
            'px-4 py-2 rounded-full text-xs font-mono transition-all duration-200 shrink-0 border',
            selectedCategory === cat 
              ? 'bg-gold text-black border-gold-light font-semibold shadow-gold-sm' 
              : 'bg-[#141414] text-zinc-400 border-[#242424] hover:text-white hover:border-gold/30'
          ]"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Articles Grid (3x2) -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <article 
          v-for="article in filteredArticles" 
          :key="article.id"
          class="rounded-2xl bg-[#121212] border border-[#222222] hover:border-gold/60 transition-all duration-300 overflow-hidden flex flex-col justify-between group shadow-lg hover:-translate-y-1.5"
        >
          <div>
            <!-- Article Image with Badge -->
            <div class="relative h-48 w-full overflow-hidden">
              <img 
                :src="article.image" 
                :alt="article.title"
                class="w-full h-full object-cover filter brightness-90 contrast-105 group-hover:scale-105 transition-transform duration-500 ease-out"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-black/30"></div>

              <div class="absolute top-3 left-3">
                <span class="text-[10px] font-mono tracking-wider uppercase px-2.5 py-1 rounded bg-[#0A0A0A]/85 backdrop-blur-md border border-gold/40 text-gold-light font-semibold">
                  {{ article.badge }}
                </span>
              </div>

              <div class="absolute bottom-3 right-3 text-[11px] font-mono text-zinc-300 bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm">
                {{ article.readTime }}
              </div>
            </div>

            <!-- Content Area -->
            <div class="p-6 space-y-3">
              <div class="flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span>{{ article.category }}</span>
                <span>{{ article.date }}</span>
              </div>

              <h3 class="text-base sm:text-lg font-serif font-bold text-white group-hover:text-gold-light transition-colors leading-snug">
                {{ article.title }}
              </h3>

              <p class="text-xs text-zinc-400 leading-relaxed line-clamp-3">
                {{ article.summary }}
              </p>
            </div>
          </div>

          <!-- Bottom Action: Read More Modal Trigger -->
          <div class="p-6 pt-0">
            <button 
              @click="openArticle(article)"
              class="w-full py-2.5 px-4 rounded-xl bg-[#181818] border border-[#2A2A2A] group-hover:border-gold/40 text-zinc-300 group-hover:text-gold text-xs font-mono font-medium flex items-center justify-between transition-all"
            >
              <span>Read Full Breakdown</span>
              <ArrowUpRight :size="15" class="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </article>
      </div>

    </div>

    <!-- Article Reading Modal -->
    <ArticleModal 
      :is-open="isModalOpen" 
      :article="selectedArticle" 
      @close="isModalOpen = false" 
    />
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';
import { articlesData } from '@/data/articles.js';
import ArticleModal from './ArticleModal.vue';
import { BookOpen, ArrowUpRight } from 'lucide-vue-next';

const selectedCategory = ref('All');
const selectedArticle = ref(null);
const isModalOpen = ref(false);

const categories = [
  'All',
  'Market Outlook',
  'Liquidity Dynamics',
  'Technical Analysis',
  'Risk Management',
  'Psychology',
  'Pair Breakdown'
];

const filteredArticles = computed(() => {
  if (selectedCategory.value === 'All') return articlesData;
  return articlesData.filter(a => a.category.toLowerCase() === selectedCategory.value.toLowerCase());
});

const openArticle = (article) => {
  selectedArticle.value = article;
  isModalOpen.value = true;
};
</script>
