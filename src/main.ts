import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useBookingStore } from './stores/bookingStore'

const app = createApp(App)

const pinia = createPinia()

app.use(pinia)

const bookingStore = useBookingStore()
bookingStore.loadBookings()

// other plugins
app.use(router)

app.mount('#app')
