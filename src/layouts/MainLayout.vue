<template>
  <q-layout view="lHh Lpr lFf">
    <q-header
      elevated
      class="bg-white text-dark"
      style="border-bottom: 1px solid rgba(0, 0, 0, 0.05)"
    >
      <!-- Main header -->
      <q-toolbar class="q-py-sm">
        <!-- Logo & Menu -->
        <div class="row items-center no-wrap">
          <q-btn
            flat
            dense
            round
            icon="menu"
            aria-label="Menu"
            @click="toggleLeftDrawer"
            class="text-grey-8"
          />

          <div class="flex items-center q-ml-md">
            <div class="logo-container">
              <q-icon name="insights" color="primary" size="32px" />
            </div>
            <div class="q-ml-sm">
              <div class="text-weight-bold text-h6" style="letter-spacing: -0.5px">
                EnterpriseHub
              </div>
              <div class="text-caption text-grey-6">Management Portal</div>
            </div>
          </div>
        </div>

        <q-space />

        <!-- Right side - Minimal & Elegant -->
        <div class="row items-center no-wrap q-gutter-md">
          <!-- Quick actions with subtle styling -->
          <q-btn flat dense no-caps class="text-grey-8">
            <q-icon name="add" size="20px" class="q-mr-xs" />
            <span>Quick Actions</span>
            <q-menu>
              <q-list style="min-width: 200px">
                <q-item clickable v-close-popup>
                  <q-item-section avatar>
                    <q-icon name="person_add" color="primary" />
                  </q-item-section>
                  <q-item-section>Add New User</q-item-section>
                </q-item>
                <q-item clickable v-close-popup>
                  <q-item-section avatar>
                    <q-icon name="inventory_2" color="primary" />
                  </q-item-section>
                  <q-item-section>Create Product</q-item-section>
                </q-item>
                <q-item clickable v-close-popup>
                  <q-item-section avatar>
                    <q-icon name="receipt" color="primary" />
                  </q-item-section>
                  <q-item-section>New Invoice</q-item-section>
                </q-item>
              </q-list>
            </q-menu>
          </q-btn>

          <!-- Separator -->
          <span class="text-grey-4">|</span>

          <!-- Notification with subtle indicator -->
          <q-btn flat round class="text-grey-8">
            <q-icon name="notifications_outlined" size="22px" />
            <q-badge floating color="primary" rounded />
            <q-tooltip>Notifications</q-tooltip>
          </q-btn>

          <!-- Messages -->
          <q-btn flat round class="text-grey-8">
            <q-icon name="mail_outline" size="22px" />
            <q-badge floating color="positive" text-color="white">2</q-badge>
            <q-tooltip>Messages</q-tooltip>
          </q-btn>

          <!-- Profile section with elegant dropdown -->
          <q-btn flat no-caps class="profile-btn" padding="sm md">
            <div class="row items-center no-wrap">
              <q-avatar size="36px" class="q-mr-sm">
                <img src="https://cdn.quasar.dev/img/avatar3.jpg" />
                <q-badge floating color="positive" rounded class="online-badge" />
              </q-avatar>
              <div class="column items-start">
                <div class="text-weight-medium text-dark">Raiful islam</div>
                <div class="text-caption text-grey-6">Administrator</div>
              </div>
              <q-icon name="expand_more" size="18px" class="q-ml-sm text-grey-6" />
            </div>

            <!-- Profile dropdown -->
            <q-menu>
              <q-list style="min-width: 240px">
                <q-item clickable v-close-popup>
                  <q-item-section avatar>
                    <q-icon name="account_circle" color="primary" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>My Profile</q-item-label>
                    <q-item-label caption>View and edit profile</q-item-label>
                  </q-item-section>
                </q-item>
                <q-item clickable v-close-popup>
                  <q-item-section avatar>
                    <q-icon name="settings" color="primary" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>Settings</q-item-label>
                    <q-item-label caption>Account preferences</q-item-label>
                  </q-item-section>
                </q-item>
                <q-item clickable v-close-popup>
                  <q-item-section avatar>
                    <q-icon name="security" color="primary" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>Security</q-item-label>
                    <q-item-label caption>Privacy & security</q-item-label>
                  </q-item-section>
                </q-item>
                <q-separator />
                <q-item clickable v-close-popup class="text-negative">
                  <q-item-section avatar>
                    <q-icon name="logout" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>Sign Out</q-item-label>
                    <q-item-label caption>End your session</q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
            </q-menu>
          </q-btn>
        </div>
      </q-toolbar>

      <!-- Navigation tabs with router integration -->
      <q-tabs
        v-model="activeTab"
        class="bg-white text-grey-8"
        active-color="primary"
        indicator-color="primary"
        align="left"
        narrow-indicator
        @update:model-value="onTabChange"
      >
        <q-route-tab name="dashboard" label="Dashboard" icon="dashboard" to="/dashboard" exact />
        <q-route-tab name="analytics" label="Analytics" icon="bar_chart" to="/analytics" exact />
        <q-route-tab name="reports" label="Reports" icon="description" to="/reports" exact />
        <q-route-tab name="settings" label="Settings" icon="settings" to="/settings" exact />

        <!-- Search integrated in tabs -->
        <q-space />
        <div class="search-container">
          <q-input
            dense
            borderless
            v-model="search"
            placeholder="Search users, products, orders..."
            class="search-input"
            bg-color="grey-2"
            rounded
            clearable
            @update:model-value="handleSearchInput"
            @keyup.enter="performSearch"
            @clear="clearSearch"
          >
            <template v-slot:prepend>
              <q-icon name="search" class="text-grey-6" />
            </template>
            <template v-slot:append>
              <q-icon name="tune" class="text-grey-6 cursor-pointer" @click="openAdvancedSearch">
                <q-tooltip>Advanced Search</q-tooltip>
              </q-icon>
            </template>
          </q-input>

          <!-- Search Results Dropdown (appears when typing) -->
          <q-menu
            v-if="searchResults.length > 0"
            v-model="showSearchResults"
            :offset="[0, 8]"
            anchor="bottom left"
            self="top left"
            class="search-results-menu"
          >
            <q-list style="min-width: 400px">
              <q-item-label header class="text-grey-7">
                <div class="row items-center justify-between">
                  <span>Search Results</span>
                  <q-btn flat dense size="sm" label="View all" @click="viewAllResults" />
                </div>
              </q-item-label>

              <template v-for="(group, index) in searchResults" :key="group.category">
                <q-item-label v-if="group.items.length > 0" class="text-grey-6 q-px-md q-pt-sm">
                  {{ group.category }}
                </q-item-label>
                <q-item
                  v-for="item in group.items.slice(0, 3)"
                  :key="item.id"
                  clickable
                  v-close-popup
                  @click="navigateToResult(item)"
                >
                  <q-item-section avatar>
                    <q-icon :name="item.icon" :color="item.color" size="sm" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>{{ item.title }}</q-item-label>
                    <q-item-label caption>{{ item.subtitle }}</q-item-label>
                  </q-item-section>
                  <q-item-section side>
                    <q-badge :color="item.badgeColor" v-if="item.badge">
                      {{ item.badge }}
                    </q-badge>
                  </q-item-section>
                </q-item>
                <q-separator v-if="index < searchResults.length - 1" spaced />
              </template>

              <!-- Recent searches -->
              <q-item-label v-if="recentSearches.length > 0" class="text-grey-6 q-px-md q-pt-sm">
                Recent Searches
              </q-item-label>
              <q-item
                v-for="recent in recentSearches"
                :key="recent"
                clickable
                v-close-popup
                @click="applyRecentSearch(recent)"
              >
                <q-item-section avatar>
                  <q-icon name="history" color="grey-6" size="sm" />
                </q-item-section>
                <q-item-section>
                  <q-item-label>{{ recent }}</q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-menu>
        </div>
      </q-tabs>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label header text-weight-bold> Admin Menu </q-item-label>

        <EssentialLink v-for="link in linksList" :key="link.title" v-bind="link" />
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>

    <!-- Advanced Search Dialog -->
    <q-dialog v-model="advancedSearchDialog">
      <q-card style="min-width: 500px">
        <q-card-section class="row items-center q-pb-none">
          <div class="text-h6">Advanced Search</div>
          <q-space />
          <q-btn icon="close" flat round dense v-close-popup />
        </q-card-section>

        <q-card-section>
          <q-select
            v-model="searchFilters.category"
            :options="searchCategories"
            label="Category"
            outlined
            dense
            class="q-mb-md"
          />
          <q-input
            v-model="searchFilters.keyword"
            label="Keyword"
            outlined
            dense
            class="q-mb-md"
            @keyup.enter="applyAdvancedSearch"
          />
          <q-select
            v-model="searchFilters.status"
            :options="statusOptions"
            label="Status"
            outlined
            dense
            class="q-mb-md"
            multiple
            use-chips
          />
          <q-input
            v-model="searchFilters.dateFrom"
            label="Date From"
            outlined
            dense
            type="date"
            class="q-mb-md"
          />
          <q-input v-model="searchFilters.dateTo" label="Date To" outlined dense type="date" />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Reset" color="grey-7" @click="resetFilters" />
          <q-btn flat label="Search" color="primary" @click="applyAdvancedSearch" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-layout>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import EssentialLink from 'components/EssentialLink.vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const route = useRoute()
