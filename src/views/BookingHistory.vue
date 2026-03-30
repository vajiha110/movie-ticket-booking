<script setup lang="ts">
import { useBookingStore } from '../stores/bookingStore'
import { useMovieStore } from '../stores/movieStore'

const bookingStore = useBookingStore()
const movieStore = useMovieStore()

const cancel = (index: number) => {
  bookingStore.cancelBooking(index)
  alert('Booking Cancelled ❌')
}

const getMovieName = (id: number) => {
  const movie = movieStore.movies.find((m) => m.id === id)
  return movie?.title || 'Unknown Movie'
}
</script>

<template>
  <div class="history-container">
    <h1>📜 Booking History</h1>

    <div v-if="bookingStore.bookings.length === 0">
      <p>No bookings yet 😢</p>
    </div>

    <div class="cards">
      <div v-for="(booking, index) in bookingStore.bookings" :key="index" class="card">
        <h2>{{ getMovieName(booking.movieId) }}</h2>

        <p><strong>Time:</strong> {{ booking.time }}</p>
        <p><strong>Seats:</strong> {{ booking.seats.join(', ') }}</p>

        <p class="total">₹{{ booking.seats.length * 200 }}</p>

        <!-- ❌ CANCEL BUTTON -->
        <button class="cancel-btn" @click="cancel(index)">Cancel Booking</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.history-container {
  min-height: 100vh;
  padding: 40px;
  background: linear-gradient(to right, #020617, #0f172a);
  color: white;
  text-align: center;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 30px;
}

.card {
  padding: 20px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(10px);
  text-align: left;
}

.total {
  margin-top: 10px;
  font-size: 18px;
  font-weight: bold;
  color: #22c55e;
}
.cancel-btn {
  margin-top: 15px;
  padding: 10px;
  width: 100%;
  background: #ef4444;
  border: none;
  border-radius: 8px;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.cancel-btn:hover {
  background: #dc2626;
  transform: scale(1.05);
}
</style>
