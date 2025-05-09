"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Edit } from "lucide-react"
import { mockPickupPoints } from "@/lib/mock-data"
import { EditPickupPointDialog } from "@/components/pickup-points/edit-pickup-point-dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function PickupPointsList() {
  const [editingPoint, setEditingPoint] = useState(null)

  // Filter out Florida pickup points
  const filteredPickupPoints = mockPickupPoints.filter((point) => point.state !== "FL")

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>State</TableHead>
            <TableHead>Address</TableHead>
            <TableHead>Working Hours</TableHead>
            <TableHead>Peak Hours</TableHead>
            <TableHead className="w-[60px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredPickupPoints.map((point) => (
            <TableRow key={point.id} className="hover:bg-muted/50">
              <TableCell className="font-medium">#{point.number}</TableCell>
              <TableCell>{point.name}</TableCell>
              <TableCell>{point.state}</TableCell>
              <TableCell>{point.address}</TableCell>
              <TableCell>{point.workingHours}</TableCell>
              <TableCell>{point.peakHours}</TableCell>
              <TableCell>
                <Button variant="ghost" size="icon" onClick={() => setEditingPoint(point)}>
                  <Edit className="h-4 w-4" />
                  <span className="sr-only">Edit</span>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {editingPoint && (
        <EditPickupPointDialog
          pickupPoint={editingPoint}
          open={!!editingPoint}
          onOpenChange={(open) => !open && setEditingPoint(null)}
        />
      )}
    </div>
  )
}
