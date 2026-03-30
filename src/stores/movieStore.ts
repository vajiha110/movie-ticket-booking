import { defineStore } from 'pinia'

// import images
import avengers from '../assets/The_Avengers.jpg'
import batman from '../assets/batman.jpg'
import spiderman from '../assets/spiderman.webp'
import interstellar from '../assets/interstellar.jpg'
import inception from '../assets/inception.jpg'
import titanic from '../assets/titanic.jpg'
import joker from '../assets/joker.jpg'
import avatar from '../assets/avatar.jpeg'
import doctorStrange from '../assets/doctorStrange.jpg'
import blackPanther from '../assets/blackPanther.jpg'
import ironman from '../assets/ironman.jpg'
import thor from '../assets/thor.jpg'
import hulk from '../assets/hulk.jpg'
import captainAmerica from '../assets/captainAmerica.jpg'
import fastFurious from '../assets/fastFurious.jpg'
import johnWick from '../assets/johnWick.jpg'
import matrix from '../assets/matrix.jpg'
import harryPotter from '../assets/harryPotter.jpg'
import darkKnight from '../assets/darkKnight.jpg'
import frozen from '../assets/frozen.jpg'

export const useMovieStore = defineStore('movie', {
  state: () => ({
    movies: [
      {
        id: 1,
        title: 'Avengers',
        image: avengers,
        description: 'Earth’s mightiest heroes unite.',
        timings: ['10:00 AM', '1:00 PM', '4:00 PM', '7:00 PM'],
      },
      {
        id: 2,
        title: 'Batman',
        image: batman,
        description: 'Dark knight rises in Gotham.',
        timings: ['11:00 AM', '2:00 PM', '6:00 PM'],
      },
      {
        id: 3,
        title: 'Spiderman',
        image: spiderman,
        description: 'Friendly neighborhood hero.',
        timings: ['9:00 AM', '12:00 PM', '5:00 PM'],
      },
      {
        id: 4,
        title: 'Interstellar',
        image: interstellar,
        description:
          'Explorers travel through a wormhole to save humanity, facing time, space, and emotional challenges.',
        timings: ['9:00 AM', '12:00 PM', '5:00 PM'],
      },
      {
        id: 5,
        title: 'Inception',
        image: inception,
        description: 'A mind-bending journey through dreams.',
        timings: ['10:15 AM', '1:15 PM', '4:15 PM', '7:45 PM'],
      },
      {
        id: 6,
        title: 'Titanic',
        image: titanic,
        description: 'A timeless love story on a doomed ship.',
        timings: ['9:30 AM', '12:30 PM', '3:30 PM', '6:30 PM'],
      },
      {
        id: 7,
        title: 'Joker',
        image: joker,
        description: 'The origin story of Gotham’s infamous villain.',
        timings: ['11:30 AM', '2:30 PM', '5:30 PM', '8:30 PM'],
      },
      {
        id: 8,
        title: 'Avatar',
        image: avatar,
        description: 'A visually stunning journey to Pandora.',
        timings: ['10:00 AM', '1:00 PM', '4:00 PM', '7:00 PM'],
      },
      {
        id: 9,
        title: 'Doctor Strange',
        image: doctorStrange,
        description: 'A surgeon becomes a master of mystic arts.',
        timings: ['11:00 AM', '2:00 PM', '5:00 PM', '8:00 PM'],
      },
      {
        id: 10,
        title: 'Black Panther',
        image: blackPanther,
        description: 'The king of Wakanda rises to protect his nation.',
        timings: ['10:45 AM', '1:45 PM', '4:45 PM', '7:45 PM'],
      },
      {
        id: 11,
        title: 'Iron Man',
        image: ironman,
        description: 'A genius builds a suit to become a hero.',
        timings: ['9:45 AM', '12:45 PM', '3:45 PM', '6:45 PM'],
      },
      {
        id: 12,
        title: 'Thor',
        image: thor,
        description: 'The god of thunder fights for Asgard.',
        timings: ['10:30 AM', '1:30 PM', '4:30 PM', '7:30 PM'],
      },
      {
        id: 13,
        title: 'Hulk',
        image: hulk,
        description: 'A scientist transforms into a powerful beast.',
        timings: ['11:15 AM', '2:15 PM', '5:15 PM', '8:15 PM'],
      },
      {
        id: 14,
        title: 'Captain America',
        image: captainAmerica,
        description: 'A super soldier fights for justice.',
        timings: ['9:30 AM', '12:30 PM', '3:30 PM', '6:30 PM'],
      },
      {
        id: 15,
        title: 'Fast & Furious',
        image: fastFurious,
        description: 'High-speed action and thrilling car chases.',
        timings: ['10:00 AM', '1:00 PM', '4:00 PM', '9:00 PM'],
      },
      {
        id: 16,
        title: 'John Wick',
        image: johnWick,
        description: 'A legendary assassin seeks revenge.',
        timings: ['11:00 AM', '2:00 PM', '5:00 PM', '8:30 PM'],
      },
      {
        id: 17,
        title: 'The Matrix',
        image: matrix,
        description: 'Reality is not what it seems.',
        timings: ['10:15 AM', '1:15 PM', '4:15 PM', '7:15 PM'],
      },
      {
        id: 18,
        title: 'Harry Potter',
        image: harryPotter,
        description: 'A young wizard discovers his destiny.',
        timings: ['9:00 AM', '12:00 PM', '3:00 PM', '6:00 PM'],
      },
      {
        id: 19,
        title: 'The Dark Knight',
        image: darkKnight,
        description: 'Batman faces his greatest enemy, Joker.',
        timings: ['10:30 AM', '1:30 PM', '4:30 PM', '8:30 PM'],
      },
      {
        id: 20,
        title: 'Frozen',
        image: frozen,
        description: 'A magical journey of sisterhood and courage.',
        timings: ['9:30 AM', '12:30 PM', '3:30 PM', '6:30 PM'],
      },
    ],
  }),
})
