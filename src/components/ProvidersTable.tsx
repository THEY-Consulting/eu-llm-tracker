import { useState, useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Info, ArrowUpDown, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Provider {
  provider: string
  website: string
  companyHQ: string
  hqFlag: string
  computeRegions: string[]
  regionFlags: string[]
  managedLLMs: boolean
  gpuInstances: boolean
  subjectToUSLaw: boolean
  comment: string,
  links: string[],
}

const mockProviders: Provider[] = [
  {
    provider: "Aleph Alpha",
    website: "https://www.aleph-alpha.com",
    companyHQ: "Germany",
    hqFlag: "🇩🇪",
    computeRegions: ["DE"],
    regionFlags: ["🇩🇪"],
    managedLLMs: true,
    gpuInstances: false,
    subjectToUSLaw: false,
    comment: "Own LLM family, Pharia models, focus on business partnerships",
    links: []
  },
  {
    provider: "Aruba Cloud",
    website: "https://www.arubacloud.com",
    companyHQ: "Italy",
    hqFlag: "🇮🇹",
    computeRegions: ["IT", "FR", "UK", "PL", "CZ"],
    regionFlags: ["🇮🇹", "🇫🇷", "🇬🇧", "🇵🇱", "🇨🇿"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: false,
    comment: "European cloud infrastructure",
    links: ["https://www.arubacloud.com/use-case/dedicated-servers-for-ai-and-machine-learning#server"]
  },
  {
    provider: "AWS",
    website: "https://aws.amazon.com",
    companyHQ: "United States",
    hqFlag: "🇺🇸",
    computeRegions: ["US", "EU", "APAC"],
    regionFlags: ["🇺🇸", "🇪🇺", "🌏"],
    managedLLMs: true,
    gpuInstances: true,
    subjectToUSLaw: true,
    comment: "Bedrock managed LLMs, EC2 instances",
    links: ["https://aws.amazon.com/bedrock/", "https://aws.amazon.com/ec2/instance-types/"]
  },
  {
    provider: "OVHcloud",
    website: "https://www.ovhcloud.com",
    companyHQ: "France",
    hqFlag: "🇫🇷",
    computeRegions: ["FR", "DE", "UK", "PL", "CA"],
    regionFlags: ["🇫🇷", "🇩🇪", "🇬🇧", "🇵🇱", "🇨🇦"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: false,
    comment: "European cloud provider, GPU hosting",
    links: ["https://www.ovhcloud.com/de/public-cloud/prices/#ai-&-machine-learning"]
  },
  {
    provider: "Open Telekom Cloud",
    website: "https://open-telekom-cloud.com",
    companyHQ: "Germany",
    hqFlag: "🇩🇪",
    computeRegions: ["DE", "NL"],
    regionFlags: ["🇩🇪", "🇳🇱"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: false,
    comment: "Deutsche Telekom cloud, GDPR compliant, enterprise focus",
    links: []
  },
  {
    provider: "Hetzner",
    website: "https://www.hetzner.com",
    companyHQ: "Germany",
    hqFlag: "🇩🇪",
    computeRegions: ["DE", "FI"],
    regionFlags: ["🇩🇪", "🇫🇮"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: false,
    comment: "Cost-effective German hosting",
    links: ["https://www.hetzner.com/dedicated-rootserver/matrix-gpu/"]
  },
  {
    provider: "IONOS Cloud",
    website: "https://cloud.ionos.com",
    companyHQ: "Germany",
    hqFlag: "🇩🇪",
    computeRegions: ["DE", "ES", "UK"],
    regionFlags: ["🇩🇪", "🇪🇸", "🇬🇧"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: false,
    comment: "European cloud infrastructure with AI model Hub",
    links: ["https://cloud.ionos.de/managed/ai-model-hub"]
  },
  {
    provider: "Mein LLM",
    website: "https://mein-llm.de",
    companyHQ: "Germany",
    hqFlag: "🇩🇪",
    computeRegions: ["DE"],
    regionFlags: ["🇩🇪"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: false,
    comment: "German-focused LLM hosting on dedicated GPU servers",
    links: []
  },
  {
    provider: "Cloudiax",
    website: "https://cloudiax.de",
    companyHQ: "Germany",
    hqFlag: "🇩🇪",
    computeRegions: ["DE"],
    regionFlags: ["🇩🇪"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: false,
    comment: "German cloud provider, managed Llama models",
    links: ["https://www.cloudiax.com/de/ki-managed-llm/"]
  },
  {
    provider: "IBM Cloud",
    website: "https://www.ibm.com/cloud",
    companyHQ: "United States",
    hqFlag: "🇺🇸",
    computeRegions: ["US", "EU", "APAC"],
    regionFlags: ["🇺🇸", "🇪🇺", "🌏"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: true,
    comment: "Global infrastructure, own model family Granite",
    links: ["https://www.ibm.com/granite"]
  },
  {
    provider: "Scaleway",
    website: "https://www.scaleway.com",
    companyHQ: "France",
    hqFlag: "🇫🇷",
    computeRegions: ["FR", "NL", "PL"],
    regionFlags: ["🇫🇷", "🇳🇱", "🇵🇱"],
    managedLLMs: true,
    gpuInstances: true,
    subjectToUSLaw: false,
    comment: "European GPU cloud, AI-focused instances, token based pricing",
    links: ["https://www.scaleway.com/en/generative-apis/"]
  },
  {
    provider: "UpCloud",
    website: "https://upcloud.com",
    companyHQ: "Finland",
    hqFlag: "🇫🇮",
    computeRegions: ["FI", "DE", "NL", "SE", "UK", "APAC"],
    regionFlags: ["🇫🇮", "🇩🇪", "🇳🇱", "🇸🇪", "🇬🇧", "🌏"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: false,
    comment: "Nordic cloud provider with AI-ready GPU servers",
    links: ["https://upcloud.com/products/gpu-servers/"]
  },
  {
    provider: "Exoscale",
    website: "https://www.exoscale.com",
    companyHQ: "Switzerland",
    hqFlag: "🇨🇭",
    computeRegions: ["CH", "DE", "AT"],
    regionFlags: ["🇨🇭", "🇩🇪", "🇦🇹"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: false,
    comment: "Swiss cloud, GPU instances",
    links: ["https://www.exoscale.com/gpu/", "https://www.exoscale.com/datacenters/"]
  },
  {
    provider: "gridscale",
    website: "https://gridscale.io",
    companyHQ: "Germany",
    hqFlag: "🇩🇪",
    computeRegions: ["DE"],
    regionFlags: ["🇩🇪"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: false,
    comment: "German cloud infrastructure, GPU instances, acquired by OVHcloud in 2023",
    links: ["https://gridscale.io/en/cloud-portfolio-en/#gpu-instanzen"]
  },
  {
    provider: "elastx",
    website: "https://elastx.se",
    companyHQ: "Sweden",
    hqFlag: "🇸🇪",
    computeRegions: ["SE"],
    regionFlags: ["🇸🇪"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: false,
    comment: "Swedish cloud provider offering GPU instances",
    links: []
  },
  {
    provider: "Seeweb",
    website: "https://www.seeweb.it",
    companyHQ: "Italy",
    hqFlag: "🇮🇹",
    computeRegions: ["IT"],
    regionFlags: ["🇮🇹"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: false,
    comment: "Italian cloud hosting with GPU instances charged at hourly rates",
    links: ["https://www.seeweb.it/en/products/cloud-server-gpu"]
  },
  {
    provider: "STACKIT",
    website: "https://www.stackit.de",
    companyHQ: "Germany",
    hqFlag: "🇩🇪",
    computeRegions: ["DE", "AUT"],
    regionFlags: ["🇩🇪", "🇦🇹"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: false,
    comment: "Schwarz Group cloud platform, LLM hosting through AI model serving service, charged by token usage",
    links: ["https://www.stackit.de/en/product/stackit-ai-model-serving/", "https://www.stackit.de/en/pricing/cloud-services/paas/prices-stackit-ai-model-serving/"]
  },
  {
    provider: "OpenAI",
    website: "https://openai.com",
    companyHQ: "United States",
    hqFlag: "🇺🇸",
    computeRegions: ["US", "EU"],
    regionFlags: ["🇺🇸", "🇪🇺"],
    managedLLMs: true,
    gpuInstances: false,
    subjectToUSLaw: true,
    comment: "Leading AI company, GPT models, EU data residency support for Enterprise customers",
    links: ["https://platform.openai.com/docs/guides/your-data#data-residency-controls"]
  },
  {
    provider: "Together AI",
    website: "https://www.together.ai",
    companyHQ: "United States",
    hqFlag: "🇺🇸",
    computeRegions: ["US", "EU"],
    regionFlags: ["🇺🇸", "🇪🇺"],
    managedLLMs: true,
    gpuInstances: true,
    subjectToUSLaw: true,
    comment: "Open source model hosting (data residency unclear), dedicated GPU instances in EU data centers",
    links: ["https://www.together.ai/data-center-locations"]
  },
  {
    provider: "Hugging Face",
    website: "https://huggingface.co",
    companyHQ: "United States",
    hqFlag: "🇺🇸",
    computeRegions: ["US", "EU"],
    regionFlags: ["🇺🇸", "🇪🇺"],
    managedLLMs: true,
    gpuInstances: true,
    subjectToUSLaw: true,
    comment: "AI model hub, inference endpoints, enterprise customers can opt for EU data residency",
    links: ["https://huggingface.co/docs/hub/storage-regions"],
  },
  {
    provider: "Mistral AI",
    website: "https://mistral.ai",
    companyHQ: "France",
    hqFlag: "🇫🇷",
    computeRegions: ["EU", "US"],
    regionFlags: ["🇪🇺", "🇺🇸"],
    managedLLMs: true,
    gpuInstances: false,
    subjectToUSLaw: false,
    comment: "European AI company, Mistral models, API with token-based pricing",
    links: ["https://mistral.ai/pricing#api-pricing"]
  },
  {
    provider: "CoreWeave",
    website: "https://www.coreweave.com",
    companyHQ: "United States",
    hqFlag: "🇺🇸",
    computeRegions: ["US", "EU"],
    regionFlags: ["🇺🇸", "🇪🇺"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: true,
    comment: "GPU cloud infrastructure with some GPU instances in EU data centers",
    links: ["https://docs.coreweave.com/docs/platform/regions/general-access/eu-south/eu-south-03"]
  },
  {
    provider: "Genesis Cloud",
    website: "https://www.genesiscloud.com",
    companyHQ: "Germany",
    hqFlag: "🇩🇪",
    computeRegions: ["NO"],
    regionFlags: ["🇳🇴"],
    managedLLMs: false,
    gpuInstances: true,
    subjectToUSLaw: false,
    comment: "European GPU cloud provider with hourly billing",
    links: ["https://www.genesiscloud.com/pricing"]
  },
  {
    provider: "Google Cloud",
    website: "https://cloud.google.com",
    companyHQ: "United States",
    hqFlag: "🇺🇸",
    computeRegions: ["US", "EU", "APAC"],
    regionFlags: ["🇺🇸", "🇪🇺", "🌏"],
    managedLLMs: true,
    gpuInstances: true,
    subjectToUSLaw: true,
    comment: "Major US cloud provider, EU data regions, Gemini models",
    links: []
  },
  {
    provider: "Azure",
    website: "https://azure.microsoft.com",
    companyHQ: "United States",
    hqFlag: "🇺🇸",
    computeRegions: ["US", "EU", "APAC"],
    regionFlags: ["🇺🇸", "🇪🇺", "🌏"],
    managedLLMs: true,
    gpuInstances: true,
    subjectToUSLaw: true,
    comment: "Major US cloud provider, EU data regions, OpenAI models",
    links: []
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
      <CardContent className="pt-6">
        <div className="mb-4">
          <Input
            placeholder="Search providers..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="max-w-sm"
          />
        </div>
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
                      US Law / CLOUD Act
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
                  <TableCell className="font-medium">
                    <a
                      href={provider.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-blue-600 hover:text-blue-800 hover:underline"
                    >
                      {provider.provider}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </TableCell>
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
                      {provider.subjectToUSLaw ? "🇺🇸 US Law" : "🇪🇺 Not US law"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-xs">
                    {provider.comment}
                    {provider.links.length > 0 && (
                      <span className="ml-1">
                        {provider.links.map((link, index) => (
                          <a
                            key={index}
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-800 hover:underline ml-1"
                          >
                            [{index}]
                          </a>
                        ))}
                      </span>
                    )}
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