"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function NotificationSettings() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    orderUpdates: true,
    deliveryAlerts: true,
    marketingEmails: false,
    frequency: "immediate",
  })

  const handleSwitchChange = (name) => {
    setNotifications((prev) => ({ ...prev, [name]: !prev[name] }))
  }

  const handleSelectChange = (name, value) => {
    setNotifications((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle notification settings update
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-medium">Notification Channels</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="email-notifications" className="flex flex-col space-y-1">
              <span>Email Notifications</span>
              <span className="font-normal text-sm text-muted-foreground">Receive order updates via email</span>
            </Label>
            <Switch
              id="email-notifications"
              checked={notifications.email}
              onCheckedChange={() => handleSwitchChange("email")}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="push-notifications" className="flex flex-col space-y-1">
              <span>Push Notifications</span>
              <span className="font-normal text-sm text-muted-foreground">Receive notifications on your device</span>
            </Label>
            <Switch
              id="push-notifications"
              checked={notifications.push}
              onCheckedChange={() => handleSwitchChange("push")}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="sms-notifications" className="flex flex-col space-y-1">
              <span>SMS Notifications</span>
              <span className="font-normal text-sm text-muted-foreground">
                Receive text messages for important updates
              </span>
            </Label>
            <Switch
              id="sms-notifications"
              checked={notifications.sms}
              onCheckedChange={() => handleSwitchChange("sms")}
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-medium">Notification Types</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="order-updates" className="flex flex-col space-y-1">
              <span>Order Updates</span>
              <span className="font-normal text-sm text-muted-foreground">Status changes and tracking information</span>
            </Label>
            <Switch
              id="order-updates"
              checked={notifications.orderUpdates}
              onCheckedChange={() => handleSwitchChange("orderUpdates")}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="delivery-alerts" className="flex flex-col space-y-1">
              <span>Delivery Alerts</span>
              <span className="font-normal text-sm text-muted-foreground">
                Notifications about delivery delays or issues
              </span>
            </Label>
            <Switch
              id="delivery-alerts"
              checked={notifications.deliveryAlerts}
              onCheckedChange={() => handleSwitchChange("deliveryAlerts")}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="marketing-emails" className="flex flex-col space-y-1">
              <span>Marketing Emails</span>
              <span className="font-normal text-sm text-muted-foreground">Promotional offers and newsletters</span>
            </Label>
            <Switch
              id="marketing-emails"
              checked={notifications.marketingEmails}
              onCheckedChange={() => handleSwitchChange("marketingEmails")}
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-medium">Notification Frequency</h3>
        <div className="grid gap-2">
          <Label htmlFor="frequency">Update Frequency</Label>
          <Select value={notifications.frequency} onValueChange={(value) => handleSelectChange("frequency", value)}>
            <SelectTrigger id="frequency">
              <SelectValue placeholder="Select frequency" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="immediate">Immediate</SelectItem>
              <SelectItem value="hourly">Hourly Digest</SelectItem>
              <SelectItem value="daily">Daily Digest</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-end">
        <Button type="submit">Save Preferences</Button>
      </div>
    </form>
  )
}
