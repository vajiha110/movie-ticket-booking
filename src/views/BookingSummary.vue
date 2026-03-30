<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { useMovieStore } from '../stores/movieStore'

const route = useRoute()
const router = useRouter()
const movieStore = useMovieStore()

const movieId = Number(route.query.movieId)
const time = route.query.time as string
const seats = (route.query.seats as string)?.split(',') || []

const movie = movieStore.movies.find((m) => m.id === movieId)

// 💰 Price logic
const pricePerSeat = 200
const total = seats.length * pricePerSeat

const confirmBooking = () => {
  router.push({
    path: '/payment',
    query: {
      movieId,
      time,
      seats: seats.join(','),
      total,
    },
  })
}
</script>

<template>
  <div class="summary-container" v-if="movie">
    <h2>Booking Summary 📄</h2>

    <div class="card">
      <h3 class="head">{{ movie.title }}</h3>
      <p class="p1"><strong>Time:</strong> {{ time }}</p>
      <p class="p1"><strong>Seats:</strong> {{ seats.join(', ') }}</p>

      <p class="total">Total: ₹{{ total }}</p>

      <button class="confirm-btn" @click="confirmBooking">Confirm Booking</button>
    </div>
  </div>
</template>

<style scoped>
.summary-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(to right, #020617, #1e293b);
  color: white;
}

h1,
h2,
h3 {
  letter-spacing: 1px;
}

.card {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(12px);
  padding: 30px;
  border-radius: 15px;
  width: 350px;
  text-align: center;
}

.confirm-btn {
  margin-top: 20px;
  padding: 12px;
  background: #22c55e;
  border: none;
  border-radius: 6px;
  color: white;
}
</style>
