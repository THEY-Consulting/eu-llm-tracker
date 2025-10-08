import { Button } from "@/components/ui/button"
import { TrustChips } from "@/components/TrustChips"
import { RuntimeCard } from "@/components/RuntimeCard"
import { ComparisonTable } from "@/components/ComparisonTable"
import { ProvidersTable } from "@/components/ProvidersTable"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Users, FileText, MessageCircle, BarChart3, Database, ShieldCheck, Ban, Zap, Sprout, Lock, Github } from "lucide-react"
import theyLogo from "@/assets/they-consulting-logo.png"

const mockRuntimes = [
  {
    vendor: "Azure with OpenAI models",
    logo: "",
    comment: "Microsoft Azure is one of the major cloud providers on the market. The company is headquartered in the US but allows to run LLMs privately in EU regions. Azure offers OpenAI's models which are among the best LLMs available.",
    hostingType: "US cloud with EU regions" as const,
    regions: ["US", "EU", "Global"],
    models: ["GPT-5", "GPT-4"],
    verified: true
  },
  {
    vendor: "Mistral AI",
    logo: "",
    comment: "French AI company Mistral AI is considered by some to be Europe's hope for having a local, competitive AI champion. They offer their own LLMs through an API, fully hosted in Europe ",
    hostingType: "Full European LLM offering" as const,
    regions: ["EU", "US"],
    models: ["Mistral models"],
    verified: true
  },
  {
    vendor: "IONOS Cloud",
    logo: "",
    comment: "IONOS is based in Germany and offers easy LLM access via an API, paid per million tokens. Models include a selection of major open source models at different pricing levels",
    hostingType: "Run open source models in EU" as const,
    regions: ["FR", "IE"],
    models: ["Llama 3 models", "gpt-oss-120b", "Mistral models"],
    verified: true
  }
]

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-6">
            Which LLMs really run in Europe?
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            A knowledge base of models and runtimes with EU data residency.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button
              variant="hero"
              size="lg"
              className="text-lg px-8 py-4"
              onClick={() => document.getElementById('providers')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Browse EU Runtimes
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-4" asChild>
              <a href="https://github.com/THEY-Consulting/eu-llm-tracker" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-5 w-5" />
                Contribute Data
              </a>
            </Button>
          </div>

          <TrustChips />
        </div>
      </section>

      {/* Why EU Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
            Why run your LLM in the EU?
          </h2>

          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Whether by choice or legal requirement, many organizations now keep their AI workloads in the EU to ensure compliance, lower latency, and maintain control over their data.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-primary/10 rounded-lg flex items-center justify-center">
                <Database className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Data Residency</h3>
              <p className="text-muted-foreground text-sm">Ensure data residency within the European Union</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-primary/10 rounded-lg flex items-center justify-center">
                <ShieldCheck className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">GDPR & AI Act</h3>
              <p className="text-muted-foreground text-sm">Maintain GDPR compliance and prepare for AI Act requirements</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-primary/10 rounded-lg flex items-center justify-center">
                <Ban className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">No U.S. CLOUD Act</h3>
              <p className="text-muted-foreground text-sm">Avoid exposure to U.S. CLOUD Act jurisdiction, if relevant</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-primary/10 rounded-lg flex items-center justify-center">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Lower Latency</h3>
              <p className="text-muted-foreground text-sm">Benefit from lower latency for European users</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-primary/10 rounded-lg flex items-center justify-center">
                <Sprout className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">EU AI Ecosystem</h3>
              <p className="text-muted-foreground text-sm">Support the European AI ecosystem and local innovation</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-primary/10 rounded-lg flex items-center justify-center">
                <Lock className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Data Sovereignty</h3>
              <p className="text-muted-foreground text-sm">Preserve data sovereignty while accessing state-of-the-art AI models</p>
            </div>
          </div>

        </div>
      </section>

      {/* LLM Providers */}
      <section id="providers" className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            LLM Hosting Providers
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            An overview of LLM infrastructure and hosting providers that offer European compute or data residency.
          </p>
        </div>

        <ProvidersTable />
        
        <div className="max-w-4xl mx-auto mt-8">
          <div className="bg-muted/50 rounded-lg p-6 border border-border/50">
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong className="text-foreground">Disclaimer:</strong> The information provided here is based on publicly available research and is intended for informational purposes. For critical business decisions, we recommend verifying the current status directly with the providers. If you spot any errors or notice an important vendor is missing, we invite you to contribute via our{" "}
              <a 
                href="https://github.com/THEY-Consulting/eu-llm-tracker" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline inline-flex items-center gap-1"
              >
                GitHub repository
                <Github className="h-3 w-3" />
              </a>.
            </p>
          </div>

          <div className="bg-card rounded-lg p-6 border border-border mt-6 text-center">
            <h3 className="font-heading font-semibold text-lg text-foreground mb-3">
              Help Keep This Resource Accurate
            </h3>
            <p className="text-muted-foreground mb-4 max-w-2xl mx-auto">
              This is a community-driven project. Know of a provider we missed? Found outdated information? Your contributions help everyone make better decisions.
            </p>
            <Button variant="outline" size="default" className="group" asChild>
              <a href="https://github.com/THEY-Consulting/eu-llm-tracker" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" />
                Contribute on GitHub
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Company Promotion */}
      <section className="container mx-auto px-4 py-16" >
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl p-8 shadow-md border border-border/10">
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Logo space */}
              <div className="flex-shrink-0">
                <img
                  src={theyLogo}
                  alt="they Consulting logo"
                  className="w-24 h-24 rounded-xl"
                />
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left" >
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                  Need help with Cloud & AI?
                </h3>
                <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                  The team at <a href="https://they-consulting.de">they Consulting</a> maintains this knowledge base. We support organizations both large and small with practical cloud and AI consulting across Europe.
                </p>
                <Button variant="outline" size="lg" className="group" asChild>
                  <a href="https://they-consulting.de" target="_blank" rel="noopener noreferrer">
                    Learn more at they-consulting.de
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <h3 className="font-heading font-bold text-xl text-card-foreground mb-4">
              EU LLM Hosting Tracker
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Open knowledge base for EU data residency in AI.
            </p>

            <div className="mt-6 pt-6 border-t border-border text-xs text-muted-foreground">
              <p>
                Maintained by <a href="https://they-consulting.de" target="_blank">they Consulting</a> • <a href="https://www.they-consulting.de/impressum-datenschutz.html">Imprint</a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Index