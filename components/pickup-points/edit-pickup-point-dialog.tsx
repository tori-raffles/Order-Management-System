"use client"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { usStates } from "@/lib/mock-data"

export function EditPickupPointDialog({ pickupPoint, open, onOpenChange }) {
  const [formData, setFormData] = useState({
    number: "",
    state: "",
    city: "",
    address: "",
    workingHours: "",
    peakHours: "",
  })

  useEffect(() => {
    if (pickupPoint) {
      setFormData({
        number: pickupPoint.number,
        state: pickupPoint.state,
        city: pickupPoint.city || "",
        address: pickupPoint.address,
        workingHours: pickupPoint.workingHours,
        peakHours: pickupPoint.peakHours,
      })
    }
  }, [pickupPoint])

  const handleSubmit = () => {
    // Handle the pickup point update
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Edit Pick-up Point</DialogTitle>
          <DialogDescription>Update pick-up point information.</DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="edit-number">Pick-up Point Number</Label>
            <Input
              id="edit-number"
              value={formData.number}
              onChange={(e) => setFormData({ ...formData, number: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-state">State</Label>
              <Select value={formData.state} onValueChange={(value) => setFormData({ ...formData, state: value })}>
                <SelectTrigger id="edit-state">
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  {usStates.map((state) => (
                    <SelectItem key={state.code} value={state.code}>
                      {state.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-city">City</Label>
              <Input
                id="edit-city"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-address">Address</Label>
            <Input
              id="edit-address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-workingHours">Working Hours</Label>
            <Select
              value={formData.workingHours}
              onValueChange={(value) => setFormData({ ...formData, workingHours: value })}
            >
              <SelectTrigger id="edit-workingHours">
                <SelectValue placeholder="Select working hours" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="8AM-8PM">8AM-8PM</SelectItem>
                <SelectItem value="10AM-10PM">10AM-10PM</SelectItem>
                <SelectItem value="24/7">Open 24 hours</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-peakHours">Peak Hours</Label>
            <Select
              value={formData.peakHours}
              onValueChange={(value) => setFormData({ ...formData, peakHours: value })}
            >
              <SelectTrigger id="edit-peakHours">
                <SelectValue placeholder="Select peak hours" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="8AM-10AM">8AM-10AM</SelectItem>
                <SelectItem value="12PM-2PM">12PM-2PM</SelectItem>
                <SelectItem value="5PM-7PM">5PM-7PM</SelectItem>
                <SelectItem value="7PM-9PM">7PM-9PM</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
