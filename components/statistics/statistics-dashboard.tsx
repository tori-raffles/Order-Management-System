"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUp } from "lucide-react"
import dynamic from "next/dynamic"

// Dynamically import chart components with no SSR
const DeliveryTimeChart = dynamic(
  () => import("@/components/statistics/delivery-time-chart").then((mod) => ({ default: mod.DeliveryTimeChart })),
  { ssr: false },
)
const OrderStatusChart = dynamic(
  () => import("@/components/statistics/order-status-chart").then((mod) => ({ default: mod.OrderStatusChart })),
  { ssr: false },
)
const OnTimeDeliveryChart = dynamic(
  () => import("@/components/statistics/on-time-delivery-chart").then((mod) => ({ default: mod.OnTimeDeliveryChart })),
  { ssr: false },
)
const FrequentPickupPointsChart = dynamic(
  () =>
    import("@/components/statistics/frequent-pickup-points-chart").then((mod) => ({
      default: mod.FrequentPickupPointsChart,
    })),
  { ssr: false },
)
const UsedWarehousesChart = dynamic(
  () => import("@/components/statistics/used-warehouses-chart").then((mod) => ({ default: mod.UsedWarehousesChart })),
  { ssr: false },
)
const OrdersByStateChart = dynamic(
  () => import("@/components/statistics/orders-by-state-chart").then((mod) => ({ default: mod.OrdersByStateChart })),
  { ssr: false },
)
const OrderDensityMap = dynamic(
  () => import("@/components/statistics/order-density-map").then((mod) => ({ default: mod.OrderDensityMap })),
  { ssr: false },
)

export function StatisticsDashboard() {
  return (
    <div className="space-y-6">
      {/* KPI Cards - Removed Total Warehouses */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Average Capacity Used</p>
                <h3 className="text-3xl font-bold mt-1">65%</h3>
                <div className="flex items-center mt-1 text-xs text-indigo-500">
                  <ArrowUp className="h-3 w-3 mr-1" />
                  <span>35.0% increase today</span>
                </div>
              </div>
              <div className="h-12 w-12 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6 text-indigo-500"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4" />
                  <path d="M12 8h.01" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Items Received Today</p>
                <h3 className="text-3xl font-bold mt-1">250</h3>
                <div className="flex items-center mt-1 text-xs text-indigo-500">
                  <ArrowUp className="h-3 w-3 mr-1" />
                  <span>25.0% increase today</span>
                </div>
              </div>
              <div className="h-12 w-12 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6 text-indigo-500"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Items Shipped Today</p>
                <h3 className="text-3xl font-bold mt-1">320</h3>
                <div className="flex items-center mt-1 text-xs text-rose-500">
                  <ArrowUp className="h-3 w-3 mr-1" />
                  <span>23.0% increase today</span>
                </div>
              </div>
              <div className="h-12 w-12 rounded-full bg-rose-100 dark:bg-rose-900 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6 text-rose-500"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Order Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <OrderStatusChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle>On-Time Deliveries</CardTitle>
          </CardHeader>
          <CardContent>
            <OnTimeDeliveryChart />
          </CardContent>
        </Card>
      </div>

      {/* More Charts Row */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Average Delivery Time by State</CardTitle>
          </CardHeader>
          <CardContent>
            <DeliveryTimeChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Most Frequent Pickup Points</CardTitle>
          </CardHeader>
          <CardContent>
            <FrequentPickupPointsChart />
          </CardContent>
        </Card>
      </div>

      {/* Map and Table Row */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Order Density Map</CardTitle>
          </CardHeader>
          <CardContent>
            <OrderDensityMap />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Warehouse Usage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <div className="w-full overflow-auto">
                <table className="w-full caption-bottom text-sm">
                  <thead>
                    <tr className="border-b transition-colors hover:bg-muted/50">
                      <th className="h-12 px-4 text-left align-middle font-medium">Warehouse ID</th>
                      <th className="h-12 px-4 text-left align-middle font-medium">Location</th>
                      <th className="h-12 px-4 text-left align-middle font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b transition-colors hover:bg-muted/50">
                      <td className="p-4 align-middle">WH002</td>
                      <td className="p-4 align-middle">Anchorage, AK</td>
                      <td className="p-4 align-middle">
                        <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                          Active
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b transition-colors hover:bg-muted/50">
                      <td className="p-4 align-middle">WH003</td>
                      <td className="p-4 align-middle">Houston, TX</td>
                      <td className="p-4 align-middle">
                        <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                          Active
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b transition-colors hover:bg-muted/50">
                      <td className="p-4 align-middle">WH004</td>
                      <td className="p-4 align-middle">Billings, MT</td>
                      <td className="p-4 align-middle">
                        <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                          Active
                        </span>
                      </td>
                    </tr>
                    <tr className="transition-colors hover:bg-muted/50">
                      <td className="p-4 align-middle">WH005</td>
                      <td className="p-4 align-middle">Columbus, OH</td>
                      <td className="p-4 align-middle">
                        <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                          Active
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
