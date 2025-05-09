"use client"

import { useState } from "react"
import Image from "next/image"
import { Truck, MapPin, RotateCcw, MessageSquare, Edit, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { DeliveryChangeDialog } from "@/components/orders/delivery-change-dialog"
import { OrderMap } from "@/components/orders/order-map"
import { ShipmentTimeline } from "@/components/orders/shipment-timeline"
import { Badge } from "@/components/ui/badge"

export function OrderDetails({ order }) {
  const [isDeliveryDialogOpen, setIsDeliveryDialogOpen] = useState(false)

  return (
    <CardContent className="p-3 pt-0">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div className="lg:col-span-2 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
            <Card className="shadow-none border">
              <CardContent className="p-2">
                <div className="flex items-start gap-2">
                  <Truck className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
                  <div>
                    <p className="font-medium text-sm">{order.origin.warehouse.name}</p>
                    <p className="text-xs text-muted-foreground">{order.origin.warehouse.address}</p>
                    <p className="text-xs text-muted-foreground">
                      Working hours: {order.origin.warehouse.workingHours}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-none border">
              <CardContent className="p-2">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
                  <div>
                    <p className="font-medium text-sm">{order.destination.pickupPoint.name}</p>
                    <p className="text-xs text-muted-foreground">{order.destination.pickupPoint.address}</p>
                    <p className="text-xs text-muted-foreground">
                      Working hours: {order.destination.pickupPoint.workingHours}
                    </p>
                    <div className="mt-1">
                      <p className="text-xs font-medium mb-1">Peak Hours Traffic</p>
                      <div className="h-6 flex items-end">
                        {Array.from({ length: 12 }).map((_, index) => (
                          <div
                            key={index}
                            className={`w-full ${
                              index >= 4 && index <= 5 ? "bg-blue-500 dark:bg-blue-600" : "bg-gray-200 dark:bg-gray-700"
                            } mx-0.5 rounded-t`}
                            style={{
                              height: index >= 4 && index <= 5 ? "100%" : "40%",
                            }}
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
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="shadow-none border">
            <CardContent className="p-2">
              <h3 className="text-xs font-medium mb-2">Items</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {order.items.map((item, index) => (
                  <div key={index} className="flex gap-2">
                    <div className="relative h-8 w-8 overflow-hidden rounded-md shrink-0">
                      <Image
                        src={item.image || "/placeholder.svg?height=32&width=32"}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-medium">{item.name}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-none border">
            <CardContent className="p-2">
              <h3 className="text-xs font-medium mb-2">Live Tracking</h3>
              <OrderMap order={order} />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-3">
          <Card className="shadow-none border mt-3">
            <CardContent className="p-2 space-y-2">
              <h3 className="text-xs font-medium mb-1">Order Actions</h3>
              <div className="grid grid-cols-2 gap-2">
                <Button className="w-full h-8 text-xs" variant="outline" onClick={() => setIsDeliveryDialogOpen(true)}>
                  <Edit className="mr-1 h-3 w-3" />
                  Change Delivery
                </Button>
                <Button className="w-full h-8 text-xs" variant="outline">
                  <RotateCcw className="mr-1 h-3 w-3" />
                  Return Order
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button className="w-full h-8 text-xs" variant="outline">
                  <MessageSquare className="mr-1 h-3 w-3" />
                  Contact Client
                </Button>
                <Button className="w-full h-8 text-xs" variant="outline">
                  <Bell className="mr-1 h-3 w-3" />
                  Alerts <Badge className="ml-1 bg-red-500 text-[10px] px-1 py-0">1</Badge>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-none border">
            <CardContent className="p-2">
              <h3 className="text-xs font-medium mb-2">Shipment Details</h3>
              <ShipmentTimeline shipmentDetails={order.shipmentDetails} />
            </CardContent>
          </Card>
        </div>
      </div>

      <DeliveryChangeDialog open={isDeliveryDialogOpen} onOpenChange={setIsDeliveryDialogOpen} order={order} />
    </CardContent>
  )
}
