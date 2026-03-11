<template>
  <q-page class="q-pa-md">
    <OrderTable :orders="orders" @view="viewOrder" @edit="editOrder" />
  </q-page>
</template>

<script setup>
import OrderTable from 'components/OrderTable.vue'
import { ref } from 'vue'

const orders = ref([
  { id: 1, user: 'Rahim', total: 1200, status: 'Pending' },
  { id: 2, user: 'Karim', total: 700, status: 'Shipped' },
])

function viewOrder(order) {
  console.log('View', order)
}

function editOrder(order) {
  console.log('Edit', order)
}
</script>
