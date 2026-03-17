import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Shield, Network, Activity, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none" />
      
      <header className="mb-12 relative">
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 bg-primary/20 rounded-xl border border-primary/30 mr-3">
            <Shield className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl font-bold font-headline tracking-tight">
            FortiLink <span className="text-primary">Dash</span>
          </h1>
        </div>
        <p className="text-muted-foreground text-lg max-w-md mx-auto">
          Secure, real-time management dashboard for your FortiGate 50E infrastructure.
        </p>
      </header>

      <main className="grid gap-8 max-w-5xl w-full grid-cols-1 md:grid-cols-3 mb-16 relative">
        <div className="bg-card p-8 rounded-2xl border border-border flex flex-col items-center">
          <div className="p-4 bg-accent/10 rounded-full mb-4">
            <Network className="w-8 h-8 text-accent" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Live Status</h3>
          <p className="text-sm text-muted-foreground">Monitor all physical and logical interfaces with real-time operational feedback.</p>
        </div>
        
        <div className="bg-card p-8 rounded-2xl border border-border flex flex-col items-center">
          <div className="p-4 bg-primary/10 rounded-full mb-4">
            <Activity className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Active Control</h3>
          <p className="text-sm text-muted-foreground">Remotely administrative up or down interfaces directly from your secure web panel.</p>
        </div>

        <div className="bg-card p-8 rounded-2xl border border-border flex flex-col items-center">
          <div className="p-4 bg-accent/10 rounded-full mb-4">
            <Shield className="w-8 h-8 text-accent" />
          </div>
          <h3 className="text-xl font-semibold mb-2">AI Insights</h3>
          <p className="text-sm text-muted-foreground">Leverage GenAI to instantly summarize complex 'show run' configurations into readable reports.</p>
        </div>
      </main>

      <div className="relative">
        <Link href="/dashboard">
          <Button size="lg" className="h-14 px-10 text-lg rounded-full font-semibold shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95">
            Access Dashboard
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </Link>
      </div>

      <footer className="mt-24 text-muted-foreground text-xs">
        <p>© 2024 FortiLink Dash. Professional Network Management Tool.</p>
      </footer>
    </div>
  );
}