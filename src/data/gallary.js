// gallery.js
// media: "image" | "video"
// For videos: `img` is used as the poster/thumbnail, `src` is the video file.
//
// NOTE: the video `src` values below point to Google's public test-video bucket
// (storage.googleapis.com/gtv-videos-bucket) — these are real, playable,
// CORS-open .mp4 files, but they are generic stock/demo clips, NOT actual
// wedding footage (there's no free wedding-specific video CDN to pull from).
// Swap `src` for your own hosted wedding clips before going live:
//   - Local: drop files into `public/videos/` and use "/videos/yourfile.mp4"
//   - Hosted: use a direct .mp4 URL from Cloudinary, S3, Mux, Bunny, etc.

import g1 from '../assets/images/gallery/c3.webp'
import g2 from '../assets/images/gallery/c2.webp'
import g3 from '../assets/images/gallery/g2.webp'
import g6 from '../assets/images/gallery/c1.webp'
import g8 from '../assets/images/gallery/g4.jpg'
import g10 from '../assets/images/hero/g19.webp'
import g11 from '../assets/images/hero/g23.webp'
import g12 from '../assets/images/hero/g19.webp'
import g13 from '../assets/images/hero/hero1.webp'
import g14 from '../assets/images/hero/g22.webp'
import g27 from '../assets/images/gallery/g1.jpeg'
import g28 from '../assets/images/gallery/g2.jpeg'
import g29 from '../assets/images/gallery/g3.jpeg'
import g30 from '../assets/images/gallery/g4.jpeg'
import g31 from '../assets/images/gallery/g5.jpeg'
import g32 from '../assets/images/gallery/g22.jpeg'
import g33 from '../assets/images/gallery/g23.jpeg'
import g34 from '../assets/images/gallery/g24.jpeg'
import g35 from '../assets/images/gallery/g25.jpeg'
import g36 from '../assets/images/gallery/g26.jpeg'
import g37 from '../assets/images/gallery/g27.jpeg'
import g38 from '../assets/images/gallery/g28.jpeg'
import g39 from '../assets/images/gallery/g29.jpeg'
import g40 from '../assets/images/gallery/g30.jpeg'
import g41 from '../assets/images/gallery/g31.jpeg'
import g42 from '../assets/images/gallery/g32.jpeg'
import g43 from '../assets/images/gallery/g33.jpeg'
import g44 from '../assets/images/gallery/g34.jpeg'
import g45 from '../assets/images/gallery/g35.jpeg'
import g46 from '../assets/images/gallery/g36.jpeg'
import g47 from '../assets/images/gallery/g37.jpeg'

