import { useEffect, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Mail, Phone, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface Student {
  id: string;
  student_name: string;
  student_id: string;
  major: string;
  year: string;
  gpa: number;
  email: string;
  phone: string | null;
  avatar_url: string | null;
}

const StudentOverviewConnected = () => {
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudent = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from("students")
        .select("*")
        .eq("parent_id", user.id)
        .limit(1)
        .single();

      if (data && !error) {
        setStudent(data);
      }
      setLoading(false);
    };

    fetchStudent();
  }, []);

  if (loading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </CardContent>
      </Card>
    );
  }

  if (!student) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">No student data available</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      <div className="h-24 bg-gradient-to-r from-primary to-secondary" />
      <CardContent className="pt-0">
        <div className="flex flex-col sm:flex-row gap-6 -mt-12 relative">
          <Avatar className="w-24 h-24 border-4 border-card">
            <AvatarImage src={student.avatar_url || undefined} alt={student.student_name} />
            <AvatarFallback className="text-2xl">
              {student.student_name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1 pt-14 sm:pt-2">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <div>
                <h2 className="text-2xl font-bold text-foreground">{student.student_name}</h2>
                <p className="text-sm text-muted-foreground">{student.student_id}</p>
              </div>
              <Badge variant="secondary" className="w-fit">
                <GraduationCap className="w-3 h-3 mr-1" />
                {student.year}
              </Badge>
            </div>
            
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Major</p>
                <p className="font-semibold text-foreground">{student.major}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Cumulative GPA</p>
                <p className="font-semibold text-lg text-primary">{student.gpa}</p>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-medium text-foreground truncate">{student.email}</p>
                </div>
              </div>
              {student.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="text-sm font-medium text-foreground">{student.phone}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StudentOverviewConnected;
