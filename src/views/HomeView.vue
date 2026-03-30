<script setup lang="ts">
import { useMovieStore } from '../stores/movieStore'

const movieStore = useMovieStore()
</script>

<template>
  <div class="home">
    <h1>🎬 Movies</h1>

    <div class="movies">
      <div v-for="movie in movieStore.movies" :key="movie.id" class="card">
        <img :src="movie.image" />
        <h3>{{ movie.title }}</h3>
        <router-link :to="'/movie/' + movie.id">
          <button>Book Now</button>
        </router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home {
  min-height: 100vh;
  padding: 60px;
  text-align: center;

  background: linear-gradient(to right, #0f172a, #1e293b);
  color: white;
}

h1,
h2,
h3 {
  letter-spacing: 1px;
}

.movies {
  display: flex;
  justify-content: center;
  gap: 25px;
  overflow-x: auto;
  margin-top: 40px;
  flex-wrap: wrap;
  padding: 20px;
}

.card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 15px;
  width: 220px;
  min-width: 200px;
  transition: 0.3s;
}

.card:hover {
  transform: translateY(-10px) scale(1.03);
}

.card img {
  width: 100%;
  border-radius: 10px;
}

.card button {
  margin-top: 10px;
  padding: 10px;
  width: 100%;
  background: #ef4444;
  border: none;
  color: white;
  border-radius: 6px;
  cursor: pointer;
}

.card button:hover {
  background: #dc2626;
}
</style>
