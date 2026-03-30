<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import jsPDF from 'jspdf'
import { useMovieStore } from '../stores/movieStore'
import { useBookingStore } from '../stores/bookingStore'

const bookingStore = useBookingStore()

const route = useRoute()
const router = useRouter()
const movieStore = useMovieStore()
const total = route.query.total

const payNow = () => {
  const movieId = Number(route.query.movieId)
  const movie = movieStore.movies.find((m) => m.id === movieId)
  const movieName = movie?.title || 'Unknown Movie'
  const time = route.query.time
  const seats = route.query.seats
  const total = route.query.total

  bookingStore.bookSeats(movieId, time as string, (seats as string).split(','))

  alert('Payment Successful 🎉')

  // 🎟 CREATE PDF
  const doc = new jsPDF()

  doc.setFontSize(18)
  doc.text('🎬 Movie Ticket', 20, 20)

  doc.setFontSize(12)
  doc.setFillColor(30, 41, 59)
  doc.rect(10, 10, 190, 100, 'F')
  doc.setTextColor(255, 255, 255)

  doc.text(`Movie: ${movieName}`, 20, 40)
  doc.text(`Show Time: ${time}`, 20, 50)
  doc.text(`Seats: ${seats}`, 20, 60)
  doc.text(`Total Paid: ${total}`, 20, 70)

  doc.text('Enjoy your movie! ', 20, 90)

  // 📥 DOWNLOAD
  doc.save('ticket.pdf')

  // redirect
  setTimeout(() => {
    router.push('/')
  }, 1000)
}
</script>

<template>
  <div class="payment-container">
    <h1>💳 Payment</h1>

    <div class="card">
      <h2>Total Amount</h2>
      <p class="amount">₹{{ total }}</p>

      <!-- PAYMENT OPTIONS -->
      <div class="methods">
        <button class="method">UPI</button>
        <button class="method">Card</button>
        <button class="method">Net Banking</button>
      </div>

      <!-- FAKE INPUT -->
      <input placeholder="Enter UPI ID or Card Number" />

      <button class="pay-btn" @click="payNow">Pay Now</button>
    </div>
  </div>
</template>

<style scoped>
.payment-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(to right, #020617, #0f172a);
  color: white;
}

.card {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(12px);
  padding: 30px;
  border-radius: 15px;
  width: 320px;
  text-align: center;
}

.amount {
  font-size: 28px;
  margin: 10px 0;
  font-weight: bold;
  color: white;
}

.methods {
  display: flex;
  justify-content: space-between;
  margin: 15px 0;
}

.method {
  flex: 1;
  margin: 5px;
  padding: 10px;
  border: none;
  border-radius: 6px;
  background: #1f2937;
  color: white;
  cursor: pointer;
}

.method:hover {
  background: #374151;
}

input {
  width: 100%;
  padding: 10px;
  margin: 15px 0;
  border-radius: 6px;
  border: none;
}

.pay-btn {
  width: 100%;
  padding: 12px;
  background: linear-gradient(to right, #22c55e, #16a34a);
  border: none;
  border-radius: 8px;
  color: white;
  font-weight: bold;
  cursor: pointer;
}

.pay-btn:hover {
  transform: scale(1.05);
}
</style>
