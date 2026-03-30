import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import MovieDetails from '../views/MovieDetails.vue'
import SeatSelection from '../views/SeatSelection.vue'
import BookingSummary from '../views/BookingSummary.vue'
import Payment from '../views/PaymentView.vue'
import History from '../views/BookingHistory.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/movie/:id', component: MovieDetails },
    { path: '/seats/:id', component: SeatSelection },
    { path: '/summary', component: BookingSummary },
    { path: '/payment', component: Payment },
    { path: '/history', component: History },
  ],
})

export default router
