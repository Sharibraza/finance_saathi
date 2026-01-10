import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

export function CTA() {
  return (
    <section className="relative px-4 py-32 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container relative mx-auto max-w-4xl">
        <div className="glass-card rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-primary/20 to-transparent rounded-tl-3xl" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-accent/20 to-transparent rounded-br-3xl" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-medium text-accent mb-6">
              <Sparkles className="h-4 w-4" />
              Start Free Today
            </div>

            <h2 className="mb-6 text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
              Ready to Transform{" "}
              <span className="text-gradient">Your Finances?</span>
            </h2>
            
            <p className="mx-auto mb-10 max-w-xl text-lg text-muted-foreground">
              Join thousands of users who have improved their financial health with FinanceSaathi's 
              AI-powered coaching platform.
            </p>
            
            <Button 
              asChild 
              size="lg" 
              className="h-14 gap-2 gradient-accent px-10 text-base font-semibold text-accent-foreground shadow-glow-accent hover:scale-105 transition-transform"
            >
              <Link to="/auth/register">
                Get Started Free
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            
            <p className="mt-8 text-sm text-muted-foreground">
              Free forever • No hidden fees • Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}