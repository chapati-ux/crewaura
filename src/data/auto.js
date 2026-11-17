import h1 from '../assets/images/hero/hero1.webp'
import h2 from '../assets/images/hero/g23.webp'
import h3 from '../assets/images/hero/g28.jpeg'
import h4 from '../assets/images/hero/g19.webp'
import h5 from '../assets/images/hero/g35.jpeg'
import h6 from '../assets/images/hero/g29.jpeg'
import h7 from '../assets/images/hero/g30.jpeg'

export const SLIDES = [
  {
    id: 'wedding-story',
    image: h1,
    eyebrow: 'Wedding Stories',
    title: 'Where Love Becomes a Lifetime Promise',
    subtitle: 'From the first glance to the final dance, every moment is beautifully yours.',
  },
  {
    id: 'forever-begins',
    image: h2,
    eyebrow: 'Forever Begins',
    title: 'Celebrating the Journey of Two Hearts',
    subtitle: 'Crafting timeless moments, heartfelt vows, and unforgettable celebrations.',
  },
  {
    id: 'couple-moments',
    image: h3,
    eyebrow: 'Just Married',
    title: 'Two Souls, One Beautiful Celebration',
    subtitle: 'Capturing the quiet glances, shared smiles, and joy that make your day unforgettable.',
  },
  {
    id: 'love-story',
    image: h4,
    eyebrow: 'Together Forever',
    title: 'Every Love Story Deserves a Beautiful Beginning',
    subtitle: 'Creating magical weddings filled with love, joy, and cherished memories.',
  },
  {
    id: 'happily-ever-after',
    image: h5,
    eyebrow: 'Happily Ever After',
    title: 'A Promise Made, A Memory Kept Forever',
    subtitle: 'Every embrace, every vow, and every smile preserved in timeless elegance.',
  },
  {
    id: 'royal-venue',
    image: h6,
    eyebrow: 'Royal Venues',
    title: 'Wed Like Royalty in the Palaces',
    subtitle: 'Step into a world of heritage, grandeur, and regal charm for your big day.',
  },
  {
    id: 'outdoor-venue',
    image: h7,
    eyebrow: 'Open-Air Celebrations',
    title: 'Under the Open Sky, Surrounded by Blooms',
    subtitle: 'Graceful outdoor setups with fresh florals, elegant seating, and endless natural beauty.',
  },
]

export const getSlideById = (id) => SLIDES.find((s) => s.id === id)