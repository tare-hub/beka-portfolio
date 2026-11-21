<template>
  <section id="contact" class="py-24 lg:py-32 bg-[#080808] relative overflow-hidden">
    <!-- Background gold glow -->
    <div class="absolute bottom-0 right-1/3 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[180px] pointer-events-none"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-16 lg:mb-20 space-y-4">
        <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#151515] border border-gold/30 text-gold-light text-xs font-mono tracking-wider uppercase">
          <Mail :size="13" />
          <span>Direct Access & Collaboration</span>
        </div>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
          Have a Trading Conversation <br class="hidden sm:block" />
          <span class="text-gold-gradient">in Mind?</span>
        </h2>
        <p class="text-zinc-400 text-sm sm:text-base leading-relaxed">
          Connect with Bereket Yared for professional discussions, market insights, institutional collaboration, and trading-related opportunities.
        </p>
      </div>

      <!-- Main Two-Column Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start max-w-6xl mx-auto">
        
        <!-- Left: Direct Contact Information (5 cols) -->
        <div class="lg:col-span-5 space-y-8">
          
          <div class="p-6 lg:p-8 rounded-2xl bg-[#111111] border border-[#222222] shadow-xl space-y-6">
            <h3 class="text-lg font-serif font-bold text-white">Direct Communication Channels</h3>
            <p class="text-xs text-zinc-400 leading-relaxed">
              Prefer immediate direct messaging? Connect through encrypted and professional trading channels:
            </p>

            <div class="space-y-4">
              <!-- Email Item with Copy Button -->
              <div class="flex items-center justify-between p-3.5 rounded-xl bg-[#161616] border border-[#262626]">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                    <Mail :size="16" />
                  </div>
                  <div>
                    <span class="text-[10px] font-mono uppercase text-zinc-400">Institutional Email</span>
                    <p class="text-xs font-mono font-medium text-white">{{ traderData.contact.email }}</p>
                  </div>
                </div>
                <button 
                  @click="copyEmail"
                  class="px-2.5 py-1 rounded-md text-[11px] font-mono text-gold bg-gold/10 hover:bg-gold hover:text-black transition-colors"
                >
                  {{ copiedEmail ? 'Copied!' : 'Copy' }}
                </button>
              </div>

              <!-- Telegram Item -->
              <a 
                :href="`https://t.me/${traderData.contact.telegram.replace('@', '')}`" 
                target="_blank" 
                rel="noopener noreferrer"
                class="flex items-center justify-between p-3.5 rounded-xl bg-[#161616] border border-[#262626] hover:border-gold/40 transition-colors group"
              >
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                    <Send :size="16" />
                  </div>
                  <div>
                    <span class="text-[10px] font-mono uppercase text-zinc-400">Telegram Direct</span>
                    <p class="text-xs font-mono font-medium text-white group-hover:text-gold transition-colors">{{ traderData.contact.telegram }}</p>
                  </div>
                </div>
                <ArrowUpRight :size="15" class="text-zinc-500 group-hover:text-gold transition-colors" />
              </a>

              <!-- WhatsApp Item -->
              <a 
                :href="`https://wa.me/15557893210`" 
                target="_blank" 
                rel="noopener noreferrer"
                class="flex items-center justify-between p-3.5 rounded-xl bg-[#161616] border border-[#262626] hover:border-gold/40 transition-colors group"
              >
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-lg bg-trading-green/10 border border-trading-green/30 flex items-center justify-center text-trading-green">
                    <PhoneCall :size="16" />
                  </div>
                  <div>
                    <span class="text-[10px] font-mono uppercase text-zinc-400">WhatsApp Desk</span>
                    <p class="text-xs font-mono font-medium text-white group-hover:text-gold transition-colors">{{ traderData.contact.whatsapp }}</p>
                  </div>
                </div>
                <ArrowUpRight :size="15" class="text-zinc-500 group-hover:text-gold transition-colors" />
              </a>

              <!-- Social Links Row -->
              <div class="pt-2 flex items-center gap-3">
                <a 
                  :href="traderData.contact.linkedin" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  class="flex-1 py-2.5 rounded-xl bg-[#161616] border border-[#262626] hover:border-gold/40 flex items-center justify-center gap-2 text-xs font-mono text-zinc-300 hover:text-gold transition-colors"
                >
                  <Linkedin :size="14" />
                  <span>LinkedIn</span>
                </a>
                <a 
                  :href="traderData.contact.instagram" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  class="flex-1 py-2.5 rounded-xl bg-[#161616] border border-[#262626] hover:border-gold/40 flex items-center justify-center gap-2 text-xs font-mono text-zinc-300 hover:text-gold transition-colors"
                >
                  <Instagram :size="14" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>

          </div>

          <!-- Trading Desk Availability Card -->
          <div class="p-5 rounded-xl bg-[#111111] border border-[#222222] flex items-center gap-4">
            <div class="w-3 h-3 rounded-full bg-trading-green animate-ping"></div>
            <div>
              <p class="text-xs font-semibold text-white">Desk Availability</p>
              <p class="text-[11px] text-zinc-400 mt-0.5">London / New York Trading Sessions • Response in &lt; 24h</p>
            </div>
          </div>

        </div>

        <!-- Right: Interactive Contact Form (7 cols) -->
        <div class="lg:col-span-7">
          <div class="rounded-2xl bg-[#111111] border border-[#242424] p-6 sm:p-8 shadow-2xl relative">
            
            <h3 class="text-xl font-serif font-bold text-white mb-1">Send a Direct Message</h3>
            <p class="text-xs text-zinc-400 mb-6">Inquire about prop trading collaboration, market analysis, or consultation.</p>

            <!-- Form -->
            <form @submit.prevent="handleSubmit" class="space-y-4" novalidate>
              
              <!-- Full Name -->
              <div>
                <label for="name" class="block text-xs font-mono text-zinc-300 mb-1.5 uppercase tracking-wider">
                  Full Name <span class="text-gold">*</span>
                </label>
                <input 
                  id="name"
                  v-model="form.name"
                  type="text" 
                  placeholder="e.g. Alexander Vance"
                  :class="[
                    'w-full px-4 py-3 rounded-xl bg-[#161616] border text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors font-sans',
                    errors.name ? 'border-trading-red focus:border-trading-red' : 'border-[#2A2A2A] focus:border-gold'
                  ]"
                />
                <p v-if="errors.name" class="text-[11px] text-trading-red mt-1 font-mono">{{ errors.name }}</p>
              </div>

              <!-- Email Address -->
              <div>
                <label for="email" class="block text-xs font-mono text-zinc-300 mb-1.5 uppercase tracking-wider">
                  Email Address <span class="text-gold">*</span>
                </label>
                <input 
                  id="email"
                  v-model="form.email"
                  type="email" 
                  placeholder="e.g. alexander@capitalgroup.com"
                  :class="[
                    'w-full px-4 py-3 rounded-xl bg-[#161616] border text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors font-sans',
                    errors.email ? 'border-trading-red focus:border-trading-red' : 'border-[#2A2A2A] focus:border-gold'
                  ]"
                />
                <p v-if="errors.email" class="text-[11px] text-trading-red mt-1 font-mono">{{ errors.email }}</p>
              </div>

              <!-- Subject Selection -->
              <div>
                <label for="subject" class="block text-xs font-mono text-zinc-300 mb-1.5 uppercase tracking-wider">
                  Subject / Topic <span class="text-gold">*</span>
                </label>
                <select 
                  id="subject"
                  v-model="form.subject"
                  class="w-full px-4 py-3 rounded-xl bg-[#161616] border border-[#2A2A2A] text-sm text-white focus:outline-none focus:border-gold transition-colors font-sans"
                >
                  <option value="Proprietary Capital Collaboration">Proprietary Capital Collaboration</option>
                  <option value="Private Mentorship & Strategy Inquiry">Private Mentorship & Strategy Inquiry</option>
                  <option value="Institutional Market Analysis">Institutional Market Analysis</option>
                  <option value="Media, Podcast or Speaking">Media, Podcast or Speaking</option>
                  <option value="General Trading Discussion">General Trading Discussion</option>
                </select>
              </div>

              <!-- Message -->
              <div>
                <label for="message" class="block text-xs font-mono text-zinc-300 mb-1.5 uppercase tracking-wider">
                  Message <span class="text-gold">*</span>
                </label>
                <textarea 
                  id="message"
                  v-model="form.message"
                  rows="4" 
                  placeholder="Outline your background, market objectives, or inquiry specifics..."
                  :class="[
                    'w-full px-4 py-3 rounded-xl bg-[#161616] border text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors font-sans resize-y',
                    errors.message ? 'border-trading-red focus:border-trading-red' : 'border-[#2A2A2A] focus:border-gold'
                  ]"
                ></textarea>
                <div class="flex items-center justify-between mt-1">
                  <p v-if="errors.message" class="text-[11px] text-trading-red font-mono">{{ errors.message }}</p>
                  <span class="text-[10px] text-zinc-500 font-mono ml-auto">{{ form.message.length }} / 500</span>
                </div>
              </div>

              <!-- Submit Button -->
              <button 
                type="submit" 
                :disabled="isLoading"
                class="w-full py-3.5 rounded-xl gold-btn text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <span v-if="!isLoading">Send Message</span>
                <span v-else class="flex items-center gap-2">
                  <span class="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                  Validating & Packaging...
                </span>
                <Send v-if="!isLoading" :size="15" />
              </button>

            </form>

            <!-- Success Alert Banner -->
            <transition
              enter-active-class="transition duration-300 ease-out"
              enter-from-class="opacity-0 -translate-y-2"
              enter-to-class="opacity-100 translate-y-0"
              leave-active-class="transition duration-200 ease-in"
              leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 -translate-y-2"
            >
              <div 
                v-if="isSuccess" 
                class="mt-5 p-4 rounded-xl bg-trading-green/10 border border-trading-green/40 text-trading-green text-xs space-y-1"
              >
                <div class="flex items-center gap-2 font-bold font-mono">
                  <CheckCircle :size="16" />
                  <span>Message Client-Validated Successfully!</span>
                </div>
                <p class="text-zinc-300 text-[11px]">
                  Thank you, {{ form.name }}. In demonstration mode, messages are validated on the client side. To speak directly with Bereket immediately, you can also ping on Telegram (<strong class="text-gold">@BereketYaredForex</strong>) or via email (<strong class="text-gold">contact@bereketyared.com</strong>).
                </p>
              </div>
            </transition>

          </div>
        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { traderData } from '@/data/trader.js';
