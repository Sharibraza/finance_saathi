import { Star, Quote } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    name: "Prashant Sharma",
    role: "Software Engineer",
    avatar: "PS",
    content: "FinanceSaathi helped me understand investments better than any book. The AI coach explains complex concepts in simple terms.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    role: "Business Owner",
    avatar: "RV",
    content: "Finally, a financial app that understands Indian context! The goal tracking feature helped me save for my daughter's education.",
    rating: 5,
  },
  {
    name: "Aniket Patel",
    role: "Doctor",
    avatar: "AP",
    content: "The personalized insights are incredibly accurate. I've increased my savings by 40% in just 6 months using this platform.",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    role: "Marketing Manager",
    avatar: "VS",
    content: "The consultant matching feature connected me with the perfect advisor for my retirement planning. Highly recommended!",
    rating: 5,
  },
];

export function Testimonials() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation({ threshold: 0.05 });

  return (
    <section id="testimonials" className="relative py-24 px-4 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div
          ref={headerRef}
          className={cn(
            "text-center mb-16 transition-all duration-700",
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Loved by <span className="text-gradient">10,000+</span> Users
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            See what our community says about their financial transformation journey
          </p>
        </div>

        <div
          ref={gridRef}
          className={cn(
            "grid md:grid-cols-2 gap-6 transition-all duration-700 delay-200",
            gridVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="card-3d group"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="card-3d-inner glass-card rounded-2xl p-6 h-full">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                  <Quote className="w-8 h-8 text-primary/30" />
                </div>
                
                <p className="text-foreground/90 mb-4 leading-relaxed">
                  "{testimonial.content}"
                </p>
                
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
