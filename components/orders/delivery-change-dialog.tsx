"use client"

import { useState } from "react"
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockPickupPoints, usStates, mockAddresses } from "@/lib/mock-data"

export function DeliveryChangeDialog({ open, onOpenChange, order }) {
  const [deliveryType, setDeliveryType] = useState("address")
  const [addressType, setAddressType] = useState("existing")
  const [selectedAddress, setSelectedAddress] = useState("")
  const [selectedPickupPoint, setSelectedPickupPoint] = useState("")
  const [newAddress, setNewAddress] = useState({
    state: "",
    city: "",
    street: "",
    details: "",
    zipCode: "",
    fullName: "",
    phone: "",
  })

  // Use the imported mockAddresses

  const handleSubmit = () => {
    // Handle the delivery change submission
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Change Delivery Option</DialogTitle>
          <DialogDescription>Update the delivery details for your order #{order.id}</DialogDescription>
        </DialogHeader>

        <RadioGroup value={deliveryType} onValueChange={setDeliveryType} className="grid gap-4 py-4">
          <div className="flex items-start space-x-2">
            <RadioGroupItem value="address" id="address" />
            <div className="grid gap-1.5 leading-none">
              <Label htmlFor="address" className="font-medium">
                Deliver to my address
              </Label>
              <p className="text-sm text-muted-foreground">The order will be delivered to your specified address</p>
            </div>
          </div>
          <div className="flex items-start space-x-2">
            <RadioGroupItem value="pickup" id="pickup" />
            <div className="grid gap-1.5 leading-none">
              <Label htmlFor="pickup" className="font-medium">
                Deliver to pick-up point
              </Label>
              <p className="text-sm text-muted-foreground">
                The order will be delivered to a pick-up point of your choice
              </p>
            </div>
          </div>
        </RadioGroup>

        {deliveryType === "address" && (
          <Tabs value={addressType} onValueChange={setAddressType}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="existing">Existing Address</TabsTrigger>
              <TabsTrigger value="new">New Address</TabsTrigger>
            </TabsList>
            <TabsContent value="existing" className="space-y-4 pt-4">
              <Select value={selectedAddress} onValueChange={setSelectedAddress}>
                <SelectTrigger>
                  <SelectValue placeholder="Select an address" />
                </SelectTrigger>
                <SelectContent>
                  {mockAddresses.map((address, index) => (
                    <SelectItem key={index} value={address.id}>
                      {address.street}, {address.city}, {address.state} {address.zipCode}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </TabsContent>
            <TabsContent value="new" className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Select
                    value={newAddress.state}
                    onValueChange={(value) => setNewAddress({ ...newAddress, state: value })}
                  >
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
                  <Label htmlFor="city">City/Town</Label>
                  <Input
                    id="city"
                    value={newAddress.city}
                    onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="street">Street, House/Apartment/Unit</Label>
                <Input
                  id="street"
                  value={newAddress.street}
                  onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="details">Address Details (Optional)</Label>
                  <Input
                    id="details"
                    value={newAddress.details}
                    onChange={(e) => setNewAddress({ ...newAddress, details: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zipCode">ZIP Code</Label>
                  <Input
                    id="zipCode"
                    value={newAddress.zipCode}
                    onChange={(e) => setNewAddress({ ...newAddress, zipCode: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  value={newAddress.fullName}
                  onChange={(e) => setNewAddress({ ...newAddress, fullName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Mobile Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="(123) 456-7890"
                  value={newAddress.phone}
                  onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                />
              </div>
            </TabsContent>
          </Tabs>
        )}

        {deliveryType === "pickup" && (
          <div className="space-y-4 py-4">
            <Select value={selectedPickupPoint} onValueChange={setSelectedPickupPoint}>
              <SelectTrigger>
                <SelectValue placeholder="Select a pick-up point" />
              </SelectTrigger>
              <SelectContent>
                {mockPickupPoints.map((point, index) => (
                  <SelectItem key={index} value={point.id}>
                    {point.name} - {point.address}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="h-[200px] bg-muted rounded-md flex items-center justify-center">
              <p className="text-sm text-muted-foreground">Map view of pick-up points</p>
            </div>
          </div>
        )}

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
