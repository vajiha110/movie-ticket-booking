<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBookingStore } from '../stores/bookingStore'

const route = useRoute()
const router = useRouter()
const bookingStore = useBookingStore()

const movieId = Number(route.params.id)
const time = (route.query.time as string) || ''

const rows = ['A', 'B', 'C', 'D', 'E']
const cols = 8

const selectedSeats = ref<string[]>([])

const bookedSeats = bookingStore.getBookedSeats(movieId, time)

const toggleSeat = (seat: string) => {
  if (bookedSeats.includes(seat)) return

  if (selectedSeats.value.includes(seat)) {
    selectedSeats.value = selectedSeats.value.filter((s) => s !== seat)
  } else {
    selectedSeats.value.push(seat)
  }
}

const goHome = () => {
  router.push('/')
}

const confirmBooking = () => {
  console.log('clicked')

  if (selectedSeats.value.length === 0) {
    alert('Select at least one seat')
    return
  }

  router.push({
    path: '/summary',
    query: {
      movieId,
      time,
      seats: selectedSeats.value.join(','),
    },
  })
}
</script>
<template>
  <div class="seats-container">
    <h1>🎟 Select Your Seats</h1>

    <!-- SCREEN -->
    <div class="screen">SCREEN</div>

    <!-- LEGEND -->
    <div class="legend">
      <div><span class="box available"></span> Available</div>
      <div><span class="box selected"></span> Selected</div>
      <div><span class="box booked"></span> Booked</div>
    </div>

    <!-- SEATS GRID -->
    <div class="grid">
      <div v-for="row in rows" :key="row" class="row">
        <span class="row-label">{{ row }}</span>

        <template v-for="col in cols" :key="col">
          <!-- aisle gap after 4 seats -->
          <div v-if="col === 5" class="aisle-gap"></div>

          <button
            :class="[
              'seat',
              bookedSeats.includes(row + col) && 'booked',
              selectedSeats.includes(row + col) && 'selected',
            ]"
            @click="toggleSeat(row + col)"
          >
            {{ col }}
          </button>
        </template>
      </div>
    </div>

    <!-- SUMMARY -->
    <div class="summary">
      <p>🎟 Seats: {{ selectedSeats.join(', ') || 'None' }}</p>
      <p>💰 Total: ₹{{ selectedSeats.length * 200 }}</p>

      <button class="confirm-btn" @click="confirmBooking">Confirm Booking</button>
      <button class="confirm-btn" @click="goHome">Go Home</button>
    </div>
  </div>
</template>

<style scoped>
.seats-container {
  min-height: 100vh;
  padding: 40px;
  text-align: center;
  background: linear-gradient(to right, #020617, #0f172a);
  color: white;
}

/* SCREEN */
.screen {
  width: 60%;
  margin: 20px auto;
  padding: 12px;
  border-radius: 20px;
  background: linear-gradient(to right, #e5e7eb, #9ca3af);
  color: black;
  font-weight: bold;
  letter-spacing: 2px;
  box-shadow: 0 10px 30px rgba(255, 255, 255, 0.2);
}

/* LEGEND */
.legend {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin: 20px 0;
  font-size: 14px;
}

.box {
  display: inline-block;
  width: 15px;
  height: 15px;
  margin-right: 5px;
  border-radius: 3px;
}

.available {
  background: #1f2937;
}
.selected {
  background: #22c55e;
}
.booked {
  background: #ef4444;
}

/* GRID */
.grid {
  margin-top: 30px;
}

.row {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 12px;
}

.row-label {
  width: 25px;
  margin-right: 10px;
  font-weight: bold;
}

/* AISLE GAP */
.aisle-gap {
  width: 20px;
}

/* SEATS */
.seat {
  width: 38px;
  height: 38px;
  margin: 6px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  background: #1f2937;
  color: white;
  transition: all 0.25s ease;
}

.seat:hover {
  transform: scale(1.15);
  background: #374151;
}

/* STATES */
.seat.selected {
  background: #22c55e;
  box-shadow: 0 0 10px #22c55e;
}

.seat.booked {
  background: #ef4444;
  cursor: not-allowed;
  opacity: 0.7;
}

/* SUMMARY */
.summary {
  margin-top: 40px;
  padding: 20px;
  display: inline-block;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
}

.confirm-btn {
  margin-top: 15px;
  margin-left: 15px;
  padding: 12px 25px;
  background: linear-gradient(to right, #3b82f6, #6366f1);
  border: none;
  border-radius: 8px;
  color: white;
  cursor: pointer;
  font-weight: bold;
  transition: 0.3s;
}

.confirm-btn:hover {
  transform: scale(1.05);
}
</style>
