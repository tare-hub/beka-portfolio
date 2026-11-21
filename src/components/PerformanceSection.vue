<template>
  <section id="performance" class="py-24 lg:py-32 bg-[#0C0C0C] relative overflow-hidden border-t border-[#1C1C1C]">
    <!-- Background glow -->
    <div class="absolute top-1/3 right-10 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[180px] pointer-events-none"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      
      <!-- Section Header -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
        <div class="space-y-4 max-w-2xl">
          <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#151515] border border-gold/30 text-gold-light text-xs font-mono tracking-wider uppercase">
            <LineChart :size="13" />
            <span>Quantitative Analytics</span>
          </div>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
            Performance & <span class="text-gold-gradient">Market Insights.</span>
          </h2>
          <p class="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Institutional risk-adjusted metrics, trade outcome distributions, and multi-year backtested model parameters.
          </p>
        </div>

        <!-- Demonstration Notice Badge -->
        <div class="flex flex-col items-start lg:items-end">
          <div class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#161616] border border-amber-500/30 text-amber-300 text-xs font-mono">
            <AlertCircle :size="15" class="text-amber-400 shrink-0" />
            <span>Illustrative Demonstration Model</span>
          </div>
          <span class="text-[11px] text-zinc-500 mt-1">Pending live audit sync • Demo record</span>
        </div>
      </div>

      <!-- Stats Grid (6 cards) -->
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
        <div 
          v-for="stat in performanceStats" 
          :key="stat.id"
          class="p-4 rounded-xl bg-[#121212] border border-[#222222] hover:border-gold/40 transition-all duration-300 space-y-1"
        >
          <div class="flex items-center justify-between">
            <span class="text-[11px] text-zinc-400 font-sans truncate">{{ stat.label }}</span>
            <span 
              :class="stat.change.includes('+') ? 'text-trading-green' : 'text-gold-light'"
              class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5"
            >
              {{ stat.change }}
            </span>
          </div>
          <p class="text-xl sm:text-2xl font-mono font-bold text-white tracking-tight">
            {{ stat.value }}
          </p>
          <p class="text-[10px] text-zinc-500 font-mono truncate">
            {{ stat.timeframe }}
          </p>
        </div>
      </div>

      <!-- Main Dashboard Container -->
      <div class="rounded-2xl bg-[#111111] border border-[#242424] p-6 lg:p-8 shadow-2xl space-y-8">
        
        <!-- Dashboard Top Controls -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#222222]">
          <div class="flex items-center gap-3">
            <div class="w-3 h-3 rounded-full bg-trading-green animate-pulse"></div>
            <h3 class="text-base sm:text-lg font-serif font-bold text-white">
              Institutional Trade Simulation Ledger
            </h3>
            <span class="hidden md:inline-block text-[11px] font-mono px-2 py-0.5 rounded bg-[#1A1A1A] text-zinc-400 border border-[#2C2C2C]">
              Model ID: BY-ALPHA-5Y
            </span>
          </div>

          <!-- Chart View Selector Tabs -->
          <div class="flex items-center p-1 rounded-xl bg-[#181818] border border-[#2A2A2A] self-start sm:self-auto">
            <button 
              @click="activeChart = 'monthly'"
              :class="activeChart === 'monthly' ? 'bg-gold text-black font-semibold shadow-gold-sm' : 'text-zinc-400 hover:text-white'"
              class="px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200"
            >
              Monthly P&L
            </button>
            <button 
              @click="activeChart = 'equity'"
              :class="activeChart === 'equity' ? 'bg-gold text-black font-semibold shadow-gold-sm' : 'text-zinc-400 hover:text-white'"
              class="px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200"
            >
              Equity Growth
            </button>
            <button 
              @click="activeChart = 'distribution'"
              :class="activeChart === 'distribution' ? 'bg-gold text-black font-semibold shadow-gold-sm' : 'text-zinc-400 hover:text-white'"
              class="px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200"
            >
              Asset Allocation
            </button>
          </div>
        </div>

        <!-- Chart Canvas Container -->
        <div class="min-h-[340px] relative">
          
          <!-- Monthly Chart -->
          <div v-show="activeChart === 'monthly'" class="space-y-4">
            <div class="flex items-center justify-between text-xs text-zinc-400 font-mono">
              <span class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-sm bg-trading-green inline-block"></span> Profitable Month
                <span class="w-2.5 h-2.5 rounded-sm bg-trading-red inline-block ml-3"></span> Protected Drawdown
              </span>
              <span>12-Month Sample Return: <strong class="text-trading-green">+39.9% Net</strong></span>
            </div>
            <div class="h-[300px] w-full relative">
              <canvas ref="monthlyChartCanvas"></canvas>
            </div>
          </div>

          <!-- Equity Growth Chart -->
          <div v-show="activeChart === 'equity'" class="space-y-4">
            <div class="flex items-center justify-between text-xs text-zinc-400 font-mono">
              <span class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-sm bg-gold inline-block"></span> Model Equity Trajectory (\$100k Base)
              </span>
              <span>Cumulative Yield: <strong class="text-gold">+118.5%</strong></span>
            </div>
            <div class="h-[300px] w-full relative">
              <canvas ref="equityChartCanvas"></canvas>
            </div>
          </div>

          <!-- Currency Allocation Breakdown -->
          <div v-show="activeChart === 'distribution'" class="grid grid-cols-1 md:grid-cols-12 gap-8 items-center py-4">
            <div class="md:col-span-6 h-[280px] flex items-center justify-center relative">
              <canvas ref="distributionChartCanvas"></canvas>
            </div>
            <div class="md:col-span-6 space-y-4">
              <h4 class="text-sm font-semibold text-white uppercase font-mono tracking-wider">
                Volume & Exposure by Asset Class
              </h4>
              <p class="text-xs text-zinc-400 leading-relaxed">
                Positions are heavily concentrated in benchmark FX majors where liquidity depth prevents slippage and market manipulation.
              </p>
              <div class="space-y-2.5">
                <div 
                  v-for="asset in assetDistribution" 
                  :key="asset.pair"
                  class="flex items-center justify-between text-xs p-2.5 rounded-lg bg-[#161616] border border-[#222222]"
                >
                  <div class="flex items-center gap-2.5">
                    <span class="w-2.5 h-2.5 rounded-full" :style="{ backgroundColor: asset.color }"></span>
                    <span class="font-mono font-bold text-white">{{ asset.pair }}</span>
                    <span class="text-[10px] text-zinc-500 font-mono">({{ asset.type }})</span>
                  </div>
                  <span class="font-mono text-zinc-300 font-semibold">{{ asset.percentage }}%</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        <!-- Additional Operational Metrics Row -->
        <div class="pt-6 border-t border-[#222222] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div 
            v-for="(metric, mIdx) in tradeMetrics" 
            :key="mIdx"
            class="p-3 rounded-lg bg-[#141414] border border-[#1E1E1E]"
          >
            <p class="text-[10px] text-zinc-400 font-mono truncate">{{ metric.metric }}</p>
            <p class="text-xs font-semibold text-zinc-200 mt-1 font-mono">{{ metric.value }}</p>
          </div>
        </div>

      </div>

      <!-- Formal Performance Disclaimer (Specified in Prompt Requirements) -->
      <div class="mt-8 p-5 rounded-xl bg-[#0F0F0F] border border-[#262626] flex items-start gap-3.5 text-zinc-400 text-xs leading-relaxed">
        <ShieldAlert :size="20" class="text-gold shrink-0 mt-0.5" />
        <div class="space-y-1">
          <p class="font-semibold text-zinc-200 font-mono uppercase tracking-wider text-[11px]">
            Performance Disclaimer & Regulatory Notice
          </p>
          <p>
            <strong>Past performance is not indicative of future results.</strong> The statistical representations, charts, and metrics shown on this page are provided as an illustrative demonstration of trading methodology and risk frameworks. All figures are based on model trade logs and backtested parameters until verified live third-party investor records are integrated. Nothing on this website constitutes financial advice, investment advisory, or a solicitation of capital.
          </p>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { Chart as ChartJS } from 'chart.js';
