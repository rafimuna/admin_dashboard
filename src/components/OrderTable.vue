<template>
  <q-card flat bordered>
    <!-- Header -->
    <q-card-section class="row items-center justify-between q-gutter-sm">
      <div class="text-h6">
        Orders
        <q-badge v-if="orderCount" color="primary" floating>
          {{ orderCount }}
        </q-badge>
      </div>

      <!-- Search -->
      <q-input
        dense
        outlined
        v-model="search"
        placeholder="Search orders..."
        :debounce="300"
        class="search-input"
        clearable
      >
        <template v-slot:append>
          <q-icon name="search" />
        </template>
      </q-input>
    </q-card-section>

    <!-- Table with store data -->
    <q-table
      :rows="orderStore.filteredOrders"
      :columns="columns"
      row-key="id"
      flat
      :pagination="orderStore.pagination"
      :loading="orderStore.loading"
      :rows-per-page-options="[5, 10, 25, 50]"
      @request="onRequest"
      binary-state-sort
    >
      <!-- Rest of your templates remain the same -->
      <template v-slot:loading>
        <q-inner-loading showing color="primary" />
      </template>

      <template v-slot:no-data="{ filter }">
        <div class="full-width row flex-center q-pa-xl">
          <div class="column items-center">
            <q-icon :name="filter ? 'search_off' : 'inbox'" size="xl" color="grey-4" />
            <span class="text-grey-7 q-mt-md">
              {{ filter ? 'No orders match your search' : 'No orders found' }}
            </span>
            <q-btn
              v-if="filter"
              flat
              color="primary"
              label="Clear search"
              icon="clear"
              @click="search = ''"
              class="q-mt-sm"
            />
          </div>
        </div>
      </template>

      <!-- Status Badge -->
      <template v-slot:body-cell-status="props">
        <q-td :props="props">
          <q-badge :color="getStatusColor(props.row.status)" class="text-capitalize">
            {{ props.row.status }}
          </q-badge>
        </q-td>
      </template>

      <!-- Total with formatting -->
      <template v-slot:body-cell-total="props">
        <q-td :props="props">
          {{ formatCurrency(props.row.total) }}
        </q-td>
      </template>

      <!-- Actions -->
      <template v-slot:body-cell-actions="props">
        <q-td :props="props" class="text-center">
          <div class="row justify-center q-gutter-xs no-wrap">
            <q-btn round dense flat icon="visibility" color="primary" @click="viewOrder(props.row)">
              <q-tooltip>View Order</q-tooltip>
            </q-btn>

            <q-btn round dense flat icon="edit" color="warning" @click="editOrder(props.row)">
              <q-tooltip>Edit Order</q-tooltip>
            </q-btn>
          </div>
        </q-td>
      </template>
    </q-table>
  </q-card>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useOrderStore } from 'stores/orderStore'

const orderStore = useOrderStore()
const { filteredOrders } = storeToRefs(orderStore)

// Local state
const search = ref('')

// Constants
const STATUS_COLORS = {
  pending: 'orange',
  completed: 'positive',
  cancelled: 'negative',
  shipped: 'info',
  processing: 'warning',
  refunded: 'purple',
  default: 'grey',
}

// Table columns
const columns = [
  {
    name: 'id',
    label: 'Order ID',
    field: 'id',
    sortable: true,
    align: 'left',
  },
  {
    name: 'user',
    label: 'Customer',
    field: 'user',
    sortable: true,
    align: 'left',
  },
  {
    name: 'total',
    label: 'Total',
    field: 'total',
    sortable: true,
    align: 'right',
    format: (val) => formatCurrency(val),
  },
  {
    name: 'status',
    label: 'Status',
    field: 'status',
    sortable: true,
    align: 'left',
  },
  {
    name: 'actions',
    label: 'Actions',
    field: 'actions',
    align: 'center',
    style: 'width: 120px',
  },
]

// Computed
const orderCount = computed(() => filteredOrders.value.length)

// Methods
function getStatusColor(status) {
  const normalizedStatus = status ? status.toLowerCase() : ''
  return STATUS_COLORS[normalizedStatus] || STATUS_COLORS.default
}

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value)
}

function viewOrder(order) {
  console.log('View:', order)
}

function editOrder(order) {
  console.log('Edit:', order)
}

function onRequest(requestProps) {
  const { page, rowsPerPage, sortBy, descending } = requestProps.pagination
  const filter = requestProps.filter

  // Update search in store
  if (filter !== undefined) {
    orderStore.setSearch(filter)
  }

  // Fetch with new parameters
  orderStore.fetchOrders({
    page,
    perPage: rowsPerPage,
    sortBy,
    descending,
    search: filter,
  })
}

// Watch for search changes
watch(search, (newValue) => {
  orderStore.setSearch(newValue)
})
</script>

<style scoped>
.search-input {
  width: 250px;
}

@media (max-width: 599px) {
  .search-input {
    width: 100%;
  }
}

.q-table tbody tr:hover {
  background: #f5f7fa;
}

.q-badge {
  padding: 4px 8px;
  border-radius: 4px;
  font-weight: 500;
  min-width: 80px;
  text-align: center;
}

@media (max-width: 599px) {
  .q-table th:nth-child(2),
  .q-table td:nth-child(2) {
    display: none;
  }
}
</style>
