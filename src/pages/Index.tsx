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
                {/* Europe Map with Connected Nodes */}
                <div className="w-80 h-64 mx-auto">
                  <svg 
                    viewBox="0 0 320 200" 
                    className="w-full h-full" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Europe Outline - Simplified */}
                    <path
                      d="M50 80 Q60 60 80 65 Q100 50 130 55 Q160 45 190 50 Q220 55 240 70 Q260 80 270 100 Q275 120 265 140 Q250 160 220 165 Q180 170 140 165 Q100 160 70 150 Q50 130 45 110 Q40 90 50 80 Z"
                      fill="none"
                      stroke="hsl(var(--border))"
                      strokeWidth="1.5"
                      className="opacity-30"
                    />
                    
                    {/* Connection Lines */}
                    <g className="opacity-60">
                      {/* Berlin to Paris */}
                      <line x1="160" y1="85" x2="120" y2="105" stroke="hsl(var(--primary))" strokeWidth="1" className="animate-pulse" strokeDasharray="2,2" />
                      {/* Paris to Amsterdam */}
                      <line x1="120" y1="105" x2="135" y2="75" stroke="hsl(var(--primary))" strokeWidth="1" className="animate-pulse" strokeDasharray="2,2" />
                      {/* Berlin to Stockholm */}
                      <line x1="160" y1="85" x2="175" y2="55" stroke="hsl(var(--primary))" strokeWidth="1" className="animate-pulse" strokeDasharray="2,2" />
                      {/* Paris to Madrid */}
                      <line x1="120" y1="105" x2="95" y2="135" stroke="hsl(var(--primary))" strokeWidth="1" className="animate-pulse" strokeDasharray="2,2" />
                      {/* Berlin to Vienna */}
                      <line x1="160" y1="85" x2="170" y2="110" stroke="hsl(var(--primary))" strokeWidth="1" className="animate-pulse" strokeDasharray="2,2" />
                      {/* Amsterdam to Frankfurt */}
                      <line x1="135" y1="75" x2="145" y2="90" stroke="hsl(var(--primary))" strokeWidth="1" className="animate-pulse" strokeDasharray="2,2" />
                    </g>
                    
                    {/* City Nodes */}
                    <g>
                      {/* Berlin */}
                      <circle cx="160" cy="85" r="4" fill="hsl(var(--primary))" className="animate-pulse">
                        <animate attributeName="r" values="4;6;4" dur="3s" repeatCount="indefinite" />
                      </circle>
                      
                      {/* Paris */}
                      <circle cx="120" cy="105" r="4" fill="hsl(var(--accent))" className="animate-pulse">
                        <animate attributeName="r" values="4;6;4" dur="2.5s" repeatCount="indefinite" />
                      </circle>
                      
                      {/* Amsterdam */}
                      <circle cx="135" cy="75" r="3" fill="hsl(var(--success))" className="animate-pulse">
                        <animate attributeName="r" values="3;5;3" dur="2.8s" repeatCount="indefinite" />
                      </circle>
                      
                      {/* Stockholm */}
                      <circle cx="175" cy="55" r="3" fill="hsl(var(--primary))" className="animate-pulse">
                        <animate attributeName="r" values="3;5;3" dur="3.2s" repeatCount="indefinite" />
                      </circle>
                      
                      {/* Madrid */}
                      <circle cx="95" cy="135" r="3" fill="hsl(var(--accent))" className="animate-pulse">
                        <animate attributeName="r" values="3;5;3" dur="2.7s" repeatCount="indefinite" />
                      </circle>
                      
                      {/* Vienna */}
                      <circle cx="170" cy="110" r="3" fill="hsl(var(--success))" className="animate-pulse">
                        <animate attributeName="r" values="3;5;3" dur="3.1s" repeatCount="indefinite" />
                      </circle>
                      
                      {/* Frankfurt */}
                      <circle cx="145" cy="90" r="3" fill="hsl(var(--primary))" className="animate-pulse">
                        <animate attributeName="r" values="3;5;3" dur="2.9s" repeatCount="indefinite" />
                      </circle>
                    </g>
                    
                    {/* Data Flow Animation */}
                    <g className="opacity-40">
                      <circle r="2" fill="hsl(var(--primary))">
                        <animateMotion dur="4s" repeatCount="indefinite">
                          <path d="M160 85 Q140 95 120 105" />
                        </animateMotion>
                      </circle>
                      <circle r="1.5" fill="hsl(var(--accent))">
                        <animateMotion dur="3.5s" repeatCount="indefinite">
                          <path d="M135 75 Q150 80 160 85" />
                        </animateMotion>
                      </circle>
                    </g>
                  </svg>
                </div>
                
                {/* City Labels */}
                <div className="flex justify-center gap-4 mt-4 text-xs text-muted-foreground">
                  <span>Berlin</span>
                  <span>•</span>
                  <span>Paris</span>
                  <span>•</span>
                  <span>Amsterdam</span>
                  <span>•</span>
                  <span>Stockholm</span>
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