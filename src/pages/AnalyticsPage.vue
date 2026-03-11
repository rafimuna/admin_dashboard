<template>
  <q-page class="q-pa-md">
    <div class="text-h5 q-mb-lg">Dashboard Analytics</div>

    <div class="row q-col-gutter-lg">
      <div class="col-12 col-md-4" v-for="card in analytics" :key="card.title">
        <AnalyticsPieCard :title="card.title" :labels="card.labels" :data="card.data" />
      </div>
    </div>
  </q-page>
</template>

<script setup>
import AnalyticsPieCard from 'components/AnalyticsPieCard.vue'

const analytics = [
  {
    title: 'User Roles',
    labels: ['Admin', 'User'],
    data: [5, 120],
  },
  {
    title: 'Order Status',
    labels: ['Pending', 'Completed', 'Cancelled'],
    data: [20, 90, 10],
  },
  {
    title: 'Products',
    labels: ['In Stock', 'Out of Stock'],
    data: [45, 13],
  },
]
</script>
