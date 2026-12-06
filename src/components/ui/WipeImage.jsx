import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

export default function WipeImage({ className = '', delay = 0, ...imageProps }) {
  const imageRef = useRef(null)
  const [isRevealed, setIsRevealed] = useState(
    () => typeof window === 'undefined' || !('IntersectionObserver' in window)
  )

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true)
          observer.disconnect()
        }
      },
      { rootMargin: '100px 0px', threshold: 0.01 }
    )

    if (imageRef.current) observer.observe(imageRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <motion.img
      ref={imageRef}
      {...imageProps}
      className={className}
      initial={{ clipPath: 'inset(0 100% 0 0)', scale: 1.06 }}
      animate={
        isRevealed
          ? { clipPath: 'inset(0 0% 0 0)', scale: 1 }
          : { clipPath: 'inset(0 100% 0 0)', scale: 1.06 }
      }
      transition={{ duration: 1, delay, ease: EASE }}
    />
  )
}
