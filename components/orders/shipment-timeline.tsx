import { Circle, CheckCircle2 } from "lucide-react"

export function ShipmentTimeline({ shipmentDetails, isArchived = false }) {
  return (
    <div className="space-y-3">
      {shipmentDetails.map((detail, index) => (
        <div key={index} className="flex gap-2">
          <div className="flex flex-col items-center">
            {detail.completed || isArchived ? (
              <CheckCircle2 className="h-4 w-4 text-primary" />
            ) : (
              <Circle className="h-4 w-4 text-muted-foreground" />
            )}
            {index < shipmentDetails.length - 1 && <div className="h-full w-px bg-border my-1" />}
          </div>
          <div className="space-y-0.5 pt-0">
            <p className="text-xs font-medium leading-none">{detail.status}</p>
            <p className="text-xs text-muted-foreground">{detail.location}</p>
            <p className="text-xs text-muted-foreground">
              {detail.date} {detail.time}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
