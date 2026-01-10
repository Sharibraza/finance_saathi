import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { GraduationCap, Clock, BookOpen, CheckCircle } from "lucide-react";

const courses = [
  { id: 1, title: "Budget Planning Essentials (Beginner)", description: "Understand the essentials of planning and controlling your personal finances", level: "beginner", duration: 15, lessons: 2 },
  { id: 2, title: "Foundations of Investing (Intermediate)", description: "Learn the basics of investing and growing wealth over time", level: "intermediate", duration: 25, lessons: 4 },
  { id: 3, title: "Creating an Emergency Savings Fund (Beginner)", description: "Discover the importance of emergency savings and how to create one", level: "beginner", duration: 12, lessons: 2 },
  { id: 4, title: "Smart Debt Repayment Techniques (Intermediate)", description: "Explore practical methods to reduce and eliminate debt effectively", level: "intermediate", duration: 20, lessons: 3 },
];

const Learn = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Financial Education</h1>
        <p className="text-muted-foreground">Build strong money skills through engaging, interactive learning</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-0 shadow-md"><CardContent className="p-6 text-center"><GraduationCap className="mx-auto mb-2 h-8 w-8 text-primary" /><p className="text-2xl font-bold">{courses.length}</p><p className="text-sm text-muted-foreground">Available Courses</p></CardContent></Card>
        <Card className="border-0 shadow-md"><CardContent className="p-6 text-center"><BookOpen className="mx-auto mb-2 h-8 w-8 text-accent" /><p className="text-2xl font-bold">2</p><p className="text-sm text-muted-foreground">In Progress</p></CardContent></Card>
        <Card className="border-0 shadow-md"><CardContent className="p-6 text-center"><CheckCircle className="mx-auto mb-2 h-8 w-8 text-success" /><p className="text-2xl font-bold">1</p><p className="text-sm text-muted-foreground">Completed</p></CardContent></Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {courses.map(course => (
          <Card key={course.id} className="border-0 shadow-md transition-shadow hover:shadow-lg">
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg">{course.title}</CardTitle>
                <span className={`rounded-full px-2 py-1 text-xs ${course.level === "beginner" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}`}>{course.level}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{course.description}</p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{course.duration} min</span>
                <span className="flex items-center gap-1"><BookOpen className="h-4 w-4" />{course.lessons} lessons</span>
              </div>
              <Button className="w-full">Start Learning</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Learn;
