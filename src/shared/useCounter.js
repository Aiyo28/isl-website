import { useState, useEffect, useRef } from 'react'

export function useCounter(target, duration = 2000) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const num = parseInt(target, 10)
          if (isNaN(num)) {
            setCount(target)
            return
          }
          const steps = 60
          const increment = num / steps
          let current = 0
          const interval = setInterval(() => {
            current += increment
            if (current >= num) {
              setCount(num)
              clearInterval(interval)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return { count, ref }
}
