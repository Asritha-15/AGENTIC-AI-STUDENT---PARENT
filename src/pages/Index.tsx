import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import StudentOverviewConnected from "@/components/dashboard/StudentOverviewConnected";
import AcademicProgress from "@/components/dashboard/AcademicProgress";
import AttendanceMetrics from "@/components/dashboard/AttendanceMetrics";
import EngagementMetrics from "@/components/dashboard/EngagementMetrics";
import AIInsights from "@/components/dashboard/AIInsights";
import ActivityTimeline from "@/components/dashboard/ActivityTimeline";
import AIChatbot from "@/components/dashboard/AIChatbot";
import AnalyticsChart from "@/components/dashboard/AnalyticsChart";
import { Bell, LogOut, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

const Index = () => {
  const navigate = useNavigate();
  const { user, loading, signOut } = useAuth();
  const [notifications] = useState(3);
  const [studentId, setStudentId] = useState<string>();

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    } else if (user) {
      // Seed sample data for new users
      import("@/utils/seedSampleData").then(({ seedSampleData }) => {
        seedSampleData(user.id);
      });
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      // Fetch the first student for this parent
      const fetchStudent = async () => {
        const { data } = await supabase
          .from("students")
          .select("id")
          .eq("parent_id", user.id)
          .limit(1)
          .single();
        
        if (data) {
          setStudentId(data.id);
        }
      };
      fetchStudent();
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-card/95">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Student Progress Dashboard</h1>
              <p className="text-sm text-muted-foreground">Monitor your student's academic journey</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {notifications}
                  </span>
                )}
              </Button>
              <Button variant="outline" size="icon" onClick={signOut}>
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - 2/3 width */}
          <div className="lg:col-span-2 space-y-6">
            <StudentOverviewConnected />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <AcademicProgress />
              <AttendanceMetrics />
            </div>
            
            <EngagementMetrics />
            <AnalyticsChart studentId={studentId} />
            <ActivityTimeline />
          </div>

          {/* Right Column - 1/3 width */}
          <div className="lg:col-span-1">
            <AIInsights />
          </div>
        </div>
      </main>

      {/* AI Chatbot */}
      <AIChatbot studentId={studentId} />
    </div>
  );
};

export default Index;
