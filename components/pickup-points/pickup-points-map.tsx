"use client"

import { useState } from "react"
import { mockPickupPoints } from "@/lib/mock-data"
import { Card, CardContent } from "@/components/ui/card"

export function PickupPointsMap() {
  const [selectedPoint, setSelectedPoint] = useState(null)

  // Filter out Florida pickup points
  const filteredPickupPoints = mockPickupPoints.filter((point) => point.state !== "FL")

  // Group pickup points by state for easier rendering
  const pointsByState = filteredPickupPoints.reduce((acc, point) => {
    if (!acc[point.state]) {
      acc[point.state] = []
    }
    acc[point.state].push(point)
    return acc
  }, {})

  // Map of state codes to approximate positions on the USA map
  const statePositions = {
    NY: { left: "82%", top: "35%" },
    TX: { left: "45%", top: "65%" },
    CA: { left: "15%", top: "45%" },
    IL: { left: "60%", top: "40%" },
    PA: { left: "78%", top: "38%" },
    AZ: { left: "25%", top: "55%" },
    WA: { left: "18%", top: "20%" },
    CO: { left: "35%", top: "45%" },
    GA: { left: "72%", top: "60%" },
    MA: { left: "85%", top: "30%" },
    MI: { left: "68%", top: "35%" },
    NC: { left: "75%", top: "52%" },
    TN: { left: "65%", top: "55%" },
    MO: { left: "55%", top: "48%" },
    MN: { left: "52%", top: "30%" },
    OR: { left: "15%", top: "30%" },
    NV: { left: "18%", top: "40%" },
    WI: { left: "58%", top: "32%" },
    MD: { left: "80%", top: "42%" },
    VA: { left: "77%", top: "48%" },
    UT: { left: "28%", top: "40%" },
    OK: { left: "48%", top: "55%" },
    KS: { left: "48%", top: "48%" },
    NM: { left: "32%", top: "55%" },
  }

  return (
    <Card>
      <CardContent className="p-0">
        <div className="relative h-[600px] w-full overflow-hidden">
          <div className="h-full w-full bg-[url('/usa-map.png')] bg-cover bg-center">
            {/* Render pickup points by state */}
            {Object.entries(pointsByState).map(([state, points]) => {
              const position = statePositions[state] || { left: "50%", top: "50%" }

              return points.map((point, index) => {
                // Adjust position slightly for multiple points in the same state
                const offsetLeft = Number.parseFloat(position.left) + index * 1.5
                const offsetTop = Number.parseFloat(position.top) + index * 1.5

                return (
                  <div
                    key={point.id}
                    className="absolute h-4 w-4 cursor-pointer rounded-full bg-blue-500 shadow-lg"
                    style={{
                      left: `${offsetLeft}%`,
                      top: `${offsetTop}%`,
                    }}
                    onClick={() => setSelectedPoint(point)}
                    title={point.name}
                  />
                )
              })
            })}
          </div>

          {selectedPoint && (
            <div className="absolute bottom-4 left-4 right-4 bg-background p-4 rounded-md shadow-md">
              <h3 className="font-medium">
                {selectedPoint.name} (#{selectedPoint.number})
              </h3>
              <p className="text-sm">{selectedPoint.address}</p>
              <p className="text-sm">Working Hours: {selectedPoint.workingHours}</p>
              <p className="text-sm">Peak Hours: {selectedPoint.peakHours}</p>

              <div className="mt-2">
                <h4 className="text-sm font-medium mb-1">Peak Hours Traffic</h4>
                <div className="h-16 flex items-end">
                  {selectedPoint.peakHoursData.map((value, index) => (
                    <div
                      key={index}
                      className="w-full bg-blue-500 dark:bg-blue-600 mx-0.5 rounded-t"
                      style={{ height: `${value}%` }}
                      title={`Hour ${index + 8}: ${value}%`}
                    />
                  ))}
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>8AM</span>
                  <span>12PM</span>
                  <span>4PM</span>
                  <span>8PM</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
