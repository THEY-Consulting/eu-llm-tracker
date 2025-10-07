import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { ExternalLink } from "lucide-react"

interface RuntimeCardProps {
  vendor: string
  logo: string
  comment: string
  hostingType: "EU SaaS" | "EU region" | "On-prem"
  regions: string[]
  models: string[]
  verified: boolean
}

export const RuntimeCard = ({ vendor, logo, comment, hostingType, regions, models, verified }: RuntimeCardProps) => {
  const getHostingVariant = (type: string) => {
    switch (type) {
      case "EU SaaS": return "eu"
      case "On-prem": return "hosting"
      default: return "default"
    }
  }

  return (
    <Card className="group p-6 bg-gradient-card border-card-border shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center font-heading font-semibold text-sm">
            {vendor.substring(0, 2).toUpperCase()}
          </div>
          <div>
            <h3 className="font-heading font-semibold text-lg text-card-foreground">{vendor}</h3>
            <Badge variant={getHostingVariant(hostingType)} className="mt-1">
              {hostingType}
            </Badge>
          </div>
        </div>
        <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
      </div>

      <div className="mb-4">
        <p className="text-sm text-muted-foreground">{comment}</p>
      </div>
      <div className="space-y-3">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-2">Regions</p>
          <div className="flex flex-wrap gap-1">
            {regions.map((region) => (
              <Badge key={region} variant="region">
                {region}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-muted-foreground mb-2">Models</p>
          <p className="text-sm text-card-foreground">{models.join(", ")}</p>
        </div>
      </div>

      {verified && (
        <div className="mt-4 pt-3 border-t border-card-border">
          <Badge variant="trust" className="text-xs">
            ✓ Verified
          </Badge>
        </div>
      )}
    </Card>
  )
}