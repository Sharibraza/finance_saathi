import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Suspense } from "react";
import { Hero3DScene } from "./Hero3DScene";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden px-4 mt-6 pt-32 pb-16">
      {/* 3D Background Scene - Elements on sides */}
      <Suspense fallback={null}>
        <Hero3DScene />
      </Suspense>

      {/* Subtle gradient overlays - don't hide 3D */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-radial from-transparent via-transparent to-background/80" />

      <div className="container relative z-10 mx-auto max-w-4xl text-center">
        {/* Badge */}
        <div className="mb-10 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-2.5 text-sm font-medium text-primary backdrop-blur-sm">
          <Sparkles className="h-4 w-4" />
          <span>AI-Powered Financial Guidance</span>
        </div>

        {/* Headline */}
        <h1 className="mb-8 text-5xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl">
           Master Your Money with Smartest{" "}
          <span className="text-gradient">
            AI Financial Companion
          </span>
        </h1>

        {/* Subheadline */}
        <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
           From daily earners to long-term savers, empower your financial journey with automated tracking, personalized coaching, and wealth-building insights.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
          <Button 
            asChild 
            size="lg" 
            className="h-14 gap-2 gradient-accent px-8 text-base font-semibold text-accent-foreground shadow-glow-accent transition-all duration-300 hover:scale-105"
          >
            <Link to="/auth/register">
              Start Your Journey Free
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
          <Button 
            asChild 
            variant="outline" 
            size="lg" 
            className="h-14 gap-2 border-2 border-primary/50 bg-primary/10 px-8 text-base font-semibold text-foreground backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-primary/20 hover:border-primary"
          >
            <Link to="/auth/login" className="flex items-center gap-2">
              Sign in
            </Link>
          </Button>
        </div>

        {/* Trust badges */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
            No credit card required
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Get started in 2 minutes
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            10,000+ happy users
          </div>
        </div>
      </div>
    </section>
  );
}
