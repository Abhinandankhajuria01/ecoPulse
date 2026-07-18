import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf, TrendingDown, Target, Zap } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main role="main" className="flex-1">
        <section className="relative overflow-hidden py-20 sm:py-32 lg:pb-32 xl:pb-36">
          <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
            <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-primary to-secondary opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }}></div>
          </div>
          
          <div className="container mx-auto px-4 text-center">
            <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold text-primary ring-1 ring-inset ring-primary/20 mb-8 glass">
              <Leaf className="mr-2 h-4 w-4" />
              Join 10,000+ active sustainability trackers
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl mb-6">
              Small Actions.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Measurable Impact.</span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg leading-8 text-muted-foreground mb-10">
              Understand, track, and reduce your environmental footprint with automated emission analytics and tailored sustainability advisory.
            </p>
            <div className="flex items-center justify-center gap-x-6">
              <Link href="/dashboard">
                <Button size="lg" className="rounded-full px-8 h-14 text-lg bg-primary hover:bg-primary/90">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="#features">
                <Button variant="ghost" size="lg" className="rounded-full px-8 h-14 text-lg">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section id="features" className="py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Comprehensive Carbon Intelligence</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our platform streamlines environmental tracking by converting everyday activities into precise emission metrics.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="glass-card p-8 rounded-3xl relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Zap className="w-24 h-24 text-primary" />
                </div>
                <div className="bg-primary/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Natural Language Processing</h3>
                <p className="text-muted-foreground">Log everyday activities naturally. Intelligent processing converts conversational input into precise emission metrics and automatically classifies entries.</p>
              </div>

              <div className="glass-card p-8 rounded-3xl relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <TrendingDown className="w-24 h-24 text-secondary" />
                </div>
                <div className="bg-secondary/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                  <TrendingDown className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Personalized Advisory</h3>
                <p className="text-muted-foreground">Receive actionable, domain-tailored recommendations to lower your footprint based on historical trends and daily patterns.</p>
              </div>

              <div className="glass-card p-8 rounded-3xl relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Target className="w-24 h-24 text-primary" />
                </div>
                <div className="bg-primary/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Progression & Challenges</h3>
                <p className="text-muted-foreground">Advance through sustainability tiers by completing curated daily challenges and maintaining consistent tracking habits.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="py-12 border-t border-border/40 text-center text-muted-foreground">
        <p>© 2026 EcoPulse. All rights reserved.</p>
      </footer>
    </div>
  );
}
