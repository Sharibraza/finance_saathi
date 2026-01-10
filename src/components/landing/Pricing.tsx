import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter",
    price: "Free",
    description: "Perfect for getting started with financial planning",
    features: [
      "Basic AI financial coaching",
      "Track up to 3 goals",
      "Monthly insights report",
      "Community access",
      "Basic expense tracking",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    price: "₹499",
    period: "/month",
    description: "For serious wealth builders",
    features: [
      "Unlimited AI coaching sessions",
      "Unlimited goal tracking",
      "Weekly personalized insights",
      "Portfolio analysis",
      "Tax optimization tips",
      "Priority support",
      "Consultant matching",
    ],
    cta: "Start Pro Trial",
    popular: true,
  },
  {
    name: "Family",
    price: "₹999",
    period: "/month",
    description: "Complete solution for your family",
    features: [
      "Everything in Pro",
      "Up to 5 family members",
      "Family financial dashboard",
      "Joint goal planning",
      "Estate planning guidance",
      "Dedicated advisor",
      "Annual review session",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export function Pricing() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation({ threshold: 0.05 });

  return (
    <section id="pricing" className="relative py-24 px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div
          ref={headerRef}
          className={cn(
            "text-center mb-16 transition-all duration-700",
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Pricing
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Simple, <span className="text-gradient">Transparent</span> Pricing
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Start free and upgrade as you grow. No hidden fees, cancel anytime.
          </p>
        </div>

        <div
          ref={gridRef}
          className={cn(
            "grid md:grid-cols-3 gap-6 transition-all duration-700 delay-200",
            gridVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          {plans.map((plan, index) => (
            <div
              key={index}
              className={cn(
                "card-3d group relative",
                plan.popular && "md:-mt-4 md:mb-4"
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full gradient-accent text-sm font-semibold text-accent-foreground shadow-glow-accent">
                    <Sparkles className="w-4 h-4" />
                    Most Popular
                  </span>
                </div>
              )}
              <div
                className={cn(
                  "card-3d-inner rounded-2xl p-8 h-full flex flex-col",
                  plan.popular
                    ? "glass-card border-2 border-primary/30"
                    : "glass-card"
                )}
              >
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm">{plan.description}</p>
                </div>

                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  {plan.period && (
                    <span className="text-muted-foreground">{plan.period}</span>
                  )}
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-success shrink-0 mt-0.5" />
                      <span className="text-foreground/90 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  className={cn(
                    "w-full h-12 font-semibold transition-all duration-300 hover:scale-105",
                    plan.popular
                      ? "gradient-primary text-primary-foreground shadow-glow"
                      : "bg-secondary text-foreground hover:bg-secondary/80"
                  )}
                >
                  <Link to="/auth/register">{plan.cta}</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
