import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  TrendingUp,
  TrendingDown,
  Target,
  Plus,
  ArrowRight,
  Flame
} from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";


// Sample data for charts
const monthlyData = [
  { month: "Jul", income: 85000, expenses: 60000 },
  { month: "Aug", income: 92000, expenses: 45000 },
  { month: "Sep", income: 88000, expenses: 34000 },
  { month: "Oct", income: 95000, expenses: 20000 },
  { month: "Nov", income: 100000, expenses: 60000 },
];

const categoryData = [
  { name: "Mess", value: 3000, color: "#0088FE" },
  { name: "Transport", value: 5000, color: "#00C49F" },
  { name: "Entertainment", value: 4000, color: "#FFBB28" },
  { name: "Shopping", value: 12000, color: "#FF8042" },
  { name: "Others", value: 6000, color: "#8884d8" },
];

const recentTransactions = [
  { description: "Electricity bill", amount: -2500, date: "Dec 30, 2025", category: "Utilities" },
  { description: " Shopping", amount: -12000, date: "Dec 15, 2025", category: "Shopping" },
  { description: "Freelancing", amount: 600000, date: "Dec 18, 2025", category: "Income" },
  { description: " College fees", amount: -80000, date: "Dec 25, 2025", category: "Education" },
  { description: "Salary credit", amount: 100000, date: "Dec 31, 2025", category: "Income" },
  { description: "Petrol", amount: -1200, date: "Dec 11, 2025", category: "Utilities" },
];

const goals = [
  { title: "College Fees", target: 210000, saved: 184000, daysLeft: 303 },
  { title: "Meta Quest S3", target: 60000, saved: 36000, daysLeft: 180 },
];

const Dashboard = () => {
  const [userName, setUserName] = useState("User");
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUserName(session.user.user_metadata?.full_name || session.user.email?.split("@")[0] || "User");
      }
    });
  }, []);

  // Calculate metrics
  const totalIncome = 1200000;
  const totalExpenses = 560000;
  const currentBalance = totalIncome - totalExpenses;
  const savingsRate = ((totalIncome - totalExpenses) / totalIncome * 100).toFixed(1);
  const expenseRatio = (totalExpenses / totalIncome * 100).toFixed(1);
  const healthScore = 9.5;

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Welcome back,
          </h1>
          <p className="text-muted-foreground">
            {userName} your financial overview for {today}
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="flex items-center gap-1 rounded-full bg-success/10 px-3 py-1 text-success">
            <span className="h-2 w-2 rounded-full bg-success" />
            Live Data
          </span>
        </div>
      </div>

      {/* Top Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Health Score */}
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Financial Health Score</p>
                <p className="mt-1 text-3xl font-bold text-foreground">{healthScore}/10</p>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                  <Flame className="h-3 w-3 text-primary" />
                  Streak: 20 days
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success">
                <TrendingUp className="h-6 w-6" />
              </div>
            </div>
            <p className="mt-3 text-sm text-success">Excellent - Your finances are healthy!</p>
          </CardContent>
        </Card>

        {/* Current Balance */}
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Current Balance</p>
            <p className="mt-1 text-3xl font-bold text-foreground">
              ₹{currentBalance.toLocaleString()}
            </p>
            <div className="mt-3 flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1 text-success">
                <TrendingUp className="h-4 w-4" />
                +₹{totalIncome.toLocaleString()}
              </span>
              <span className="flex items-center gap-1 text-destructive">
                <TrendingDown className="h-4 w-4" />
                -₹{totalExpenses.toLocaleString()}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Savings Rate */}
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Savings Rate</p>
            <p className="mt-1 text-3xl font-bold text-success">+{savingsRate}%</p>
            <Progress value={Number(savingsRate)} className="mt-3 h-2" />
            <p className="mt-2 text-xs text-muted-foreground">Target: 30%</p>
          </CardContent>
        </Card>

        {/* Expense Ratio */}
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Expense Ratio</p>
            <p className="mt-1 text-3xl font-bold text-warning">{expenseRatio}%</p>
            <Progress value={Number(expenseRatio)} className="mt-3 h-2" />
            <p className="mt-2 text-xs text-muted-foreground">Keep below 70%</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Goals Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Income vs Expenses Chart */}
        <Card className="border-0 shadow-md lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Income vs Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" tickFormatter={(v) => `₹${v / 1000}k`} />
                  <Tooltip
                    formatter={(value: number) => [`₹${value.toLocaleString()}`, ""]}
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "0.5rem",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="income"
                    stackId="1"
                    stroke="hsl(var(--success))"
                    fill="hsl(var(--success) / 0.2)"
                    name="Income"
                  />
                  <Area
                    type="monotone"
                    dataKey="expenses"
                    stackId="2"
                    stroke="hsl(var(--destructive))"
                    fill="hsl(var(--destructive) / 0.2)"
                    name="Expenses"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Goals Progress */}
        <Card className="border-0 shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Goal Progress</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/goals" className="gap-1">
                View All
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {goals.map((goal) => {
              const progress = (goal.saved / goal.target) * 100;
              return (
                <div key={goal.title} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">{goal.title}</span>
                    <span className="text-xs text-muted-foreground">
                      {goal.daysLeft} days left
                    </span>
                  </div>
                  <Progress value={progress} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>₹{goal.saved.toLocaleString()}</span>
                    <span>₹{goal.target.toLocaleString()}</span>
                  </div>
                </div>
              );
            })}
            <Button variant="outline" className="mt-4 w-full gap-2" asChild>
              <Link to="/goals">
                <Plus className="h-4 w-4" />
                Add New Goal
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Spending & Transactions Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Spending by Category */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg">Spending by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => [`₹${value.toLocaleString()}`, ""]}
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "0.5rem",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {categoryData.map((cat) => (
                <div key={cat.name} className="flex items-center gap-2 text-sm">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span className="text-muted-foreground">{cat.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card className="border-0 shadow-md lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Recent Transactions</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/transactions" className="gap-1">
                View All
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentTransactions.map((tx, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-lg bg-secondary/50 p-3"
                >
                  <div>
                    <p className="font-medium text-foreground">{tx.description}</p>
                    <p className="text-xs text-muted-foreground">
                      {tx.date} • {tx.category}
                    </p>
                  </div>
                  <span
                    className={`font-semibold ${tx.amount > 0 ? "text-success" : "text-destructive"
                      }`}
                  >
                    {tx.amount > 0 ? "+" : ""}₹{Math.abs(tx.amount).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
