<template>
  <q-card class="analytics-card">
    <q-card-section>
      <div class="text-subtitle1 text-weight-medium">
        {{ title }}
      </div>
    </q-card-section>

    <q-separator />

    <q-card-section>
      <div class="chart-container">
        <Pie :data="chartData" :options="chartOptions" />
      </div>
    </q-card-section>
  </q-card>
</template>

<script setup>
import { Pie } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, ArcElement } from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, ArcElement)

const props = defineProps({
  title: String,
  labels: Array,
  data: Array,
})

const chartData = {
  labels: props.labels,
  datasets: [
    {
      data: props.data,
      backgroundColor: ['#3498db', '#2ecc71', '#f39c12', '#e74c3c'],
    },
  ],
}

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
    },
  },
}
</script>

<style scoped>
.analytics-card {
  height: 300px;
}

.chart-container {
  height: 200px;
}
</style>
