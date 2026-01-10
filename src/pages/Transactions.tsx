import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Upload, Edit, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const transactions = [
  { id: 1, date: "2025-11-18", description: "Monthly Rent", category: "housing", type: "expense", amount: 25000, necessity: "needs" },
  { id: 2, date: "2025-11-15", description: "Disel for Car", category: "transport", type: "expense", amount: 3000, necessity: "essentials" },
  { id: 3, date: "2025-11-12", description: "Gym Membership", category: "health", type: "expense", amount: 1500, necessity: "luxury" },
  { id: 4, date: "2025-11-10", description: "Broadband Bill", category: "utilities", type: "expense", amount: 1200, necessity: "needs" },
  { id: 5, date: "2025-11-05", description: "Stock Dividend", category: "investment", type: "income", amount: 4500, necessity: "needs" },
  { id: 6, date: "2025-11-29", description: "College fees", category: "education", type: "expense", amount: 71000, necessity: "needs" },
  { id: 7, date: "2025-11-29", description: "Today's Dinner", category: "food", type: "expense", amount: 2000, necessity: "essentials" },
  { id: 8, date: "2025-11-28", description: "Weekly shopping", category: "shopping", type: "expense", amount: 1500, necessity: "essentials" },
  { id: 9, date: "2025-11-25", description: "Salary Credit", category: "income", type: "income", amount: 100000, necessity: "needs" },
  
];

const Transactions = () => {
  const [isAddOpen, setIsAddOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Transactions</h1>
          <p className="text-muted-foreground">Track your income and expenses</p>
        </div>
      </div>

      <Tabs defaultValue="history" className="space-y-4">
        <TabsList>
          <TabsTrigger value="history">Transaction History</TabsTrigger>
          <TabsTrigger value="add">Add Transaction</TabsTrigger>
          <TabsTrigger value="import">Bulk Import</TabsTrigger>
          <TabsTrigger value="ocr">Bank Passbook OCR</TabsTrigger>
        </TabsList>

        <TabsContent value="history">
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4 flex flex-wrap gap-4">
                <Select defaultValue="all"><SelectTrigger className="w-32"><SelectValue placeholder="Type" /></SelectTrigger><SelectContent><SelectItem value="all">All types</SelectItem><SelectItem value="income">Income</SelectItem><SelectItem value="expense">Expense</SelectItem></SelectContent></Select>
                <Select defaultValue="all"><SelectTrigger className="w-36"><SelectValue placeholder="Category" /></SelectTrigger><SelectContent><SelectItem value="all">All categories</SelectItem><SelectItem value="food">Food</SelectItem><SelectItem value="shopping">Shopping</SelectItem></SelectContent></Select>
              </div>
              <Table>
                <TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Description</TableHead><TableHead>Category</TableHead><TableHead>Amount</TableHead><TableHead>Actions</TableHead></TableRow></TableHeader>
                <TableBody>
                  {transactions.map((tx) => (
                    <TableRow key={tx.id}>
                      <TableCell>{tx.date}</TableCell>
                      <TableCell>{tx.description}</TableCell>
                      <TableCell className="capitalize">{tx.category}</TableCell>
                      <TableCell className={tx.type === "income" ? "text-success" : "text-destructive"}>{tx.type === "income" ? "+" : "-"}₹{tx.amount.toLocaleString()}</TableCell>
                      <TableCell><div className="flex gap-2"><Button variant="ghost" size="sm"><Edit className="h-4 w-4" /></Button><Button variant="ghost" size="sm" className="text-destructive"><Trash2 className="h-4 w-4" /></Button></div></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="add">
          <Card className="border-0 shadow-md">
            <CardHeader><CardTitle>Add New Transaction</CardTitle></CardHeader>
            <CardContent>
              <form className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2"><Label>Date</Label><Input type="date" /></div>
                <div className="space-y-2"><Label>Amount (₹)</Label><Input type="number" placeholder="1000" /></div>
                <div className="space-y-2"><Label>Type</Label><Select><SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger><SelectContent><SelectItem value="income">Income</SelectItem><SelectItem value="expense">Expense</SelectItem></SelectContent></Select></div>
                <div className="space-y-2"><Label>Category</Label><Select><SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger><SelectContent><SelectItem value="food">Food</SelectItem><SelectItem value="shopping">Shopping</SelectItem><SelectItem value="income">Income</SelectItem></SelectContent></Select></div>
                <div className="space-y-2 sm:col-span-2"><Label>Description</Label><Input placeholder="Enter description" /></div>
                <div className="space-y-2"><Label>Necessity</Label><Select><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger><SelectContent><SelectItem value="needs">Needs</SelectItem><SelectItem value="essentials">Essentials</SelectItem><SelectItem value="luxury">Luxury</SelectItem></SelectContent></Select></div>
                <div className="sm:col-span-2"><Button type="submit" className="w-full">Add Transaction</Button></div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="import">
          <Card className="border-0 shadow-md">
            <CardHeader><CardTitle>Bulk Import Transactions</CardTitle></CardHeader>
            <CardContent>
              <p className="mb-4 text-muted-foreground">Paste JSON array of transactions</p>
              <textarea className="min-h-[200px] w-full rounded-lg border bg-background p-3 text-sm" placeholder='[{"date": "2025-11-29", "amount": 1000, "category": "food", "type": "expense", "description": "Lunch", "necessity": "needs"}]' />
              <div className="mt-4 flex gap-2"><Button>Import Transactions</Button><Button variant="outline">Load Sample Data</Button></div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ocr">
          <Card className="border-0 shadow-md">
            <CardHeader><CardTitle>Bank Passbook OCR</CardTitle></CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-12 text-center">
                <Upload className="mb-4 h-12 w-12 text-muted-foreground" />
                <p className="font-medium">Click to upload or drag and drop</p>
                <p className="text-sm text-muted-foreground">PNG or JPG (max 1MB)</p>
                <Input type="file" className="mt-4" accept="image/*" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Transactions;
