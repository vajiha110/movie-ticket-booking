import { defineStore } from 'pinia'

export const useBookingStore = defineStore('booking', {
  state: () => ({
    bookings: [] as {
      movieId: number
      time: string
      seats: string[]
    }[],
  }),

  actions: {
    bookSeats(movieId: number, time: string, seats: string[]) {
      const booking = {
        movieId,
        time,
        seats,
      }

      this.bookings.push(booking)

      localStorage.setItem('bookings', JSON.stringify(this.bookings))
    },

    cancelBooking(index: number) {
      this.bookings.splice(index, 1)

      // update localStorage
      localStorage.setItem('bookings', JSON.stringify(this.bookings))
    },

    loadBookings() {
      const data = localStorage.getItem('bookings')
      if (data) {
        this.bookings = JSON.parse(data)
      }
    },
  },

  getters: {
    getBookedSeats: (state) => {
      return (movieId: number, time: string) => {
        return state.bookings
          .filter((b) => b.movieId === movieId && b.time === time)
          .flatMap((b) => b.seats)
      }
    },
  },
})
