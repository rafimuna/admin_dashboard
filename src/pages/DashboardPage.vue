<!-- pages/DashboardPage.vue -->
<template>
  <q-page class="dashboard-page">
    <div class="row q-col-gutter-md">
      <div
        v-for="metric in analyticsMetrics"
        :key="metric.id"
        class="col-12 col-sm-6 col-md-4 col-lg-3"
      >
        <AnalyticsPieCard
          :title="metric.title"
          :value="metric.value"
          :total="metric.total"
          :color="metric.color"
          :formatter="metric.formatter"
          :loading="isLoading"
          @click="handleCardClick(metric)"
        />
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AnalyticsPieCard from 'components/analytics/AnalyticsPieCard.vue'
import { useQuasar } from 'quasar'

// Composables
const $q = useQuasar()

// State
const isLoading = ref(false)
const analyticsMetrics = ref([
  {
    id: 'users',
    title: 'Total Users',
    value: 1250,
    total: 5000,
    color: '#3498db',
    formatter: (value) => value.toLocaleString(),
    route: '/users',
  },
  {
    id: 'products',
    title: 'Active Products',
    value: 342,
    total: 1000,
    color: '#2ecc71',
    formatter: (value) => value.toLocaleString(),
    route: '/products',
  },
  {
    id: 'orders',
    title: 'Monthly Orders',
    value: 12500,
    total: 20000,
    color: '#f39c12',
    formatter: (value) => `$${value.toLocaleString()}`,
    route: '/orders',
  },
  {
    id: 'revenue',
    title: 'Revenue',
    value: 45000,
    total: 100000,
    color: '#9b59b6',
    formatter: (value) => `$${value.toLocaleString()}`,
    route: '/revenue',
  },
])

// Methods
const fetchAnalyticsData = async () => {
  isLoading.value = true
  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
  } catch (error) {
    $q.notify({
      type: 'negative',
      message: 'Failed to load analytics data',
      position: 'top',
    })
    console.error('Error fetching analytics:', error)
  } finally {
    isLoading.value = false
  }
}

const handleCardClick = (metric) => {
  if (metric.route) {
    $q.notify({
      type: 'info',
      message: `Navigating to ${metric.title} details`,
      position: 'top',
    })
  }
}

// Lifecycle
onMounted(() => {
  fetchAnalyticsData()
})
</script>

<style scoped>
.dashboard-page {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding: 24px;
}
</style>
