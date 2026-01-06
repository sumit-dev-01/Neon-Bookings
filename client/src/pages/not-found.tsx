import { Link } from "wouter";
import { AlertTriangle } from "lucide-react";
import { NeonButton } from "@/components/NeonButton";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4 relative overflow-hidden">
      <div className="fixed inset-0 bg-grid-pattern opacity-[0.05] pointer-events-none" />
      
      <div className="relative z-10 max-w-md w-full text-center space-y-6 bg-card/50 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl">
        <div className="w-20 h-20 bg-destructive/10 rounded-full flex items-center justify-center mx-auto text-destructive animate-pulse">
          <AlertTriangle size={40} />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-foreground font-display">404</h1>
          <h2 className="text-xl font-medium text-muted-foreground">Page Not Found</h2>
          <p className="text-muted-foreground/80">
            The coordinates you entered led to an empty sector. Let's get you back to base.
          </p>
        </div>

        <Link href="/" className="inline-block w-full">
          <NeonButton className="w-full">
            Return Home
          </NeonButton>
        </Link>
      </div>
    </div>
  );
}
