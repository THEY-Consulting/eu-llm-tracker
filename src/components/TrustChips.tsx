import { Badge } from "@/components/ui/badge"
import { Shield, Database, Users } from "lucide-react"

export const TrustChips = () => {
  const chips = [
    { icon: Users, label: "Open" },
    { icon: Shield, label: "Verified sources" },
    { icon: Database, label: "GDPR focus" },
  ]

  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {chips.map(({ icon: Icon, label }) => (
        <Badge key={label} variant="trust" className="flex items-center gap-1.5 px-3 py-2">
          <Icon className="h-3 w-3" />
          <span>{label}</span>
        </Badge>
      ))}
    </div>
  )
}