import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Briefcase } from "lucide-react";

const holdings = [
  { symbol: "AAPL", name: "Apple Inc.", quantity: 10, avgPrice: 175.50, currentPrice: 278.85, sentiment: "Neutral" },
  { symbol: "TSLA", name: "Tesla Inc.", quantity: 5, avgPrice: 180.00, currentPrice: 430.17, sentiment: "Positive" },
];

const Portfolio = () => {
  const totalValue = holdings.reduce((s, h) => s + h.quantity * h.currentPrice, 0);
  const totalCost = holdings.reduce((s, h) => s + h.quantity * h.avgPrice, 0);
  const totalPL = ((totalValue - totalCost) / totalCost * 100).toFixed(2);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Stock Portfolio</h1>
        <p className="text-muted-foreground">Track your investments and get AI analysis</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-0 shadow-md"><CardContent className="p-6 text-center"><Briefcase className="mx-auto mb-2 h-8 w-8 text-primary" /><p className="text-2xl font-bold">${totalValue.toLocaleString()}</p><p className="text-sm text-muted-foreground">Total Value</p></CardContent></Card>
        <Card className="border-0 shadow-md"><CardContent className="p-6 text-center"><p className="text-2xl font-bold">{holdings.length}</p><p className="text-sm text-muted-foreground">Total Stocks</p></CardContent></Card>
        <Card className="border-0 shadow-md"><CardContent className="p-6 text-center"><p className={`text-2xl font-bold ${Number(totalPL) >= 0 ? "text-success" : "text-destructive"}`}>+{totalPL}%</p><p className="text-sm text-muted-foreground">Average P/L</p></CardContent></Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {holdings.map(stock => {
          const totalVal = stock.quantity * stock.currentPrice;
          const pl = ((stock.currentPrice - stock.avgPrice) / stock.avgPrice * 100).toFixed(2);
          const isPositive = Number(pl) >= 0;
          return (
            <Card key={stock.symbol} className="border-0 shadow-md">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{stock.symbol}</CardTitle>
                  <span className={`rounded-full px-3 py-1 text-xs ${stock.sentiment === "Positive" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}`}>{stock.sentiment}</span>
                </div>
                <p className="text-sm text-muted-foreground">{stock.name}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><p className="text-muted-foreground">Quantity</p><p className="font-semibold">{stock.quantity}</p></div>
                  <div><p className="text-muted-foreground">Current Price</p><p className="font-semibold">${stock.currentPrice}</p></div>
                  <div><p className="text-muted-foreground">Total Value</p><p className="font-semibold">${totalVal.toLocaleString()}</p></div>
                  <div><p className="text-muted-foreground">P/L</p><p className={`flex items-center gap-1 font-semibold ${isPositive ? "text-success" : "text-destructive"}`}>{isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}{isPositive ? "+" : ""}{pl}%</p></div>
                </div>
                <div className="rounded-lg bg-secondary/50 p-3">
                  <p className="text-xs font-medium text-muted-foreground">AI Analysis</p>
                  <p className="mt-1 text-sm text-foreground">{stock.sentiment === "Positive" ? "Bullish outlook with strong growth potential. Consider holding for long-term gains." : "Mixed signals in the market. Monitor closely and consider your risk tolerance."}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Portfolio;
