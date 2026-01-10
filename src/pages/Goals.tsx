import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Plus, Target, Check, Calendar, Loader2, Trash2, TrendingUp } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Goal {
  id: string;
  title: string;
  target_amount: number;
  saved_amount: number;
  target_date: string;
  status: string;
}

const Goals = () => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [updateDialogOpen, setUpdateDialogOpen] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [updateAmount, setUpdateAmount] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    target_amount: "",
    target_date: "",
  });

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      const { data, error } = await supabase
        .from("goals")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setGoals(data || []);
    } catch (error) {
      console.error("Error fetching goals:", error);
      toast.error("Failed to load goals");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.target_amount || !formData.target_date) {
      toast.error("Please fill all fields");
      return;
    }

    setCreating(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { error } = await supabase.from("goals").insert({
        user_id: user.id,
        title: formData.title,
        target_amount: parseFloat(formData.target_amount),
        target_date: formData.target_date,
      });

      if (error) throw error;

      toast.success("Goal created successfully!");
      setFormData({ title: "", target_amount: "", target_date: "" });
      setDialogOpen(false);
      fetchGoals();
    } catch (error) {
      console.error("Error creating goal:", error);
      toast.error("Failed to create goal");
    } finally {
      setCreating(false);
    }
  };

  const handleUpdateProgress = async () => {
    if (!selectedGoal || !updateAmount) return;

    try {
      const newSavedAmount = selectedGoal.saved_amount + parseFloat(updateAmount);
      const newStatus = newSavedAmount >= selectedGoal.target_amount ? "completed" : "active";

      const { error } = await supabase
        .from("goals")
        .update({ 
          saved_amount: newSavedAmount,
          status: newStatus
        })
        .eq("id", selectedGoal.id);

      if (error) throw error;

      toast.success(newStatus === "completed" ? "🎉 Congratulations! Goal achieved!" : "Progress updated!");
      setUpdateDialogOpen(false);
      setSelectedGoal(null);
      setUpdateAmount("");
      fetchGoals();
    } catch (error) {
      console.error("Error updating goal:", error);
      toast.error("Failed to update progress");
    }
  };

  const handleDeleteGoal = async (goalId: string) => {
    try {
      const { error } = await supabase.from("goals").delete().eq("id", goalId);
      if (error) throw error;
      toast.success("Goal deleted");
      fetchGoals();
    } catch (error) {
      console.error("Error deleting goal:", error);
      toast.error("Failed to delete goal");
    }
  };

  const activeGoals = goals.filter(g => g.status === "active");
  const completedGoals = goals.filter(g => g.status === "completed");
  const totalSaved = goals.reduce((s, g) => s + Number(g.saved_amount), 0);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Financial Goals</h1>
          <p className="text-muted-foreground">Track your progress towards your financial targets</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2"><Plus className="h-4 w-4" />Create Goal</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Create New Goal</DialogTitle></DialogHeader>
            <form onSubmit={handleCreateGoal} className="space-y-4">
              <div className="space-y-2">
                <Label>Goal Title</Label>
                <Input 
                  placeholder="e.g., Vacation Fund" 
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Target Amount (₹)</Label>
                <Input 
                  type="number" 
                  placeholder="100000" 
                  value={formData.target_amount}
                  onChange={(e) => setFormData({ ...formData, target_amount: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Target Date</Label>
                <Input 
                  type="date" 
                  value={formData.target_date}
                  onChange={(e) => setFormData({ ...formData, target_date: e.target.value })}
                />
              </div>
              <Button type="submit" className="w-full" disabled={creating}>
                {creating ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                Create Goal
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-0 shadow-md">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-muted-foreground">Active Goals</p>
            <p className="text-3xl font-bold text-foreground">{activeGoals.length}</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-muted-foreground">Total Saved</p>
            <p className="text-3xl font-bold text-success">₹{totalSaved.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-muted-foreground">Completed</p>
            <p className="text-3xl font-bold text-accent">{completedGoals.length}</p>
          </CardContent>
        </Card>
      </div>

      {activeGoals.length === 0 && completedGoals.length === 0 ? (
        <Card className="border-0 shadow-md">
          <CardContent className="flex flex-col items-center justify-center p-12 text-center">
            <Target className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No goals yet</h3>
            <p className="text-muted-foreground mb-4">Create your first financial goal to start tracking your progress</p>
            <Button onClick={() => setDialogOpen(true)} className="gap-2">
              <Plus className="h-4 w-4" />
              Create Your First Goal
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          {activeGoals.length > 0 && (
            <div>
              <h2 className="mb-4 text-lg font-semibold">Active Goals</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {activeGoals.map(goal => {
                  const progress = (Number(goal.saved_amount) / Number(goal.target_amount)) * 100;
                  const remaining = Number(goal.target_amount) - Number(goal.saved_amount);
                  const daysLeft = Math.ceil((new Date(goal.target_date).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
                  const monthlyTarget = Math.ceil(remaining / Math.max(1, Math.ceil(daysLeft / 30)));
                  
                  return (
                    <Card key={goal.id} className="border-0 shadow-md">
                      <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                          <Target className="h-5 w-5 text-primary" />
                          {goal.title}
                        </CardTitle>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteGoal(goal.id)}
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{progress.toFixed(1)}%</span>
                        </div>
                        <Progress value={progress} className="h-3" />
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Saved</p>
                            <p className="font-semibold text-success">₹{Number(goal.saved_amount).toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Target</p>
                            <p className="font-semibold">₹{Number(goal.target_amount).toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Remaining</p>
                            <p className="font-semibold text-warning">₹{remaining.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Days Left</p>
                            <p className="font-semibold">{daysLeft > 0 ? daysLeft : "Overdue"}</p>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Monthly Target: ₹{monthlyTarget.toLocaleString()}
                        </p>
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => {
                              setSelectedGoal(goal);
                              setUpdateDialogOpen(true);
                            }}
                            className="gap-2"
                          >
                            <TrendingUp className="h-4 w-4" />
                            Update Progress
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {completedGoals.length > 0 && (
            <div>
              <h2 className="mb-4 text-lg font-semibold">Completed Goals 🎉</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {completedGoals.map(goal => (
                  <Card key={goal.id} className="border-0 bg-success/5 shadow-md">
                    <CardContent className="flex items-center gap-4 p-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/20">
                        <Check className="h-6 w-6 text-success" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold">{goal.title}</p>
                        <p className="text-sm text-muted-foreground">
                          ₹{Number(goal.target_amount).toLocaleString()} achieved!
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteGoal(goal.id)}
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* Update Progress Dialog */}
      <Dialog open={updateDialogOpen} onOpenChange={setUpdateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Progress - {selectedGoal?.title}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Current saved amount</p>
              <p className="text-xl font-bold text-success">
                ₹{Number(selectedGoal?.saved_amount || 0).toLocaleString()}
              </p>
            </div>
            <div className="space-y-2">
              <Label>Add Amount (₹)</Label>
              <Input
                type="number"
                placeholder="Enter amount to add"
                value={updateAmount}
                onChange={(e) => setUpdateAmount(e.target.value)}
              />
            </div>
            <Button onClick={handleUpdateProgress} className="w-full" disabled={!updateAmount}>
              Update Progress
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Goals;
