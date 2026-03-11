<!-- components/analytics/AnalyticsPieCard.vue -->
<template>
  <q-card
    class="analytics-card"
    :class="{ 'cursor-pointer': clickable }"
    :loading="loading"
    @click="handleClick"
  >
    <!-- Header Section -->
    <q-card-section class="card-header">
      <div class="header-content">
        <div class="text-subtitle1 text-weight-medium card-title">
          {{ title }}
        </div>
        <q-icon v-if="loading" name="loop" class="loading-icon" size="20px">
          <q-spinner v-if="loading" size="20px" />
        </q-icon>
      </div>
    </q-card-section>

    <q-separator />

    <!-- Chart Section -->
    <q-card-section class="chart-section">
      <div class="chart-wrapper">
        <Pie v-if="!loading" :data="chartData" :options="chartOptions" :key="chartKey" />
        <div v-else class="skeleton-chart">
          <q-spinner-pie size="80px" color="primary" />
        </div>
      </div>

      <!-- Value Display -->
      <div class="value-display">
        <span class="value-label">Current:</span>
        <span class="value-number" :style="{ color }">
          {{ formattedValue }}
        </span>
      </div>

      <!-- Percentage Badge -->
      <q-badge class="percentage-badge" :style="{ backgroundColor: color }">
        {{ percentage }}%
      </q-badge>
    </q-card-section>
  </q-card>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { Pie } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, ArcElement } from 'chart.js'

// Register ChartJS components
ChartJS.register(Title, Tooltip, Legend, ArcElement)

// Props with defaults
const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  value: {
    type: Number,
    required: true,
  },
  total: {
    type: Number,
    required: true,
  },
  color: {
    type: String,
    default: '#3498db',
  },
  formatter: {
    type: Function,
    default: (value) => value.toString(),
  },
  loading: {
    type: Boolean,
    default: false,
  },
  clickable: {
    type: Boolean,
    default: false,
  },
})

// Emits
const emit = defineEmits(['click'])

// Refs
const chartKey = ref(0)

// Computed
const percentage = computed(() => {
  if (props.total === 0) return 0
  return Math.min(100, Math.round((props.value / props.total) * 100))
})

const remaining = computed(() => {
  return Math.max(0, props.total - props.value)
})

const formattedValue = computed(() => {
  return props.formatter(props.value)
})

const chartData = computed(() => ({
  labels: [props.title, 'Remaining'],
  datasets: [
    {
      data: [props.value, remaining.value],
      backgroundColor: [props.color, '#e0e0e0'],
      borderColor: [props.color, '#e0e0e0'],
      borderWidth: 1,
      hoverBackgroundColor: [props.color, '#d0d0d0'],
      hoverOffset: 4,
    },
  ],
}))

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  cutout: '60%',
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      enabled: true,
      backgroundColor: 'rgba(0,0,0,0.8)',
      titleColor: '#fff',
      bodyColor: '#fff',
      callbacks: {
        label: (context) => {
          const value = context.raw
          const percentage = Math.round((value / props.total) * 100)
          return `${context.label}: ${props.formatter(value)} (${percentage}%)`
        },
      },
    },
  },
  animation: {
    animateRotate: true,
    animateScale: true,
  },
}))

// Methods
const handleClick = () => {
  if (props.clickable) {
    emit('click', props.value)
  }
}

// Watch for changes to force chart redraw
watch(
  () => [props.value, props.total],
  () => {
    chartKey.value++
  },
)
</script>

<style scoped>
.analytics-card {
  height: 320px;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.analytics-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

.analytics-card.cursor-pointer {
  cursor: pointer;
}

.card-header {
  padding: 16px 20px;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-title {
  color: #2c3e50;
  font-weight: 600;
}

.loading-icon {
  color: #95a5a6;
  animation: spin 1s linear infinite;
}

.chart-section {
  position: relative;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.chart-wrapper {
  width: 160px;
  height: 160px;
  margin-bottom: 16px;
}

.value-display {
  margin-top: 8px;
  text-align: center;
}

.value-label {
  font-size: 14px;
  color: #7f8c8d;
  margin-right: 8px;
}

.value-number {
  font-size: 20px;
  font-weight: 700;
}

.percentage-badge {
  position: absolute;
  top: 20px;
  right: 20px;
  font-size: 14px;
  padding: 4px 8px;
  border-radius: 20px;
}

.skeleton-chart {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
