import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Check, X } from "lucide-react";

const AttendanceMetrics = () => {
  const attendanceData = {
    present: 42,
    absent: 3,
    total: 45,
    percentage: 93,
  };

  const recentClasses = [
    { course: "Data Structures", date: "Today", status: "present" },
    { course: "Web Development", date: "Today", status: "present" },
    { course: "Database Systems", date: "Yesterday", status: "present" },
    { course: "Algorithms", date: "Yesterday", status: "absent" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          Attendance
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 bg-muted rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-muted-foreground">Attendance Rate</p>
            <p className="text-2xl font-bold text-success">{attendanceData.percentage}%</p>
          </div>
          <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Check className="w-4 h-4 text-success" />
              <span className="text-muted-foreground">{attendanceData.present} Present</span>
            </div>
            <div className="flex items-center gap-1">
              <X className="w-4 h-4 text-destructive" />
              <span className="text-muted-foreground">{attendanceData.absent} Absent</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium text-foreground">Recent Classes</p>
          {recentClasses.map((cls, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3 rounded-lg border border-border"
            >
              <div>
                <p className="text-sm font-medium text-foreground">{cls.course}</p>
                <p className="text-xs text-muted-foreground">{cls.date}</p>
              </div>
              {cls.status === "present" ? (
                <Check className="w-5 h-5 text-success" />
              ) : (
                <X className="w-5 h-5 text-destructive" />
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default AttendanceMetrics;
