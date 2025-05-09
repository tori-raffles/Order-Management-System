"use client"

import { useEffect, useRef, useState } from "react"

export function DeliveryTimeChart() {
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
          type: "bar",
          data: {
            labels: ["Florida", "Alaska", "Texas", "Montana", "Ohio", "California", "New York"],
            datasets: [
              {
                label: "Average Delivery Time (Days)",
                data: [2.3, 4.7, 2.8, 3.5, 2.1, 2.6, 1.9],
                backgroundColor: "rgba(205, 255, 58, 0.7)",
                borderColor: "rgba(205, 255, 58, 1)",
                borderWidth: 1,
              },
            ],
          },
          options: {
            responsive: true,
            plugins: {
              legend: {
                position: "top",
              },
              title: {
                display: false,
              },
            },
            scales: {
              y: {
                beginAtZero: true,
                title: {
                  display: true,
                  text: "Days",
                },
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
