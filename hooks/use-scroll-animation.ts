"use client"

import { useEffect, useRef, useState, type RefObject } from "react"

interface UseScrollAnimationOptions {
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
}

export function useScrollAnimation<T extends HTMLElement = HTMLDivElement>(
  options: UseScrollAnimationOptions = {}
): [RefObject<T | null>, boolean] {
  const { threshold = 0.1, rootMargin = "0px 0px -50px 0px", triggerOnce = true } = options
  const ref = useRef<T>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (triggerOnce) {
            observer.unobserve(element)
          }
        } else if (!triggerOnce) {
          setIsVisible(false)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)

    return () => {
      observer.unobserve(element)
    }
  }, [threshold, rootMargin, triggerOnce])

  return [ref, isVisible]
}

export function useStaggeredAnimation<T extends HTMLElement = HTMLDivElement>(
  itemCount: number,
  options: UseScrollAnimationOptions = {}
): [RefObject<T | null>, boolean, number] {
  const [ref, isVisible] = useScrollAnimation<T>(options)
  const [visibleCount, setVisibleCount] = useState(0)

  useEffect(() => {
    if (isVisible && visibleCount < itemCount) {
      const timer = setInterval(() => {
        setVisibleCount((prev) => {
          if (prev >= itemCount) {
            clearInterval(timer)
            return prev
          }
          return prev + 1
        })
      }, 100)

      return () => clearInterval(timer)
    }
  }, [isVisible, itemCount, visibleCount])

  return [ref, isVisible, visibleCount]
}
