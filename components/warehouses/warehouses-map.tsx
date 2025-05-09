"use client"

import { useState } from "react"
import { mockWarehouses } from "@/lib/mock-data"
import { Card, CardContent } from "@/components/ui/card"

export function WarehousesMap() {
  const [selectedWarehouse, setSelectedWarehouse] = useState(null)

  // Filter out Florida warehouse
  const filteredWarehouses = mockWarehouses.filter((warehouse) => warehouse.state !== "FL")

  return (
    <Card>
      <CardContent className="p-0">
        <div className="relative h-[600px] w-full overflow-hidden">
          <div className="h-full w-full bg-[url('/usa-map.png')] bg-cover bg-center">
            {/* Alaska Warehouse */}
            <div
              className="absolute left-[15%] top-[15%] h-6 w-6 cursor-pointer rounded-full bg-red-500 flex items-center justify-center text-white text-xs font-bold shadow-lg"
              onClick={() => setSelectedWarehouse(mockWarehouses[1])}
              title={mockWarehouses[1].address}
            >
              AK
            </div>

            {/* Texas Warehouse */}
            <div
              className="absolute left-[45%] top-[65%] h-6 w-6 cursor-pointer rounded-full bg-red-500 flex items-center justify-center text-white text-xs font-bold shadow-lg"
              onClick={() => setSelectedWarehouse(mockWarehouses[2])}
              title={mockWarehouses[2].address}
            >
              TX
            </div>

            {/* Montana Warehouse */}
            <div
              className="absolute left-[30%] top-[25%] h-6 w-6 cursor-pointer rounded-full bg-red-500 flex items-center justify-center text-white text-xs font-bold shadow-lg"
              onClick={() => setSelectedWarehouse(mockWarehouses[3])}
              title={mockWarehouses[3].address}
            >
              MT
            </div>

            {/* Ohio Warehouse */}
            <div
              className="absolute left-[70%] top-[40%] h-6 w-6 cursor-pointer rounded-full bg-red-500 flex items-center justify-center text-white text-xs font-bold shadow-lg"
              onClick={() => setSelectedWarehouse(mockWarehouses[4])}
              title={mockWarehouses[4].address}
            >
              OH
            </div>
          </div>

          {selectedWarehouse && (
            <div className="absolute bottom-4 left-4 right-4 bg-background p-4 rounded-md shadow-md">
              <h3 className="font-medium">Warehouse #{selectedWarehouse.number}</h3>
              <p className="text-sm">{selectedWarehouse.address}</p>
              <p className="text-sm">Working Hours: {selectedWarehouse.workingHours}</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