const router = useRouter()

const linksList = [
  {
    title: 'Dashboard',
    caption: 'Overview',
    icon: 'dashboard',
    link: '/dashboard',
  },
  {
    title: 'Users',
    caption: 'Manage users',
    icon: 'people',
    link: '/users',
  },
  {
    title: 'Products',
    caption: 'Product management',
    icon: 'inventory',
    link: '/products',
  },
  {
    title: 'Orders',
    caption: 'Customer orders',
    icon: 'shopping_cart',
    link: '/orders',
  },
  {
    title: 'Analytics',
    caption: 'Reports',
    icon: 'bar_chart',
    link: '/analytics',
  },
]

// Search state
const search = ref('')
const showSearchResults = ref(false)
const advancedSearchDialog = ref(false)
const recentSearches = ref([])
const searchFilters = ref({
  category: null,
  keyword: '',
  status: [],
  dateFrom: '',
  dateTo: '',
})

// Mock data - replace with actual API calls
const mockData = {
  users: [
    {
      id: 1,
      title: 'John Doe',
      subtitle: 'john@example.com',
      icon: 'person',
      color: 'primary',
      badge: 'Active',
      badgeColor: 'positive',
    },
    {
      id: 2,
      title: 'Jane Smith',
      subtitle: 'jane@example.com',
      icon: 'person',
      color: 'primary',
      badge: 'Pending',
      badgeColor: 'warning',
    },
    {
      id: 3,
      title: 'Bob Johnson',
      subtitle: 'bob@example.com',
      icon: 'person',
      color: 'primary',
      badge: 'Active',
      badgeColor: 'positive',
    },
    {
      id: 4,
      title: 'Alice Brown',
      subtitle: 'alice@example.com',
      icon: 'person',
      color: 'primary',
      badge: 'Inactive',
      badgeColor: 'grey',
    },
  ],
  products: [
    {
      id: 1,
      title: 'Laptop Pro',
      subtitle: 'SKU: LP001',
      icon: 'laptop',
      color: 'secondary',
      badge: 'In Stock',
      badgeColor: 'positive',
    },
    {
      id: 2,
      title: 'Wireless Mouse',
      subtitle: 'SKU: WM002',
      icon: 'mouse',
      color: 'secondary',
      badge: 'Low Stock',
      badgeColor: 'warning',
    },
    {
      id: 3,
      title: 'USB-C Hub',
      subtitle: 'SKU: UH003',
      icon: 'usb',
      color: 'secondary',
      badge: 'Out of Stock',
      badgeColor: 'negative',
    },
  ],
  orders: [
    {
      id: 1,
      title: 'Order #12345',
      subtitle: '$299.99 • John Doe',
      icon: 'shopping_cart',
      color: 'positive',
      badge: 'Processing',
      badgeColor: 'warning',
    },
    {
      id: 2,
      title: 'Order #12346',
      subtitle: '$49.99 • Jane Smith',
      icon: 'shopping_cart',
      color: 'positive',
      badge: 'Shipped',
      badgeColor: 'positive',
    },
    {
      id: 3,
      title: 'Order #12347',
      subtitle: '$1,299.99 • Bob Johnson',
      icon: 'shopping_cart',
      color: 'positive',
      badge: 'Delivered',
      badgeColor: 'positive',
    },
  ],
}

