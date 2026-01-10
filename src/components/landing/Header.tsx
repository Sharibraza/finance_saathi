import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Globe, Sparkles } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Header() {
  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl">
      <div className="glass rounded-2xl px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-glow transition-transform duration-300 group-hover:scale-110">
              <span className="text-lg font-bold text-primary-foreground">₹</span>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/50 to-accent/50 blur-lg opacity-50" />
            </div>
            <span className="text-xl font-bold text-foreground">
              Finance<span className="text-gradient">Saathi</span>
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </a>
            <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Language Selector */}
            <Select defaultValue="en">
              <SelectTrigger className="w-auto gap-2 border-0 bg-secondary/50 text-foreground hover:bg-secondary/80 backdrop-blur-sm">
                <Globe className="h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="glass border-border/50">
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="hi">हिंदी</SelectItem>
                <SelectItem value="mr">मराठी</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="ghost" asChild className="text-foreground hover:bg-secondary/50">
              <Link to="/auth/login">Sign In</Link>
            </Button>
            
            <Button asChild className="gradient-accent text-accent-foreground font-semibold shadow-glow-accent hover:scale-105 transition-transform">
              <Link to="/auth/register" className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Get Started
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
