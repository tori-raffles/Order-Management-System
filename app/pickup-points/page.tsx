import { PickupPointsList } from "@/components/pickup-points/pickup-points-list"
import { PickupPointsMap } from "@/components/pickup-points/pickup-points-map"
import { Button } from "@/components/ui/button"
import { PlusCircle } from "lucide-react"
import { CreatePickupPointDialog } from "@/components/pickup-points/create-pickup-point-dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function PickupPointsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Pick-up Points</h1>
        <CreatePickupPointDialog>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Pick-up Point
          </Button>
        </CreatePickupPointDialog>
      </div>

      <Tabs defaultValue="list">
        <TabsList>
          <TabsTrigger value="list">List View</TabsTrigger>
          <TabsTrigger value="map">Map View</TabsTrigger>
        </TabsList>
        <TabsContent value="list" className="mt-4">
          <PickupPointsList />
        </TabsContent>
        <TabsContent value="map" className="mt-4">
          <PickupPointsMap />
        </TabsContent>
      </Tabs>
    </div>
  )
}
