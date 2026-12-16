import { useState, useEffect, useRef } from 'react'

export function useTypingEffect(words, { typeSpeed = 80, deleteSpeed = 50, pauseDelay = 2000 } = {}) {
  const [displayText, setDisplayText] = useState('')
  const [wordIndex, setWordIndex]     = useState(0)
  const [isDeleting, setIsDeleting]   = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    if (!words || words.length === 0) return

    const currentWord = words[wordIndex % words.length]

    const tick = () => {
      if (isDeleting) {
        setDisplayText(prev => prev.slice(0, -1))
        if (displayText.length === 1) {
          setIsDeleting(false)
          setWordIndex(prev => (prev + 1) % words.length)
        }
      } else {
        setDisplayText(currentWord.slice(0, displayText.length + 1))
        if (displayText === currentWord) {
          timerRef.current = setTimeout(() => setIsDeleting(true), pauseDelay)
          return
        }
      }
    }

    timerRef.current = setTimeout(tick, isDeleting ? deleteSpeed : typeSpeed)
    return () => clearTimeout(timerRef.current)
  }, [displayText, isDeleting, wordIndex, words, typeSpeed, deleteSpeed, pauseDelay])

  return displayText
}
