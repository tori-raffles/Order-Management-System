"use client"

import { useEffect, useRef, useState } from "react"

export function OrderStatusChart() {
  const chartRef = useRef(null)
  const chartInstanceRef = useRef(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const initChart = async () => {
      try {
        // Wait for the DOM to be ready
        if (!chartRef.current) {
          if (isMounted) setLoading(false)
          return
        }

        // Import Chart.js
        const Chart = await import("chart.js/auto")

        // Check if component is still mounted
        if (!isMounted || !chartRef.current) return

        // Get canvas context
        const ctx = chartRef.current.getContext("2d")
        if (!ctx) {
          console.error("Could not get canvas context")
          if (isMounted) setLoading(false)
          return
        }

        // Create chart instance
        chartInstanceRef.current = new Chart.default(ctx, {
          type: "doughnut",
          data: {
            labels: [
              "Order Created",
              "Processing",
              "On the Way",
              "Out for Delivery",
              "Arrived to pick-up point",
              "Delivered",
            ],
            datasets: [
              {
                data: [15, 22, 30, 18, 10, 45],
                backgroundColor: [
                  "rgba(54, 162, 235, 0.7)",
                  "rgba(153, 102, 255, 0.7)",
                  "rgba(255, 206, 86, 0.7)",
                  "rgba(255, 159, 64, 0.7)",
                  "rgba(75, 192, 192, 0.7)",
                  "rgba(76, 175, 80, 0.7)",
                ],
                borderColor: [
                  "rgba(54, 162, 235, 1)",
                  "rgba(153, 102, 255, 1)",
                  "rgba(255, 206, 86, 1)",
                  "rgba(255, 159, 64, 1)",
                  "rgba(75, 192, 192, 1)",
                  "rgba(76, 175, 80, 1)",
                ],
                borderWidth: 1,
              },
            ],
          },
          options: {
            responsive: true,
            plugins: {
              legend: {
                position: "right",
              },
            },
          },
        })

        if (isMounted) setLoading(false)
      } catch (error) {
        console.error("Error initializing chart:", error)
        if (isMounted) setLoading(false)
      }
    }

    // Initialize chart with a delay to ensure DOM is ready
    const timer = setTimeout(() => {
      initChart()
    }, 300)

    // Cleanup function
    return () => {
      isMounted = false
      clearTimeout(timer)

      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy()
        chartInstanceRef.current = null
      }
    }
  }, [])

  return (
    <div className="h-[300px] w-full flex items-center justify-center">
      {loading && <div className="text-sm text-muted-foreground absolute">Loading chart...</div>}
      <canvas ref={chartRef} />
    </div>
  )
}