import { 
  Mail, 
  Send, 
  PhoneCall, 
  Linkedin, 
  Instagram, 
  ArrowUpRight, 
  CheckCircle 
} from 'lucide-vue-next';

const form = reactive({
  name: '',
  email: '',
  subject: 'Proprietary Capital Collaboration',
  message: ''
});

const errors = reactive({
  name: '',
  email: '',
  message: ''
});

const isLoading = ref(false);
const isSuccess = ref(false);
const copiedEmail = ref(false);

const copyEmail = () => {
  navigator.clipboard.writeText(traderData.contact.email);
  copiedEmail.value = true;
  setTimeout(() => {
    copiedEmail.value = false;
  }, 2500);
};

const validate = () => {
  let valid = true;
  errors.name = '';
  errors.email = '';
  errors.message = '';

  if (!form.name.trim()) {
    errors.name = 'Full name is required';
    valid = false;
  } else if (form.name.trim().length < 2) {
    errors.name = 'Please enter a valid full name';
    valid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!form.email.trim()) {
    errors.email = 'Email address is required';
    valid = false;
  } else if (!emailRegex.test(form.email.trim())) {
    errors.email = 'Please provide a valid email format';
    valid = false;
  }

  if (!form.message.trim()) {
    errors.message = 'Please provide a brief message';
    valid = false;
  } else if (form.message.trim().length < 15) {
    errors.message = 'Message should be at least 15 characters long';
    valid = false;
  }

  return valid;
};

const handleSubmit = () => {
  if (!validate()) return;

  isLoading.value = true;
  isSuccess.value = false;

  // Simulate network packaging
  setTimeout(() => {
    isLoading.value = false;
    isSuccess.value = true;
    
    // Clear inputs
    form.message = '';
  }, 1000);
};
</script>
