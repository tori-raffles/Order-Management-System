import { ArchivedOrdersList } from "@/components/orders/archived-orders-list"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function ArchivedOrdersPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Archived Orders</h1>
      </div>

      <div className="relative w-full md:w-[600px]">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search by order ID, address, state, city..."
          className="pl-8 bg-white dark:bg-gray-800"
        />
      </div>

      <ArchivedOrdersList />
    </div>
  )
}