import { 
  performanceStats, 
  monthlyPerformanceData, 
  equityGrowthData, 
  assetDistribution, 
  tradeMetrics 
} from '@/data/performance.js';
import { LineChart, AlertCircle, ShieldAlert } from 'lucide-vue-next';

const activeChart = ref('monthly');
const monthlyChartCanvas = ref(null);
const equityChartCanvas = ref(null);
const distributionChartCanvas = ref(null);

let monthlyChartInstance = null;
let equityChartInstance = null;
let distributionChartInstance = null;

const initMonthlyChart = () => {
  if (!monthlyChartCanvas.value) return;
  if (monthlyChartInstance) monthlyChartInstance.destroy();

  const ctx = monthlyChartCanvas.value.getContext('2d');
  monthlyChartInstance = new ChartJS(ctx, {
    type: 'bar',
    data: {
      labels: monthlyPerformanceData.labels,
      datasets: [{
        label: 'Monthly Net Return (%)',
        data: monthlyPerformanceData.datasets[0].data,
        backgroundColor: monthlyPerformanceData.datasets[0].backgroundColor,
        borderRadius: 5,
        borderWidth: 0,
        barPercentage: 0.65,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#151515',
          titleColor: '#D4AF37',
          bodyColor: '#FFFFFF',
          borderColor: 'rgba(212, 175, 55, 0.3)',
          borderWidth: 1,
          padding: 10,
          callbacks: {
            label: (context) => `Return: ${context.raw > 0 ? '+' : ''}${context.raw}%`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#888888', font: { family: "'Manrope', monospace", size: 11 } }
        },
        y: {
          grid: { color: 'rgba(255, 255, 255, 0.05)' },
          ticks: {
            color: '#888888',
            font: { family: "'Manrope', monospace", size: 11 },
            callback: (val) => `${val}%`
          }
        }
      }
    }
  });
};

const initEquityChart = () => {
  if (!equityChartCanvas.value) return;
  if (equityChartInstance) equityChartInstance.destroy();

  const ctx = equityChartCanvas.value.getContext('2d');
  
  // Gradient fill for equity curve
  const gradient = ctx.createLinearGradient(0, 0, 0, 300);
  gradient.addColorStop(0, 'rgba(212, 175, 55, 0.35)');
  gradient.addColorStop(1, 'rgba(212, 175, 55, 0.0)');

  equityChartInstance = new ChartJS(ctx, {
    type: 'line',
    data: {
      labels: equityGrowthData.labels,
      datasets: [{
        label: 'Model Portfolio Balance ($)',
        data: equityGrowthData.data,
        borderColor: '#D4AF37',
        borderWidth: 2.5,
        backgroundColor: gradient,
        fill: true,
        tension: 0.35,
        pointBackgroundColor: '#F5D77A',
        pointBorderColor: '#080808',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 7
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#151515',
          titleColor: '#D4AF37',
          bodyColor: '#FFFFFF',
          borderColor: 'rgba(212, 175, 55, 0.3)',
          borderWidth: 1,
          padding: 10,
          callbacks: {
            label: (context) => `Balance: $${context.raw.toLocaleString()}`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#888888', font: { family: "'Manrope', monospace", size: 11 } }
        },
        y: {
          grid: { color: 'rgba(255, 255, 255, 0.05)' },
          ticks: {
            color: '#888888',
            font: { family: "'Manrope', monospace", size: 11 },
            callback: (val) => `$${(val / 1000).toFixed(0)}k`
          }
        }
      }
    }
  });
};

const initDistributionChart = () => {
  if (!distributionChartCanvas.value) return;
  if (distributionChartInstance) distributionChartInstance.destroy();

  const ctx = distributionChartCanvas.value.getContext('2d');
  distributionChartInstance = new ChartJS(ctx, {
    type: 'doughnut',
    data: {
      labels: assetDistribution.map(a => a.pair),
      datasets: [{
        data: assetDistribution.map(a => a.percentage),
        backgroundColor: assetDistribution.map(a => a.color),
        borderWidth: 2,
        borderColor: '#111111',
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#151515',
          titleColor: '#D4AF37',
          bodyColor: '#FFFFFF',
          borderColor: 'rgba(212, 175, 55, 0.3)',
          borderWidth: 1,
          padding: 10,
          callbacks: {
            label: (context) => ` ${context.label}: ${context.raw}% Allocation`
          }
        }
      },
      cutout: '72%'
    }
  });
};

onMounted(() => {
  initMonthlyChart();
  initEquityChart();
  initDistributionChart();
});

watch(activeChart, (newVal) => {
  setTimeout(() => {
    if (newVal === 'monthly') initMonthlyChart();
    if (newVal === 'equity') initEquityChart();
    if (newVal === 'distribution') initDistributionChart();
  }, 50);
});
</script>
