// src/stores/orderStore.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useOrderStore = defineStore('orders', () => {
  // State
  const orders = ref([])
  const loading = ref(false)
  const error = ref(null)
  const pagination = ref({
    page: 1,
    rowsPerPage: 5,
    sortBy: 'id',
    descending: false,
    rowsNumber: 0,
  })
  const searchQuery = ref('')

  // Getters
  const filteredOrders = computed(() => {
    if (!searchQuery.value) return orders.value

    const search = searchQuery.value.toLowerCase()
    return orders.value.filter(
      (order) =>
        order.user.toLowerCase().includes(search) ||
        order.status.toLowerCase().includes(search) ||
        String(order.id).includes(search),
    )
  })

  const totalOrders = computed(() => orders.value.length)

  // Actions
  async function fetchOrders(params = {}) {
    loading.value = true
    error.value = null

    try {
      // Use params for API calls (for future implementation)
      const { page = 1, perPage = 10, sortBy = 'id', descending = false, search = '' } = params

      console.log('Fetching with params:', { page, perPage, sortBy, descending, search }) // Using params

      // Simulate API call - replace with actual API
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Mock data based on params (example of using params)
      let mockOrders = [
        { id: 1, user: 'Rahim', total: 1200, status: 'pending' },
        { id: 2, user: 'Karim', total: 700, status: 'shipped' },
        { id: 3, user: 'Fatima', total: 2500, status: 'completed' },
        { id: 4, user: 'Ahmed', total: 450, status: 'processing' },
        { id: 5, user: 'Aisha', total: 3200, status: 'pending' },
      ]

      // Apply search filter if provided
      if (search) {
        mockOrders = mockOrders.filter((order) =>
          order.user.toLowerCase().includes(search.toLowerCase()),
        )
      }

      orders.value = mockOrders
      pagination.value.rowsNumber = orders.value.length
    } catch (err) {
      error.value = err.message
      console.error('Failed to fetch orders:', err)
    } finally {
      loading.value = false
    }
  }

  async function updateOrder(id, updates) {
    try {
      await new Promise((resolve) => setTimeout(resolve, 300))

      const index = orders.value.findIndex((o) => o.id === id)
      if (index !== -1) {
        orders.value[index] = { ...orders.value[index], ...updates }
      }
    } catch (err) {
      error.value = err.message
      throw err
    }
  }

  function setSearch(query) {
    searchQuery.value = query
    pagination.value.page = 1
  }

  function setPagination(newPagination) {
    pagination.value = { ...pagination.value, ...newPagination }
  }

  return {
    // State
    orders,
    loading,
    error,
    pagination,
    searchQuery,

    // Getters
    filteredOrders,
    totalOrders,

    // Actions
    fetchOrders,
    updateOrder,
    setSearch,
    setPagination,
  }
})
