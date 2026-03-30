<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { useMovieStore } from '../stores/movieStore'

const route = useRoute()
const router = useRouter()
const movieStore = useMovieStore()

const movieId = Number(route.params.id)

const movie = movieStore.movies.find((m) => m.id === movieId)

const selectTime = (time: string) => {
  router.push({
    path: `/seats/${movieId}`,
    query: { time },
  })
}
</script>

<template>
  <div v-if="movie" class="details">
    <img :src="movie.image" class="poster" />

    <div class="info">
      <h1>{{ movie.title }}</h1>
      <p>{{ movie.description }}</p>

      <h3>Select Show Time</h3>

      <div class="timings" v-if="movie.timings && movie.timings.length">
        <button v-for="time in movie.timings" :key="time" @click="selectTime(time)">
          {{ time }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.details {
  min-height: 100vh;
  display: flex;
  gap: 40px;
  padding: 60px;
  background: linear-gradient(to right, #020617, #0f172a);
  color: white;
}

.poster {
  width: 260px;
  border-radius: 15px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
}

.info {
  max-width: 500px;
}

h1,
h2,
h3 {
  letter-spacing: 1px;
}

.timings button {
  background: #22c55e;
  padding: 10px 15px;
  border-radius: 6px;
  border: none;
  margin-right: 10px;
  cursor: pointer;
}

.timings button:hover {
  background: #16a34a;
}
</style>
