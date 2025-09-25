import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Info, ArrowUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Provider {
  provider: string
  companyHQ: string
  hqFlag: string
  computeRegions: string[]
  regionFlags: string[]
  managedLLMs: boolean
  gpuInstances: boolean
  subjectToUSLaw: boolean
  comment: string
}

const mockProviders: Provider[] = [
  {
    provider: "OpenAI",
    companyHQ: "United States",
    hqFlag: "🇺🇸",
    computeRegions: ["US", "EU"],
    regionFlags: ["🇺🇸", "🇪🇺"],
    managedLLMs: true,
    gpuInstances: false,
    subjectToUSLaw: true,
    comment: "Leading AI company, GPT models"
  },
  {
    provider: "Anthropic",
    companyHQ: "United States",
    hqFlag: "🇺🇸",
    computeRegions: ["US", "EU"],
    regionFlags: ["🇺🇸", "🇪🇺"],
    managedLLMs: true,
    gpuInstances: false,
    subjectToUSLaw: true,
    comment: "Claude models, EU region support"
  },
  {
    provider: "OVHcloud",
    companyHQ: "France",
    hqFlag: "🇫🇷",
    computeRegions: ["FR", "DE", "UK", "PL"],
    regionFlags: ["🇫🇷", "🇩🇪", "🇬🇧", "🇵🇱"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: false,
    comment: "European cloud provider, GPU hosting"
  },
  {
    provider: "Scaleway",
    companyHQ: "France",
    hqFlag: "🇫🇷",
    computeRegions: ["FR", "NL", "PL"],
    regionFlags: ["🇫🇷", "🇳🇱", "🇵🇱"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: false,
    comment: "European GPU cloud, AI-focused instances"
  },
  {
    provider: "Hetzner",
    companyHQ: "Germany",
    hqFlag: "🇩🇪",
    computeRegions: ["DE", "FI"],
    regionFlags: ["🇩🇪", "🇫🇮"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: false,
    comment: "Cost-effective German hosting"
  },
  {
    provider: "RunPod",
    companyHQ: "United States",
    hqFlag: "🇺🇸",
    computeRegions: ["US", "EU"],
    regionFlags: ["🇺🇸", "🇪🇺"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: true,
    comment: "GPU cloud, serverless AI compute"
  },
  {
    provider: "Together AI",
    companyHQ: "United States",
    hqFlag: "🇺🇸",
    computeRegions: ["US", "EU"],
    regionFlags: ["🇺🇸", "🇪🇺"],
    managedLLMs: true,
    gpuInstances: true,
    subjectToUSLaw: true,
    comment: "Open source model hosting"
  },
  {
    provider: "Replicate",
    companyHQ: "United States",
    hqFlag: "🇺🇸",
    computeRegions: ["US"],
    regionFlags: ["🇺🇸"],
    managedLLMs: true,
    gpuInstances: true,
    subjectToUSLaw: true,
    comment: "ML model hosting platform"
  },
  {
    provider: "Hugging Face",
    companyHQ: "United States",
    hqFlag: "🇺🇸",
    computeRegions: ["US", "EU"],
    regionFlags: ["🇺🇸", "🇪🇺"],
    managedLLMs: true,
    gpuInstances: true,
    subjectToUSLaw: true,
    comment: "AI model hub, inference endpoints"
  },
  {
    provider: "Mistral AI",
    companyHQ: "France",
    hqFlag: "🇫🇷",
    computeRegions: ["EU"],
    regionFlags: ["🇪🇺"],
    managedLLMs: true,
    gpuInstances: false,
    subjectToUSLaw: false,
    comment: "European AI company, Mistral models"
  },
  {
    provider: "Aleph Alpha",
    companyHQ: "Germany",
    hqFlag: "🇩🇪",
    computeRegions: ["DE"],
    regionFlags: ["🇩🇪"],
    managedLLMs: true,
    gpuInstances: false,
    subjectToUSLaw: false,
    comment: "German AI company, Luminous models"
  },
  {
    provider: "CoreWeave",
    companyHQ: "United States",
    hqFlag: "🇺🇸",
    computeRegions: ["US", "EU"],
    regionFlags: ["🇺🇸", "🇪🇺"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: true,
    comment: "GPU cloud infrastructure"
  },
  {
    provider: "Lambda Labs",
    companyHQ: "United States",
    hqFlag: "🇺🇸",
    computeRegions: ["US"],
    regionFlags: ["🇺🇸"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: true,
    comment: "GPU cloud for AI training"
  },
  {
    provider: "Genesis Cloud",
    companyHQ: "Germany",
    hqFlag: "🇩🇪",
    computeRegions: ["DE", "NO"],
    regionFlags: ["🇩🇪", "🇳🇴"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: false,
    comment: "European GPU cloud provider"
  },
  {
    provider: "AWS",
    companyHQ: "United States",
    hqFlag: "🇺🇸",
    computeRegions: ["US", "EU", "APAC"],
    regionFlags: ["🇺🇸", "🇪🇺", "🌏"],
    managedLLMs: true,
    gpuInstances: true,
    subjectToUSLaw: true,
    comment: "Bedrock managed LLMs, EC2 instances"
  },
  {
    provider: "Google Cloud",
    companyHQ: "United States",
    hqFlag: "🇺🇸",
    computeRegions: ["US", "EU", "APAC"],
    regionFlags: ["🇺🇸", "🇪🇺", "🌏"],
    managedLLMs: true,
    gpuInstances: true,
    subjectToUSLaw: true,
    comment: "Vertex AI, Gemini models"
  },
  {
    provider: "Azure",
    companyHQ: "United States",
    hqFlag: "🇺🇸",
    computeRegions: ["US", "EU", "APAC"],
    regionFlags: ["🇺🇸", "🇪🇺", "🌏"],
    managedLLMs: true,
    gpuInstances: true,
    subjectToUSLaw: true,
    comment: "OpenAI models, ML services"
  },
  {
    provider: "Groq",
    companyHQ: "United States", 
    hqFlag: "🇺🇸",
    computeRegions: ["US"],
    regionFlags: ["🇺🇸"],
    managedLLMs: true,
    gpuInstances: false,
    subjectToUSLaw: true,
    comment: "High-speed inference chips"
  },
  {
    provider: "Cerebras",
    companyHQ: "United States",
    hqFlag: "🇺🇸", 
    computeRegions: ["US"],
    regionFlags: ["🇺🇸"],
    managedLLMs: true,
    gpuInstances: false,
    subjectToUSLaw: true,
    comment: "Wafer-scale AI processors"
  },
  {
    provider: "Paperspace",
    companyHQ: "United States",
    hqFlag: "🇺🇸",
    computeRegions: ["US", "EU"],
    regionFlags: ["🇺🇸", "🇪🇺"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: true,
    comment: "GPU cloud, Gradient platform"
  }
]

type SortKey = keyof Provider
type SortDirection = 'asc' | 'desc'

export const ProvidersTable = () => {
  const [filter, setFilter] = useState("")
  const [sortKey, setSortKey] = useState<SortKey>("provider")
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc")

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDirection('asc')
    }
  }

  const filteredAndSortedProviders = useMemo(() => {
    let filtered = mockProviders.filter(provider =>
      Object.values(provider).some(value =>
        value.toString().toLowerCase().includes(filter.toLowerCase())
      )
    )

    return filtered.sort((a, b) => {
      const aValue = a[sortKey]
      const bValue = b[sortKey]
      
      let comparison = 0
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        comparison = aValue.localeCompare(bValue)
      } else if (typeof aValue === 'boolean' && typeof bValue === 'boolean') {
        comparison = aValue === bValue ? 0 : aValue ? 1 : -1
      } else if (Array.isArray(aValue) && Array.isArray(bValue)) {
        comparison = aValue.length - bValue.length
      }
      
      return sortDirection === 'asc' ? comparison : -comparison
    })
  }, [filter, sortKey, sortDirection])

  const tooltips = {
    provider: "The name of the LLM infrastructure or hosting provider",
    companyHQ: "The country where the company is headquartered",
    computeRegions: "Geographic regions where compute resources are available",
    managedLLMs: "Whether the provider offers ready-to-use, managed LLM APIs",
    gpuInstances: "Whether raw GPU compute instances are available for custom deployments",
    subjectToUSLaw: "Whether the company is subject to US jurisdiction and laws (CLOUD Act, etc.)",
    comment: "Additional notes about the provider's focus or specialty"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading text-2xl">LLM Providers</CardTitle>
        <CardDescription>
          An overview of major LLM infrastructure and hosting providers with a focus on their presence in Europe.
        </CardDescription>
        <div className="mt-4">
          <Input
            placeholder="Search providers..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="max-w-sm"
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleSort('provider')}
                      className="p-0 h-auto font-medium hover:bg-transparent"
                    >
                      Provider
                      <ArrowUpDown className="ml-1 h-3 w-3" />
                    </Button>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-3 w-3 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="max-w-xs">{tooltips.provider}</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleSort('companyHQ')}
                      className="p-0 h-auto font-medium hover:bg-transparent"
                    >
                      Company HQ
                      <ArrowUpDown className="ml-1 h-3 w-3" />
                    </Button>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-3 w-3 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="max-w-xs">{tooltips.companyHQ}</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleSort('computeRegions')}
                      className="p-0 h-auto font-medium hover:bg-transparent"
                    >
                      Compute Regions
                      <ArrowUpDown className="ml-1 h-3 w-3" />
                    </Button>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-3 w-3 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="max-w-xs">{tooltips.computeRegions}</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleSort('managedLLMs')}
                      className="p-0 h-auto font-medium hover:bg-transparent"
                    >
                      Managed LLMs
                      <ArrowUpDown className="ml-1 h-3 w-3" />
                    </Button>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-3 w-3 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="max-w-xs">{tooltips.managedLLMs}</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleSort('gpuInstances')}
                      className="p-0 h-auto font-medium hover:bg-transparent"
                    >
                      GPU Instances
                      <ArrowUpDown className="ml-1 h-3 w-3" />
                    </Button>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-3 w-3 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="max-w-xs">{tooltips.gpuInstances}</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleSort('subjectToUSLaw')}
                      className="p-0 h-auto font-medium hover:bg-transparent"
                    >
                      US Law
                      <ArrowUpDown className="ml-1 h-3 w-3" />
                    </Button>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-3 w-3 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="max-w-xs">{tooltips.subjectToUSLaw}</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">Comment</span>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-3 w-3 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="max-w-xs">{tooltips.comment}</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAndSortedProviders.map((provider, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{provider.provider}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{provider.hqFlag}</span>
                      <span className="text-sm text-muted-foreground">{provider.companyHQ}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1 flex-wrap">
                      {provider.regionFlags.map((flag, i) => (
                        <span key={i} className="text-lg">{flag}</span>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={provider.managedLLMs ? "success" : "secondary"}>
                      {provider.managedLLMs ? "Yes" : "No"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={provider.gpuInstances ? "success" : "secondary"}>
                      {provider.gpuInstances ? "Yes" : "No"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={provider.subjectToUSLaw ? "warning" : "success"} className="text-xs">
                      {provider.subjectToUSLaw ? "🇺🇸 Subject to US law" : "🇪🇺 Not subject to US law"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-xs">
                    {provider.comment}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}