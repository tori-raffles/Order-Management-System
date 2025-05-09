import { WarehousesList } from "@/components/warehouses/warehouses-list"
import { WarehousesMap } from "@/components/warehouses/warehouses-map"
import { Button } from "@/components/ui/button"
import { PlusCircle } from "lucide-react"
import { CreateWarehouseDialog } from "@/components/warehouses/create-warehouse-dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function WarehousesPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Warehouses</h1>
        <CreateWarehouseDialog>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Warehouse
          </Button>
        </CreateWarehouseDialog>
      </div>

      <Tabs defaultValue="list">
        <TabsList>
          <TabsTrigger value="list">List View</TabsTrigger>
          <TabsTrigger value="map">Map View</TabsTrigger>
        </TabsList>
        <TabsContent value="list" className="mt-4">
          <WarehousesList />
        </TabsContent>
        <TabsContent value="map" className="mt-4">
          <WarehousesMap />
        </TabsContent>
      </Tabs>
    </div>
  )
}
