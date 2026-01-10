import { Shield, Users, Award, Zap } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

const values = [
  {
    icon: Shield,
    title: "Trust & Security",
    description: "Bank-grade encryption protects your financial data. Your privacy is our priority.",
  },
  {
    icon: Users,
    title: "Community First",
    description: "Built by Indians, for Indians. We understand local financial needs and challenges.",
  },
  {
    icon: Award,
    title: "Expert Backed",
    description: "Our AI is trained by certified financial planners with decades of experience.",
  },
  {
    icon: Zap,
    title: "Always Innovating",
    description: "Constantly improving with latest AI technology to serve you better.",
  },
];

export function About() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: valuesRef, isVisible: valuesVisible } = useScrollAnimation({ threshold: 0.05 });

  return (
    <section id="about" className="relative py-24 px-4 overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div>
            <div
              ref={headerRef}
              className={cn(
                "transition-all duration-700",
                headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              )}
            >
              <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
                About Us
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                Your Financial{" "}
                <span className="text-gradient">Success Partner</span>
              </h2>
            </div>

            <div
              ref={contentRef}
              className={cn(
                "transition-all duration-700 delay-200",
                contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              )}
            >
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                FinanceSaathi was born from a simple belief: everyone deserves access to 
                quality financial guidance. We combine cutting-edge AI technology with 
                deep understanding of Indian financial landscape.
              </p>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Our mission is to democratize financial literacy and empower millions 
                of Indians to take control of their financial future.
              </p>

              <div className="flex gap-8">
                <div>
                  <h4 className="text-3xl font-bold text-primary">50K+</h4>
                  <p className="text-muted-foreground text-sm">Active Users</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-accent">₹100Cr+</h4>
                  <p className="text-muted-foreground text-sm">Goals Tracked</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-success">4.9★</h4>
                  <p className="text-muted-foreground text-sm">User Rating</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Values */}
          <div
            ref={valuesRef}
            className={cn(
              "grid grid-cols-2 gap-4 transition-all duration-700 delay-300",
              valuesVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            )}
          >
            {values.map((value, index) => (
              <div
                key={index}
                className="card-3d group"
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                <div className="card-3d-inner glass-card rounded-2xl p-6 h-full text-center">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">{value.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
