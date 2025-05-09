"use client"

import { useState, useEffect } from "react"

export function OrderDensityMap() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading the map
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="relative h-[400px] w-full overflow-hidden rounded-md bg-muted">
      {loading ? (
        <div className="flex h-full items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      ) : (
        <div className="h-full w-full bg-[url('/usa-map.png')] bg-cover bg-center relative">
          {/* Heatmap overlay - simulated with gradient circles */}
          <div className="absolute left-[78%] top-[70%] h-24 w-24 rounded-full bg-red-500/30 blur-xl"></div>
          <div className="absolute left-[82%] top-[35%] h-32 w-32 rounded-full bg-red-500/40 blur-xl"></div>
          <div className="absolute left-[45%] top-[65%] h-28 w-28 rounded-full bg-red-500/35 blur-xl"></div>
          <div className="absolute left-[15%] top-[45%] h-36 w-36 rounded-full bg-red-500/30 blur-xl"></div>
          <div className="absolute left-[60%] top-[40%] h-20 w-20 rounded-full bg-red-500/25 blur-xl"></div>
          <div className="absolute left-[70%] top-[55%] h-16 w-16 rounded-full bg-red-500/20 blur-xl"></div>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-sm text-background bg-foreground/80 p-2 rounded">Order density heatmap across USA</div>
          </div>
        </div>
      )}
    </div>
  )
}
