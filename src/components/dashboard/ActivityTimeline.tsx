import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, FileCheck, MessageCircle, Calendar as CalendarIcon, Award } from "lucide-react";

const ActivityTimeline = () => {
  const activities = [
    {
      type: "assignment",
      icon: FileCheck,
      title: "Submitted Project Report",
      course: "Database Systems",
      time: "2 hours ago",
      status: "success",
    },
    {
      type: "participation",
      icon: MessageCircle,
      title: "Participated in Discussion",
      course: "Web Development",
      time: "5 hours ago",
      status: "info",
    },
    {
      type: "attendance",
      icon: CalendarIcon,
      title: "Attended Class",
      course: "Data Structures",
      time: "1 day ago",
      status: "success",
    },
    {
      type: "achievement",
      icon: Award,
      title: "Scored 95% on Quiz",
      course: "Algorithms",
      time: "2 days ago",
      status: "success",
    },
    {
      type: "assignment",
      icon: FileCheck,
      title: "Submitted Homework",
      course: "Database Systems",
      time: "3 days ago",
      status: "success",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "bg-success/20 text-success border-success/30";
      case "warning":
        return "bg-warning/20 text-warning border-warning/30";
      case "info":
        return "bg-primary/20 text-primary border-primary/30";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" />
          Activity Timeline
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative space-y-4">
          {/* Timeline line */}
          <div className="absolute left-5 top-4 bottom-4 w-px bg-border" />
          
          {activities.map((activity, idx) => {
            const Icon = activity.icon;
            return (
              <div key={idx} className="relative flex gap-4 items-start">
                <div className={`relative z-10 p-2 rounded-full border ${getStatusColor(activity.status)}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">{activity.title}</h4>
                      <p className="text-sm text-muted-foreground">{activity.course}</p>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {activity.time}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default ActivityTimeline;
