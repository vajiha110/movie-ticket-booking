<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const goTo = (path: string) => {
  router.push(path)
}
</script>

<template>
  <nav class="navbar">
    <!-- LOGO -->
    <div class="logo">🎬 MovieBook</div>

    <!-- LINKS -->
    <div class="links">
      <span :class="['link', route.path === '/' && 'active']" @click="goTo('/')"> Home </span>

      <span :class="['link', route.path === '/history' && 'active']" @click="goTo('/history')">
        Booking History
      </span>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 1000;

  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 15px 40px;

  background: rgba(15, 23, 42, 0.7);
  backdrop-filter: blur(12px);

  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

/* LOGO */
.logo {
  font-size: 20px;
  font-weight: bold;
  cursor: pointer;
  color: white;
}

/* LINKS */
.links {
  display: flex;
  gap: 20px;
}

.link {
  cursor: pointer;
  transition: 0.3s;
  position: relative;
  color: white;
}

.link:hover {
  color: #3b82f6;
}

.link::after {
  content: '';
  position: absolute;
  width: 0%;
  height: 2px;
  bottom: -3px;
  left: 0;
  background: #3b82f6;
  transition: 0.3s;
}

.link:hover::after {
  width: 100%;
}

/* ACTIVE LINK */
.link.active {
  color: #22c55e;
  font-weight: bold;
}
</style>
