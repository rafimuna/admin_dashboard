const routes = [
  {
    path: '/login',
    component: () => import('pages/LoginPage.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: 'Dashboard',
        component: () => import('pages/DashboardPage.vue'),
        meta: { title: 'Dashboard' },
      },
      { path: 'users', component: () => import('pages/UsersPage.vue'), meta: { title: 'Users' } },
      {
        path: 'products',
        component: () => import('pages/ProductsPage.vue'),
        meta: { title: 'Products' },
      },
      {
        path: 'orders',
        component: () => import('pages/OrdersPage.vue'),
        meta: { title: 'Orders' },
      },

      {
        path: 'Analytics',
        component: () => import('pages/AnalyticsPage.vue'),
        meta: { title: 'Analytics' },
      },

      {
        path: 'reports',
        name: 'reports',
        component: () => import('pages/ReportsPage.vue'),
      },
      {
        path: 'settings',
        name: 'settings',
        component: () => import('pages/SettingsPage.vue'),
      },
    ],
  },

  // Catch-all 404
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes
