import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [pos, setPos]         = useState({ x: 0, y: 0 })
  const [trail, setTrail]     = useState({ x: 0, y: 0 })
  const [isHover, setIsHover] = useState(false)
  const [isClick, setIsClick] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
      setVisible(true)
    }
    const down  = () => setIsClick(true)
    const up    = () => setIsClick(false)
    const leave = () => setVisible(false)
    const enter = () => setVisible(true)

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    document.addEventListener('mouseleave', leave)
    document.addEventListener('mouseenter', enter)

    // Detect hoverable elements
    const addHover = () => setIsHover(true)
    const removeHover = () => setIsHover(false)
    const hoverEls = document.querySelectorAll('a, button, [role="button"], input, textarea, select, .cursor-pointer')
    hoverEls.forEach(el => {
      el.addEventListener('mouseenter', addHover)
      el.addEventListener('mouseleave', removeHover)
    })

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      document.removeEventListener('mouseleave', leave)
      document.removeEventListener('mouseenter', enter)
      hoverEls.forEach(el => {
        el.removeEventListener('mouseenter', addHover)
        el.removeEventListener('mouseleave', removeHover)
      })
    }
  }, [])

  // Smooth trail
  useEffect(() => {
    let frame
    const animate = () => {
      setTrail(prev => ({
        x: prev.x + (pos.x - prev.x) * 0.12,
        y: prev.y + (pos.y - prev.y) * 0.12,
      }))
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [pos])

  if (!visible) return null

  const ringSize = isHover ? 44 : 32

  return (
    <>
      {/* Dot */}
      <motion.div
        className="custom-cursor w-3 h-3 rounded-full bg-white"
        style={{ left: pos.x - 6, top: pos.y - 6 }}
        animate={{ scale: isClick ? 0.6 : 1, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.1 }}
      />
      {/* Ring */}
      <div
        className="custom-cursor rounded-full"
        style={{
          left:        trail.x - ringSize / 2,
          top:         trail.y - ringSize / 2,
          width:       ringSize,
          height:      ringSize,
          background:  isHover ? 'rgba(139,92,246,0.12)' : 'transparent',
          border:      `1px solid ${isHover ? 'rgba(139,92,246,0.6)' : 'rgba(255,255,255,0.25)'}`,
          transition:  'width 0.15s, height 0.15s, border-color 0.2s, background 0.2s',
        }}
      />
    </>
  )
}
