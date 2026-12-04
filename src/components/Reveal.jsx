import { useEffect, useRef, useState } from 'react'

// fades an element in the first time it scrolls into view
export default function Reveal({ as: Tag = 'div', d = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setShown(true)
        io.disconnect()
      }
    }, { threshold: 0.12 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`rv${shown ? ' shown' : ''} ${className}`.trim()} style={{ '--d': d + 's' }} {...rest}>
      {children}
    </Tag>
  )
}
