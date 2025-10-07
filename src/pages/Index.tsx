import { Button } from "@/components/ui/button"
import { TrustChips } from "@/components/TrustChips"
import { RuntimeCard } from "@/components/RuntimeCard"
import { ComparisonTable } from "@/components/ComparisonTable"
import { ProvidersTable } from "@/components/ProvidersTable"
import { ArrowRight, Users, FileText, MessageCircle, BarChart3 } from "lucide-react"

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
            <Button variant="hero" size="lg" className="text-lg px-8 py-4">
              Browse EU Runtimes
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-4">
              Contribute Data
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

          <ul className="text-left max-w-2xl mx-auto mb-8 space-y-3 text-lg text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
              <span>Ensure <strong>data residency</strong> within the European Union</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
              <span>Maintain <strong>GDPR compliance</strong> and prepare for <strong>AI Act</strong> requirements</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
              <span>Avoid exposure to <strong>U.S. CLOUD Act</strong> jurisdiction, if relevant</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
              <span>Benefit from <strong>lower latency</strong> for European users</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
              <span>Support the <strong>European AI ecosystem</strong> and local innovation</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
              <span>Preserve <strong>data sovereignty</strong> while accessing <strong>state-of-the-art AI models</strong></span>
            </li>
          </ul>

          {/* Compliance Badges */}
          <div className="flex flex-wrap justify-center gap-3">
            <div className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20">
              GDPR
            </div>
            <div className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium border border-accent/20">
              AI Act
            </div>
            <div className="px-4 py-2 bg-success/10 text-success rounded-full text-sm font-medium border border-success/20">
              Data Residency
            </div>
            <div className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20">
              Low Latency
            </div>
            <div className="px-4 py-2 bg-muted/50 text-muted-foreground rounded-full text-sm font-medium border border-border">
              EU Sovereignty
            </div>
          </div>
        </div>
      </section>

      {/* Featured Runtimes */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured EU Runtimes
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Not sure which provider to choose? We have highlighted three proven options to consider when getting started.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockRuntimes.map((runtime, index) => (
            <RuntimeCard key={index} {...runtime} />
          ))}
        </div>
      </section>

      {/* LLM Providers */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            LLM Hosting Providers
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            An overview of LLM infrastructure and hosting providers that offer European compute or data residency.
          </p>
        </div>

        <ProvidersTable />
      </section>

      {/* Model Comparison Teaser */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Model Comparison
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Compare performance, pricing, and availability across EU-hosted models
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <ComparisonTable />
        </div>
      </section>

      {/* How We Verify */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
            How We Verify
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our methodology combines public documentation analysis, Data Processing Agreements (DPAs) review,
            and community submissions to ensure accuracy and transparency.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-primary/10 rounded-lg flex items-center justify-center">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Public Docs</h3>
              <p className="text-muted-foreground text-sm">Official documentation and compliance statements</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-accent/10 rounded-lg flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">DPA Analysis</h3>
              <p className="text-muted-foreground text-sm">Data Processing Agreements and GDPR compliance</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-success/10 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-success" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Community</h3>
              <p className="text-muted-foreground text-sm">Verified submissions from the community</p>
            </div>
          </div>

          <Button variant="accent" size="lg">
            <MessageCircle className="mr-2 h-5 w-5" />
            Contribute a Vendor
          </Button>
        </div>
      </section>

      {/* Company Promotion */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-subtle/50 backdrop-blur-sm rounded-2xl p-8 shadow-elegant border border-border/20">
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Logo space */}
              <div className="flex-shrink-0">
                <div className="w-24 h-24 bg-muted/50 rounded-xl border border-border/30 flex items-center justify-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="text-primary font-bold text-xl">[C]</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                  Need help with Cloud & AI?
                </h3>
                <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                  [Company Name] maintains this knowledge base and also supports organizations with practical cloud and AI consulting across Europe.
                </p>
                <Button variant="outline" size="lg" className="group" asChild>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    Learn more at [Company Name]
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
              Open, community-driven knowledge base for EU data residency in AI.
            </p>

            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <button className="text-muted-foreground hover:text-primary transition-colors">
                About
              </button>
              <button className="text-muted-foreground hover:text-primary transition-colors">
                Methodology
              </button>
              <button className="text-muted-foreground hover:text-primary transition-colors">
                Contact
              </button>
              <button className="text-muted-foreground hover:text-primary transition-colors">
                Update Log
              </button>
            </div>

            <div className="mt-6 pt-6 border-t border-border text-xs text-muted-foreground">
              <p>Community-maintained • Open source • Updated regularly</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Index