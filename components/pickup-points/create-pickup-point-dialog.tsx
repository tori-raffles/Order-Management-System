"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { usStates } from "@/lib/mock-data"

export function CreatePickupPointDialog({ children }) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    number: "",
    state: "",
    city: "",
    address: "",
    workingHours: "8AM-8PM",
    peakHours: "5PM-7PM",
  })

  const handleSubmit = () => {
    // Handle the pickup point creation
    setOpen(false)
    // Reset form
    setFormData({
      number: "",
      state: "",
      city: "",
      address: "",
      workingHours: "8AM-8PM",
      peakHours: "5PM-7PM",
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create New Pick-up Point</DialogTitle>
          <DialogDescription>Add a new pick-up point to the system.</DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="number">Pick-up Point Number</Label>
            <Input
              id="number"
              value={formData.number}
              onChange={(e) => setFormData({ ...formData, number: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="state">State</Label>
              <Select value={formData.state} onValueChange={(value) => setFormData({ ...formData, state: value })}>
                <SelectTrigger id="state">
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
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input
              id="address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="workingHours">Working Hours</Label>
            <Select
              value={formData.workingHours}
              onValueChange={(value) => setFormData({ ...formData, workingHours: value })}
            >
              <SelectTrigger id="workingHours">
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
            <Label htmlFor="peakHours">Peak Hours</Label>
            <Select
              value={formData.peakHours}
              onValueChange={(value) => setFormData({ ...formData, peakHours: value })}
            >
              <SelectTrigger id="peakHours">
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
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Create Pick-up Point</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
