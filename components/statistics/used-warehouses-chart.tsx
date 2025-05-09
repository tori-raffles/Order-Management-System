"use client"

import { useEffect, useRef, useState } from "react"

export function UsedWarehousesChart() {
  const chartRef = useRef(null)
  const [loading, setLoading] = useState(true)
  const [chartInitialized, setChartInitialized] = useState(false)

  useEffect(() => {
    let chartInstance = null

    const initChart = async () => {
      if (!chartRef.current) {
        return
      }

      try {
        // Import Chart.js and all required components
        const Chart = await import("chart.js/auto")

        // Get the canvas context
        const ctx = chartRef.current.getContext("2d")
        if (!ctx) {
          console.error("Could not get canvas context")
          setLoading(false)
          return
        }

        // Create the chart instance
        chartInstance = new Chart.default(ctx, {
          type: "bar",
          data: {
            labels: ["Florida #1", "Texas #3", "Ohio #5", "Montana #2", "Alaska #4"],
            datasets: [
              {
                label: "Number of Orders",
                data: [210, 185, 160, 120, 95],
                backgroundColor: "rgba(255, 159, 64, 0.7)",
                borderColor: "rgba(255, 159, 64, 1)",
                borderWidth: 1,
              },
            ],
          },
          options: {
            indexAxis: "y",
            responsive: true,
            plugins: {
              legend: {
                position: "top",
              },
              title: {
                display: false,
              },
            },
          },
        })

        setChartInitialized(true)
        setLoading(false)
      } catch (error) {
        console.error("Error initializing chart:", error)
        setLoading(false)
      }
    }

    // Only initialize the chart after the component has mounted and the canvas is in the DOM
    const timer = setTimeout(() => {
      initChart()
    }, 100)

    // Cleanup function
    return () => {
      clearTimeout(timer)
      if (chartInstance) {
        chartInstance.destroy()
      }
    }
  }, [])

  return (
    <div className="h-[300px] w-full flex items-center justify-center">
      {loading && <div className="text-sm text-muted-foreground absolute">Loading chart...</div>}
      <canvas ref={chartRef} className={loading && !chartInitialized ? "opacity-0" : "opacity-100"} />
    </div>
  )
}
