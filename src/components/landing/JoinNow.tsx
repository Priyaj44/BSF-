"use client"
import { useState, useEffect } from "react"


export default function FitnessLanding() {
  const [candidateCount, setCandidateCount] = useState(0)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCandidateCount((prev) => {
        if (prev < 100) {
          return prev + 1
        }
        return prev
      })
    }, 100)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    
  
        <div className="absolute left-16 bottom-20 h-0.5 animate-slide-in-left ">
          <div className="bg-gray-50 backdrop-blur-sm rounded-lg p-4 shadow-lg max-w-xs border border-gray-200 hover-lift">
            <button className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-medium mb-2 w-full interactive-button transition-colors duration-200">
              Click here to join Challenge
            </button>
            <div className="text-sm text-gray-700">
              <span className="text-2xl font-semibold text-teal-600 animate-pulse-custom">{candidateCount}+</span>
              <span className="ml-1">candidates have already registered</span>
            </div>
          </div>
        </div>
       
  )}