import { useLocation } from "react-router-dom"
import { useEffect, useRef, useState } from "react"

export const useNavigationHistory = () => {
  const location = useLocation()
  const historyRef = useRef([])
  const [index, setIndex] = useState(-1)

  useEffect(() => {
    const path = location.pathname + location.search

    const existingIndex = historyRef.current.indexOf(path)

    // 🔁 BACK / FORWARD navigation
    if (existingIndex !== -1) {
      setIndex(existingIndex)
      return
    }

    // ➕ NEW navigation
    historyRef.current = historyRef.current.slice(0, index + 1)
    historyRef.current.push(path)
    setIndex((i) => i + 1)
  }, [location])

  return {
    canGoBack: index > 0,
    canGoForward: index < historyRef.current.length - 1,
  }
}
