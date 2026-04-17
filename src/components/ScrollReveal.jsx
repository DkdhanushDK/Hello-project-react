import { useReveal } from '../hooks/useReveal'

export default function ScrollReveal({ children, className = '' }) {
  const { ref, visible } = useReveal({ once: true })

  return (
    <div ref={ref} className={`reveal ${visible ? 'reveal--visible' : ''} ${className}`}>
      {children}
    </div>
  )
}
