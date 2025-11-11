import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BookOpen, TrendingUp } from "lucide-react";

const AcademicProgress = () => {
  const courses = [
    { name: "Data Structures", grade: "A", progress: 92, credits: 4 },
    { name: "Web Development", grade: "A-", progress: 88, credits: 3 },
    { name: "Database Systems", grade: "B+", progress: 85, credits: 3 },
    { name: "Algorithms", grade: "A", progress: 90, credits: 4 },
  ];

  const getGradeColor = (progress: number) => {
    if (progress >= 90) return "text-success";
    if (progress >= 80) return "text-primary";
    if (progress >= 70) return "text-warning";
    return "text-destructive";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-primary" />
          Academic Progress
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
          <div>
            <p className="text-sm text-muted-foreground">Semester GPA</p>
            <p className="text-2xl font-bold text-foreground">3.85</p>
          </div>
          <div className="flex items-center gap-1 text-success">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">+0.12</span>
          </div>
        </div>

        <div className="space-y-3">
          {courses.map((course) => (
            <div key={course.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{course.name}</p>
                  <p className="text-xs text-muted-foreground">{course.credits} credits</p>
                </div>
                <span className={`text-lg font-bold ${getGradeColor(course.progress)}`}>
                  {course.grade}
                </span>
              </div>
              <Progress value={course.progress} className="h-2" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default AcademicProgress;
