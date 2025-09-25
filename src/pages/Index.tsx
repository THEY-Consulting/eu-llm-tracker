import { Button } from "@/components/ui/button"
import { TrustChips } from "@/components/TrustChips"
import { RuntimeCard } from "@/components/RuntimeCard"
import { ComparisonTable } from "@/components/ComparisonTable"
import { ProvidersTable } from "@/components/ProvidersTable"
import { ArrowRight, Users, FileText, MessageCircle, BarChart3 } from "lucide-react"

const mockRuntimes = [
  {
    vendor: "OpenAI EU",
    logo: "",
    hostingType: "EU SaaS" as const,
    regions: ["DE", "NL"],
    models: ["GPT-4", "GPT-3.5"],
    verified: true
  },
  {
    vendor: "Anthropic EU", 
    logo: "",
    hostingType: "EU region" as const,
    regions: ["FR", "IE"],
    models: ["Claude 3.5", "Claude 3"],
    verified: true
  },
  {
    vendor: "Together AI",
    logo: "",
    hostingType: "EU SaaS" as const,
    regions: ["DE", "NL", "SE"],
    models: ["Llama 3.1", "Mixtral"],
    verified: false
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
            A community-maintained knowledge base of models and runtimes with EU data residency.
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
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
                Why run your LLM in the EU?
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                European businesses and developers increasingly choose EU-based LLM providers to ensure 
                data residency and GDPR compliance while reducing exposure to US CLOUD Act jurisdiction. 
                EU hosting also delivers lower latency for European users and aligns with upcoming 
                EU AI Act requirements. By supporting the European AI ecosystem, organizations can 
                maintain sovereignty over their data while accessing cutting-edge AI capabilities.
              </p>
            </div>
            
            {/* Visual Elements */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                {/* EU Shield */}
                <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center border border-primary/20 shadow-lg">
                  <div className="relative">
                    {/* EU Stars Pattern */}
                    <div className="w-16 h-16 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-8 relative">
                          {/* Simplified EU stars */}
                          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full"></div>
                          <div className="absolute top-1 right-0 w-1 h-1 bg-primary rounded-full"></div>
                          <div className="absolute top-3 right-0 w-1 h-1 bg-primary rounded-full"></div>
                          <div className="absolute bottom-1 right-0 w-1 h-1 bg-primary rounded-full"></div>
                          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full"></div>
                          <div className="absolute bottom-1 left-0 w-1 h-1 bg-primary rounded-full"></div>
                          <div className="absolute top-3 left-0 w-1 h-1 bg-primary rounded-full"></div>
                          <div className="absolute top-1 left-0 w-1 h-1 bg-primary rounded-full"></div>
                          <div className="absolute top-2 left-2 w-1 h-1 bg-primary rounded-full"></div>
                          <div className="absolute top-2 right-2 w-1 h-1 bg-primary rounded-full"></div>
                          <div className="absolute bottom-2 right-2 w-1 h-1 bg-primary rounded-full"></div>
                          <div className="absolute bottom-2 left-2 w-1 h-1 bg-primary rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Supporting Icons */}
                <div className="flex justify-center gap-6 mt-6">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center mb-2">
                      <div className="w-4 h-4 bg-success rounded-full"></div>
                    </div>
                    <span className="text-xs text-muted-foreground">GDPR</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center mb-2">
                      <div className="w-4 h-4 bg-accent rounded-full animate-pulse"></div>
                    </div>
                    <span className="text-xs text-muted-foreground">Low Latency</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mb-2">
                      <div className="w-4 h-4 bg-primary rounded-full"></div>
                    </div>
                    <span className="text-xs text-muted-foreground">AI Act</span>
                  </div>
                </div>
              </div>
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
            Verified providers offering LLM hosting with European data residency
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
            LLM Providers
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            An overview of major LLM infrastructure and hosting providers with a focus on their presence in Europe.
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