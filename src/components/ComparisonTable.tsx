import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"

const mockData = [
  {
    model: "GPT-4 Turbo",
    contextWindow: "128K",
    cost: "€0.03/1K",
    euLatency: "45ms",
    regions: ["DE", "NL"]
  },
  {
    model: "Claude 3.5 Sonnet",
    contextWindow: "200K", 
    cost: "€0.025/1K",
    euLatency: "52ms",
    regions: ["FR", "IE"]
  },
  {
    model: "Llama 3.1 70B",
    contextWindow: "128K",
    cost: "€0.015/1K", 
    euLatency: "38ms",
    regions: ["DE", "NL", "SE"]
  }
]

export const ComparisonTable = () => {
  return (
    <Card className="p-6 bg-gradient-card border-card-border shadow-md">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-card-border">
              <th className="text-left py-3 font-heading font-semibold text-card-foreground">Model</th>
              <th className="text-left py-3 font-heading font-semibold text-card-foreground whitespace-nowrap">Context Window</th>
              <th className="text-left py-3 font-heading font-semibold text-card-foreground">Cost</th>
              <th className="text-left py-3 font-heading font-semibold text-card-foreground whitespace-nowrap">EU Latency</th>
              <th className="text-left py-3 font-heading font-semibold text-card-foreground">Regions</th>
            </tr>
          </thead>
          <tbody>
            {mockData.map((row, index) => (
              <tr key={index} className="border-b border-card-border/50 hover:bg-muted/50 transition-colors">
                <td className="py-4 font-medium text-card-foreground">{row.model}</td>
                <td className="py-4 text-muted-foreground">{row.contextWindow}</td>
                <td className="py-4 text-muted-foreground">{row.cost}</td>
                <td className="py-4 text-muted-foreground">{row.euLatency}</td>
                <td className="py-4">
                  <div className="flex gap-1">
                    {row.regions.map((region) => (
                      <Badge key={region} variant="region">
                        {region}
                      </Badge>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="mt-6 pt-4 border-t border-card-border flex justify-center">
        <button className="inline-flex items-center gap-2 text-primary hover:text-primary-hover font-medium text-sm transition-colors">
          See full comparison
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </Card>
  )
}