"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export function OrderMap({ order }) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading the map
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="relative h-[300px] w-full overflow-hidden rounded-md bg-muted">
      {loading ? (
        <div className="flex h-full items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      ) : (
        <div className="relative h-full w-full">
          <Image src="/tracking-map.png" alt="Live tracking map for order" fill className="object-cover" />
          <div className="absolute bottom-4 right-4 bg-background/80 p-2 rounded-md text-xs">
            <p>Live tracking for order #{order.id}</p>
            <p className="text-muted-foreground">Last updated: Just now</p>
          </div>
        </div>
      )}
    </div>
  )
}
