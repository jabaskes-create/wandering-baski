import { useMemo } from 'react'
import hero1 from '../assets/hero-1.jpg'

// To add more photos: drop them in src/assets/, import them here, and add to PHOTOS.
// One is picked at random on each page load.
const PHOTOS = [hero1]

export default function HeroPhoto() {
  const src = useMemo(() => PHOTOS[Math.floor(Math.random() * PHOTOS.length)], [])
  return (
    <div style={styles.wrapper}>
      <img src={src} alt="Wandering Baski" style={styles.img} />
    </div>
  )
}

const styles = {
  wrapper: {
    width: '100%',
    borderRadius: '18px',
    overflow: 'hidden',
    marginBottom: '1.25rem',
    aspectRatio: '16/7',
    background: '#e8e4de',
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center 30%',
    display: 'block',
  },
  placeholder: {
    width: '100%',
    borderRadius: '18px',
    marginBottom: '1.25rem',
    aspectRatio: '16/7',
    background: 'linear-gradient(135deg, #dbeafe 0%, #e0e7ff 100%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
  },
  icon: {
    fontSize: '2.5rem',
  },
  hint: {
    fontSize: '0.72rem',
    color: '#94a3b8',
    textAlign: 'center',
    padding: '0 1rem',
  },
}
