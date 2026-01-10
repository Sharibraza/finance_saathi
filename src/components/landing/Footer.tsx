import { Link } from "react-router-dom";
import { Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border/50 px-4 py-16">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-glow transition-transform duration-300 group-hover:scale-110">
              <span className="text-lg font-bold text-primary-foreground">₹</span>
            </div>
            <span className="text-xl font-bold text-foreground">
              Finance<span className="text-gradient">Saathi</span>
            </span>
          </Link>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a 
              href="#" 
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/50 text-muted-foreground hover:bg-primary/20 hover:text-primary transition-colors"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a 
              href="#" 
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/50 text-muted-foreground hover:bg-primary/20 hover:text-primary transition-colors"
            >
              <Github className="h-5 w-5" />
            </a>
            <a 
              href="#" 
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/50 text-muted-foreground hover:bg-primary/20 hover:text-primary transition-colors"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            © 2025 FinanceSaathi. Made with ❤️ by Muhammad_sharib
          </p>
        </div>
      </div>
    </footer>
  );
}