"use client"

import { useEffect, useRef, useState } from "react"

export function FrequentPickupPointsChart() {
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
            labels: [
              "#103 - NYC Downtown",
              "#109 - Chicago Loop",
              "#105 - Austin Hub",
              "#107 - LA Westside",
              "#110 - Philly Center",
            ],
            datasets: [
              {
                label: "Number of Orders",
                data: [145, 132, 118, 105, 98],
                backgroundColor: "rgba(153, 102, 255, 0.7)",
                borderColor: "rgba(153, 102, 255, 1)",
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
