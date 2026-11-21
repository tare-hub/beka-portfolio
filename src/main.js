import { createApp } from 'vue'
import App from './App.vue'
import './style.css'

import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Filler
} from 'chart.js'

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Filler
)

// Configure global Chart.js dark/gold defaults
ChartJS.defaults.color = '#A1A1AA';
ChartJS.defaults.font.family = "'Inter', sans-serif";
ChartJS.defaults.borderColor = 'rgba(255, 255, 255, 0.06)';

createApp(App).mount('#app')
