import { TrendingUp, Users, Target, Star } from "lucide-react";

const stats = [
  { value: "10K+", label: "Active Users", icon: Users, gradient: "from-primary to-primary-light" },
  { value: "₹2Cr+", label: "Money Saved", icon: TrendingUp, gradient: "from-success to-primary" },
  { value: "95%", label: "Goal Success Rate", icon: Target, gradient: "from-accent to-warning" },
  { value: "4.9★", label: "User Rating", icon: Star, gradient: "from-warning to-accent" },
];

export function Stats() {
  return (
    <section className="relative px-4 py-24">
      <div className="container mx-auto max-w-5xl">
        <h2 className="mb-16 text-center text-3xl font-bold text-foreground md:text-4xl">
          Trusted by{" "}
          <span className="text-gradient">Financial Learners</span>
        </h2>
        
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((stat) => (
            <div 
              key={stat.label} 
              className="glass-card rounded-2xl p-6 text-center group hover:border-primary/30 transition-all duration-300"
            >
              <div className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${stat.gradient} opacity-80 group-hover:opacity-100 transition-opacity`}>
                <stat.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="mb-2 text-3xl font-bold text-gradient md:text-4xl">
                {stat.value}
              </div>
              <div className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}