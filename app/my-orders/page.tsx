import { OrdersList } from "@/components/orders/orders-list"
import { OrdersFilter } from "@/components/orders/orders-filter"

export default function MyOrdersPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">My Orders</h1>
      </div>
      <OrdersFilter />
      <OrdersList />
    </div>
  )
}
