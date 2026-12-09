
import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import AdminRegisterView from '../views/AdminRegisterView.vue'
import AdminDashboardView from '../views/AdminDashboardView.vue'
import EventsView from '../views/EventsView.vue'
import VenuesView from '../views/VenuesView.vue'
import ClientsView from '../views/ClientsView.vue'
import StaffView from '../views/StaffView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/admin-register',
      name: 'admin-register',
      component: AdminRegisterView,
    },
    {
      path: '/admin-dashboard',
      name: 'admin-dashboard',
      component: AdminDashboardView,
    },
    {
      path: '/admin-events',
      name: 'admin-events',
      component: EventsView,
    },
    {
      path: '/admin-venues',
      name: 'admin-venues',
      component: VenuesView,
    },
    {
      path: '/admin-clients',
      name: 'admin-clients',
      component: ClientsView,
    },
    {
      path: '/admin-staff',
      name: 'admin-staff',
      component: StaffView,
    },
  ],
})

export default router