const searchCategories = ['All', 'Users', 'Products', 'Orders']
const statusOptions = ['Active', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Inactive']

// Computed search results
const searchResults = computed(() => {
  if (!search.value) return []

  const query = search.value.toLowerCase()
  const results = []

  // Search users
  const matchedUsers = mockData.users.filter(
    (user) =>
      user.title.toLowerCase().includes(query) || user.subtitle.toLowerCase().includes(query),
  )
  if (matchedUsers.length > 0) {
    results.push({
      category: 'Users',
      items: matchedUsers.map((u) => ({ ...u, icon: 'person', color: 'primary' })),
    })
  }

  // Search products
  const matchedProducts = mockData.products.filter(
    (product) =>
      product.title.toLowerCase().includes(query) || product.subtitle.toLowerCase().includes(query),
  )
  if (matchedProducts.length > 0) {
    results.push({
      category: 'Products',
      items: matchedProducts,
    })
  }

  // Search orders
  const matchedOrders = mockData.orders.filter(
    (order) =>
      order.title.toLowerCase().includes(query) || order.subtitle.toLowerCase().includes(query),
  )
  if (matchedOrders.length > 0) {
    results.push({
      category: 'Orders',
      items: matchedOrders,
    })
  }

  return results
})

const activeTab = ref('dashboard')
const leftDrawerOpen = ref(false)

// Watch for route changes to update active tab
watch(
  () => route.path,
  (newPath) => {
    const path = newPath.substring(1)
    if (['dashboard', 'analytics', 'reports', 'settings'].includes(path)) {
      activeTab.value = path
    }
  },
  { immediate: true },
)

// Watch search for real-time filtering
watch(search, (newValue) => {
  if (newValue && newValue.length >= 2) {
    showSearchResults.value = true
  } else {
    showSearchResults.value = false
  }
})

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

function onTabChange(tabName) {
  console.log('Tab changed to:', tabName)
}

// Search functions
function handleSearchInput(value) {
  // Real-time search handling
  if (value && value.length >= 2) {
    console.log('Searching for:', value)
  }
}

function performSearch() {
  if (search.value && search.value.length >= 2) {
    if (!recentSearches.value.includes(search.value)) {
      recentSearches.value = [search.value, ...recentSearches.value].slice(0, 5)
    }

    $q.notify({
      type: 'info',
      message: `Searching for "${search.value}"`,
      position: 'top-right',
      timeout: 2000,
    })
  }

  showSearchResults.value = false
}

function applyRecentSearch(recent) {
  search.value = recent
  performSearch()
}

function clearSearch() {
  search.value = ''
  showSearchResults.value = false
}

function navigateToResult(item) {
  console.log('Navigating to:', item)
}

function viewAllResults() {
  if (search.value) {
    router.push({ path: '/search', query: { q: search.value } })
    showSearchResults.value = false
  }
}

function openAdvancedSearch() {
  advancedSearchDialog.value = true
}

function applyAdvancedSearch() {
  console.log('Advanced search filters:', searchFilters.value)
  advancedSearchDialog.value = false

  $q.notify({
    type: 'info',
    message: 'Applying advanced search filters',
    position: 'top-right',
  })
}

function resetFilters() {
  searchFilters.value = {
    category: null,
    keyword: '',
    status: [],
    dateFrom: '',
    dateTo: '',
  }
}
</script>

<style scoped>
.logo-container {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-container :deep(.q-icon) {
  color: white !important;
  font-size: 24px;
}

.profile-btn {
  border-radius: 30px;
  transition: all 0.2s ease;
  background-color: rgba(0, 0, 0, 0.02);
}

.profile-btn:hover {
  background-color: rgba(0, 0, 0, 0.05);
}

.online-badge {
  top: 28px;
  right: 0;
  border: 2px solid white;
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.online-badge :deep(.q-badge) {
  padding: 0;
  min-width: 12px;
  height: 12px;
}

:deep(.q-tab) {
  min-height: 48px;
  font-weight: 500;
}

:deep(.q-tab__label) {
  font-size: 0.9rem;
  text-transform: none;
}

.search-container {
  position: relative;
  margin-right: 16px;
}

.search-input {
  width: 350px;
  transition: width 0.3s ease;
}

.search-input:focus-within {
  width: 400px;
}

.search-results-menu {
  max-height: 400px;
  overflow-y: auto;
}

.search-results-menu :deep(.q-item) {
  padding: 8px 16px;
}

.search-results-menu :deep(.q-item__section--avatar) {
  min-width: 36px;
}

.search-results-menu :deep(.q-badge) {
  font-size: 10px;
  height: 18px;
}

@media (max-width: 768px) {
  .search-input {
    width: 200px;
  }

  .search-input:focus-within {
    width: 250px;
  }
}
</style>
