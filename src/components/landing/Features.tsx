import { 
  TrendingUp, 
  Target, 
  MessageCircle, 
  GraduationCap, 
  Shield,
  ArrowRight,
  Zap
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: TrendingUp,
    title: "Wealth Wellness Index",
    description: "Monitor your economic vitality in real-time with an intelligent rating system that evaluates your spending efficiency and saving potential",
    gradient: "from-primary to-primary-light",
    glowColor: "shadow-glow",
  },
  {
    icon: Target,
    title: "Precision Goal Planning ",
    description: "Define your financial targets and let our algorithms design a custom roadmap with automated milestone tracking and savings reminders",
    gradient: "from-accent to-warning",
    glowColor: "shadow-glow-accent",
  },
  {
    icon: MessageCircle,
    title: "AI Financial Coach",
    description: "Chat with your personal AI coach for instant financial advice, budgeting tips, and guidance",
    gradient: "from-success to-primary",
    glowColor: "shadow-glow",
  },
];

const additionalFeatures = [
  {
    icon: GraduationCap,
    title: "Financial Education",
    description: "Interactive learning modules",
    details: [
      "Budgeting fundamentals",
      "Investment strategies",
      "Debt management",
    ],
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Your data is protected",
    details: [
      "256-bit encryption",
      "No data selling",
      "GDPR compliant",
    ],
  },
];

function Feature3DCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={cn(
        "card-3d group transition-all duration-700",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      )}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="card-3d-inner glass-card rounded-3xl p-8 h-full relative overflow-hidden">
        {/* Glow effect */}
        <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${feature.gradient} rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />
        
        {/* Icon */}
        <div className={`relative mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient} ${feature.glowColor}`}>
          <feature.icon className="h-8 w-8 text-primary-foreground" />
        </div>
        
        {/* Content */}
        <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
        <p className="text-muted-foreground mb-6 leading-relaxed">{feature.description}</p>
        
        {/* CTA */}
        <button className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all group-hover:gap-3">
          Learn more
          <ArrowRight className="h-4 w-4" />
        </button>

        {/* Bottom border glow */}
        <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-[2px] bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      </div>
    </div>
  );
}

// function AdditionalFeatureCard({ feature, index }: { feature: typeof additionalFeatures[0]; index: number }) {
//   const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

//   return (
//     <div
//       ref={ref}
//       className={cn(
//         "glass-card rounded-3xl p-8 group hover:border-primary/30 transition-all duration-700",
//         isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
//       )}
//       style={{ transitionDelay: `${300 + index * 150}ms` }}
//     >
//       <div className="flex gap-6">
//         <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/20">
//           <feature.icon className="h-7 w-7 text-primary" />
//         </div>
//         <div>
//           <h3 className="mb-2 text-lg font-bold text-foreground">{feature.title}</h3>
//           <p className="mb-4 text-muted-foreground">{feature.description}</p>
//           <ul className="space-y-2">
//             {feature.details.map((detail) => (
//               <li key={detail} className="flex items-center gap-3 text-sm text-muted-foreground">
//                 <Zap className="h-3 w-3 text-accent" />
//                 {detail}
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// }

export function Features() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();

  return (
    <section id="features" className="relative px-4 py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container relative mx-auto max-w-6xl">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={cn(
            "mb-20 text-center transition-all duration-700",
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-primary mb-6">
            <Zap className="h-4 w-4" />
            Powerful Features
          </div>
          <h2 className="mb-6 text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
            Everything You Need to{" "}
            <span className="text-gradient">Master Your Money</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Powerful AI-driven tools designed to help you understand, track, and grow your finances
          </p>
        </div>

        {/* Main Features - 3D Cards */}
        <div className="mb-20 grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <Feature3DCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>

        {/* Additional Features */}
        {/* <div className="grid gap-8 md:grid-cols-2">
          {additionalFeatures.map((feature, index) => (
            <AdditionalFeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div> */}
      </div>
    </section>
  );
}
