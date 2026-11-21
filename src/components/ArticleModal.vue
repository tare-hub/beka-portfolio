<template>
  <transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div 
      v-if="isOpen && article" 
      class="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      @click.self="close"
    >
      <div 
        class="bg-[#111111] border border-gold/40 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative flex flex-col"
      >
        <!-- Modal Top Bar -->
        <div class="sticky top-0 z-20 bg-[#141414]/95 backdrop-blur-md border-b border-[#222222] p-4 sm:p-6 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono uppercase tracking-wider text-gold px-2.5 py-1 rounded bg-gold/10 border border-gold/30">
              {{ article.category }}
            </span>
            <span class="text-xs text-zinc-400 font-mono">{{ article.readTime }}</span>
          </div>

          <button 
            @click="close"
            class="p-2 rounded-full bg-[#1C1C1C] border border-[#2E2E2E] text-zinc-400 hover:text-white hover:border-gold/50 transition-colors"
            aria-label="Close article modal"
          >
            <X :size="18" />
          </button>
        </div>

        <!-- Cover Image -->
        <div class="relative h-64 sm:h-80 w-full overflow-hidden shrink-0">
          <img 
            :src="article.image" 
            :alt="article.title"
            class="w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-black/30"></div>
          
          <div class="absolute bottom-4 left-6 right-6">
            <span class="text-[11px] font-mono text-zinc-300">{{ article.date }} • Author: Bereket Yared</span>
            <h2 class="text-xl sm:text-2xl font-serif font-bold text-white mt-1 leading-tight">
              {{ article.title }}
            </h2>
          </div>
        </div>

        <!-- Modal Content Body -->
        <div class="p-6 sm:p-8 space-y-6 text-zinc-300 leading-relaxed text-sm sm:text-base">
          
          <!-- Summary callout -->
          <div class="p-4 rounded-xl bg-[#161616] border-l-4 border-gold text-zinc-200 italic font-serif">
            "{{ article.summary }}"
          </div>

          <!-- Structured Content -->
          <div class="prose prose-invert max-w-none space-y-4">
            <div v-for="(paragraph, pIdx) in parsedParagraphs" :key="pIdx">
              <h3 v-if="paragraph.isHeader" class="text-lg font-serif font-bold text-gold-light mt-6 mb-2">
                {{ paragraph.text }}
              </h3>
              <p v-else class="text-zinc-300 leading-relaxed text-sm">
                {{ paragraph.text }}
              </p>
            </div>
          </div>

          <!-- Disclaimer Note inside article -->
          <div class="pt-6 border-t border-[#222222] text-xs text-zinc-500 font-mono flex items-center justify-between">
            <span>Trading Journal Demonstration Record</span>
            <button 
              @click="close"
              class="gold-outline-btn px-4 py-1.5 rounded-lg text-xs"
            >
              Close Reading View
            </button>
          </div>

        </div>

      </div>
    </div>
  </transition>
</template>

<script setup>
import { computed } from 'vue';
import { X } from 'lucide-vue-next';

const props = defineProps({
  isOpen: Boolean,
  article: Object
});

const emit = defineEmits(['close']);

const close = () => {
  emit('close');
};

const parsedParagraphs = computed(() => {
  if (!props.article || !props.article.content) return [];
  return props.article.content
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .map(line => {
      if (line.startsWith('### ')) {
        return { isHeader: true, text: line.replace('### ', '') };
      }
      return { isHeader: false, text: line.replace(/\*\*/g, '') };
    });
});
</script>
