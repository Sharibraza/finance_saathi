import { Wallet } from "lucide-react";
interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}
export function Logo({
  size = "md",
  showText = true
}: LogoProps) {
  const iconSizes = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10"
  };
  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl"
  };
  return <div className="flex items-center gap-2">
      <div className="flex items-center justify-center rounded-lg bg-primary p-1.5">
        <Wallet className={`${iconSizes[size]} text-primary-foreground`} />
      </div>
      {showText && <div className="flex flex-col">
          <span className={`${textSizes[size]} font-bold text-foreground`}>FinanceSaathi</span>
          <span className="text-xs text-muted-foreground">AI Financial Companion</span>
        </div>}
    </div>;
}