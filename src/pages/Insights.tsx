import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, AlertTriangle, Lightbulb } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const spendingData = [
  { category: "Rent/EMI", amount: 35000, usual: 35000, status: "normal" },
  { category: "Groceries", amount: 12500, usual: 10000, status: "high" },
  { category: "Utilities", amount: 4200, usual: 3800, status: "normal" },
  { category: "Medical", amount: 1500, usual: 5000, status: "good" },
  { category: "Travel", amount: 8900, usual: 2000, status: "high" },
];

const Insights = () => {
  const totalIncome = 15000000;
  const totalExpenses = 2256900;
  const savings = totalIncome - totalExpenses;
  const savingsRate = ((savings / totalIncome) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Financial Insights</h1>
        <p className="text-muted-foreground">AI-powered analysis and recommendations</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        <Card className="border-0 shadow-md"><CardContent className="p-6"><p className="text-sm text-muted-foreground">Total Income</p><p className="text-2xl font-bold text-success">₹{totalIncome.toLocaleString()}</p></CardContent></Card>
        <Card className="border-0 shadow-md"><CardContent className="p-6"><p className="text-sm text-muted-foreground">Total Expenses</p><p className="text-2xl font-bold text-destructive">₹{totalExpenses.toLocaleString()}</p></CardContent></Card>
        <Card className="border-0 shadow-md"><CardContent className="p-6"><p className="text-sm text-muted-foreground">Net Savings</p><p className="text-2xl font-bold text-foreground">₹{Math.abs(savings).toLocaleString()}</p></CardContent></Card>
        <Card className="border-0 shadow-md"><CardContent className="p-6"><p className="text-sm text-muted-foreground">Savings Rate</p><p className="text-2xl font-bold text-warning">{savingsRate}%</p></CardContent></Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-0 shadow-md">
          <CardHeader><CardTitle>Spending by Category</CardTitle></CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={spendingData} layout="vertical">
                  <XAxis type="number" tickFormatter={(v) => `₹${v / 1000}k`} />
                  <YAxis type="category" dataKey="category" width={80} />
                  <Tooltip formatter={(v: number) => `₹${v.toLocaleString()}`} />
                  <Bar dataKey="amount" fill="hsl(var(--primary))" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md">
          <CardHeader><CardTitle className="flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-warning" />Spending Alerts</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {spendingData.filter(s => s.status === "high").map(item => (
              <div key={item.category} className="rounded-lg bg-warning/10 p-4">
                <p className="font-medium text-warning">High Spending: {item.category}</p>
                <p className="text-sm text-muted-foreground">₹{item.amount.toLocaleString()} vs usual ₹{item.usual.toLocaleString()} (+{((item.amount - item.usual) / item.usual * 100).toFixed(0)}%)</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-md">
        <CardHeader><CardTitle className="flex items-center gap-2"><Lightbulb className="h-5 w-5 text-primary" />Recommendations</CardTitle></CardHeader>
        <CardContent>
         <ul className="space-y-3">
            <li className="flex gap-2"><span className="text-primary">•</span><span className="text-muted-foreground">Book travel tickets 3+ weeks in advance to avoid surge pricing - potential saving of ~₹4,500</span></li>
            <li className="flex gap-2"><span className="text-primary">•</span><span className="text-muted-foreground">Switch to wholesale grocery purchases for non-perishables - potential saving of ~₹1,500/month</span></li>
            <li className="flex gap-2"><span className="text-primary">•</span><span className="text-muted-foreground">Invest the surplus from Medical budget into emergency fund yielding 6% - potential growth of ₹200/month</span></li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default Insights;