const galleryItems = [
  {
    id: 1,
    media: "image",
    title: "The Grand Hall",
    aspect: "aspect-[4/5]",
    img: g1,
    tag: "Architecture",
    year: "2026",
  },
  {
    id: 2,
    media: "image",
    title: "Ethereal Flora",
    aspect: "aspect-[3/4]",
    img: g2,
    tag: "Botanical",
    year: "2026",
  },
  {
    id: 3,
    media: "image",
    title: "Golden Hour Silhouette",
    aspect: "aspect-square",
    img: g3,
    tag: "Candid",
    year: "2026",
  },
  {
    id: 4,
    media: "image",
    title: "Starlit Aisle",
    aspect: "aspect-[3/4]",
    img: g6,
    tag: "Lighting",
    year: "2026",
  },
  {
    id: 5,
    media: "image",
    title: "Table for Two",
    aspect: "aspect-square",
    img: g8,
    tag: "Design",
    year: "2026",
  },
  {
    id: 6,
    media: "image",
    title: "Elegant Couple Portrait",
    aspect: "aspect-[4/5]",
    img: g10,
    tag: "Portrait",
    year: "2026",
  },
  {
    id: 7,
    media: "image",
    title: "Romantic Moments",
    aspect: "aspect-[3/4]",
    img: g11,
    tag: "Couple",
    year: "2026",
  },
  {
    id: 8,
    media: "image",
    title: "Timeless Memories",
    aspect: "aspect-square",
    img: g12,
    tag: "Wedding",
    year: "2026",
  },
  {
    id: 9,
    media: "image",
    title: "Wedding Celebration",
    aspect: "aspect-[4/5]",
    img: g13,
    tag: "Celebration",
    year: "2026",
  },
  {
    id: 10,
    media: "image",
    title: "Luxury Venue",
    aspect: "aspect-[3/4]",
    img: g14,
    tag: "Venue",
    year: "2026",
  },
  {
    id: 11,
    media: "image",
    title: "Candid Laughter",
    aspect: "aspect-[3/4]",
    img: g27,
    tag: "Candid",
    year: "2026",
  },
  {
    id: 12,
    media: "image",
    title: "The Vow Exchange",
    aspect: "aspect-[4/5]",
    img: g28,
    tag: "Ceremony",
    year: "2026",
  },
  {
    id: 13,
    media: "image",
    title: "Dance Floor Energy",
    aspect: "aspect-square",
    img: g29,
    tag: "Reception",
    year: "2026",
  },
  {
    id: 14,
    media: "image",
    title: "Rings & Details",
    aspect: "aspect-[2/3]",
    img: g30,
    tag: "Texture",
    year: "2026",
  },
  {
    id: 15,
    media: "image",
    title: "Sunset Portraits",
    aspect: "aspect-[3/4]",
    img: g31,
    tag: "Portrait",
    year: "2026",
  },
  {
    id: 16,
    media: "image",
    title: "Toast to Forever",
    aspect: "aspect-[4/5]",
    img: g32,
    tag: "Celebration",
    year: "2026",
  },
  {
    id: 17,
    media: "image",
    title: "The Getting Ready",
    aspect: "aspect-square",
    img: g33,
    tag: "Candid",
    year: "2026",
  },
  {
    id: 18,
    media: "image",
    title: "Aisle Walk",
    aspect: "aspect-[3/4]",
    img: g34,
    tag: "Ceremony",
    year: "2026",
  },
  {
    id: 19,
    media: "image",
    title: "Family Gathered",
    aspect: "aspect-[4/5]",
    img: g35,
    tag: "Moments",
    year: "2026",
  },
  {
    id: 20,
    media: "image",
    title: "Backlit Embrace",
    aspect: "aspect-[3/4]",
    img: g46,
    tag: "Couple",
    year: "2026",
  },
  {
    id: 21,
    media: "image",
    title: "The Cake Cutting",
    aspect: "aspect-square",
    img: g36,
    tag: "Reception",
    year: "2026",
  },
  {
    id: 22,
    media: "image",
    title: "Evening Glow",
    aspect: "aspect-[3/4]",
    img: g37,
    tag: "Lighting",
    year: "2026",
  },
  {
    id: 23,
    media: "image",
    title: "First Look",
    aspect: "aspect-[4/5]",
    img: g44,
    tag: "Portrait",
    year: "2026",
  },
  {
    id: 24,
    media: "image",
    title: "Bouquet Toss",
    aspect: "aspect-[4/5]",
    img: g38,
    tag: "Reception",
    year: "2026",
  },
  {
    id: 25,
    media: "image",
    title: "The Send-Off",
    aspect: "aspect-[3/4]",
    img: g39,
    tag: "Celebration",
    year: "2026",
  },
  {
    id: 26,
    media: "image",
    title: "Quiet Reflections",
    aspect: "aspect-square",
    img: g40,
    tag: "Candid",
    year: "2026",
  },
  {
    id: 27,
    media: "image",
    title: "The Last Light",
    aspect: "aspect-[2/3]",
    img: g47,
    tag: "Lighting",
    year: "2026",
  },
  {
    id: 28,
    media: "image",
    title: "The Guest Table",
    aspect: "aspect-[2/3]",
    img: g41,
    tag: "Design",
    year: "2026",
  },
  {
    id: 29,
    media: "image",
    title: "Hand in Hand",
    aspect: "aspect-[4/5]",
    img: g42,
    tag: "Couple",
    year: "2026",
  },
  {
    id: 30,
    media: "image",
    title: "Golden Confetti",
    aspect: "aspect-square",
    img: g45,
    tag: "Celebration",
    year: "2026",
  },
  {
    id: 31,
    media: "image",
    title: "The Final Dance",
    aspect: "aspect-[3/4]",
    img: g43,
    tag: "Love",
    year: "2026",
  },
];

// Fisher-Yates shuffle: returns a new array in random order
const shuffle = (arr) => {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Order changes on every page load/refresh
export default shuffle(galleryItems);