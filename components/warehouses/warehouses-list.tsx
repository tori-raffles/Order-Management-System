"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Edit } from "lucide-react"
import { mockWarehouses } from "@/lib/mock-data"
import { EditWarehouseDialog } from "@/components/warehouses/edit-warehouse-dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function WarehousesList() {
  const [editingWarehouse, setEditingWarehouse] = useState(null)

  // Filter out Florida warehouse
  const filteredWarehouses = mockWarehouses.filter((warehouse) => warehouse.state !== "FL")

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>State</TableHead>
            <TableHead>Address</TableHead>
            <TableHead>Working Hours</TableHead>
            <TableHead className="w-[60px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredWarehouses.map((warehouse) => (
            <TableRow key={warehouse.id} className="hover:bg-muted/50">
              <TableCell className="font-medium">#{warehouse.number}</TableCell>
              <TableCell>{warehouse.state}</TableCell>
              <TableCell>{warehouse.address}</TableCell>
              <TableCell>{warehouse.workingHours}</TableCell>
              <TableCell>
                <Button variant="ghost" size="icon" onClick={() => setEditingWarehouse(warehouse)}>
                  <Edit className="h-4 w-4" />
                  <span className="sr-only">Edit</span>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {editingWarehouse && (
        <EditWarehouseDialog
          warehouse={editingWarehouse}
          open={!!editingWarehouse}
          onOpenChange={(open) => !open && setEditingWarehouse(null)}
        />
      )}
    </div>
  )
}
