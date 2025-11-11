import { supabase } from "@/integrations/supabase/client";

export const seedSampleData = async (userId: string) => {
  try {
    // Check if user already has students
    const { data: existingStudents } = await supabase
      .from("students")
      .select("id")
      .eq("parent_id", userId)
      .limit(1);

    if (existingStudents && existingStudents.length > 0) {
      return; // User already has data
    }

    // Create sample student
    const { data: student, error: studentError } = await supabase
      .from("students")
      .insert({
        parent_id: userId,
        student_name: "Emma Richardson",
        student_id: "STU-2024-001",
        major: "Computer Science",
        year: "Junior",
        gpa: 3.78,
        email: "emma.richardson@university.edu",
        phone: "+1 (555) 123-4567",
        avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma",
      })
      .select()
      .single();

    if (studentError || !student) {
      console.error("Error creating student:", studentError);
      return;
    }

    // Create sample courses
    const courses = [
      { course_name: "Data Structures", course_code: "CS-301", grade: "A", credits: 4, progress: 92, semester: "Fall 2024" },
      { course_name: "Web Development", course_code: "CS-210", grade: "A-", credits: 3, progress: 88, semester: "Fall 2024" },
      { course_name: "Database Systems", course_code: "CS-320", grade: "B+", credits: 3, progress: 85, semester: "Fall 2024" },
      { course_name: "Algorithms", course_code: "CS-401", grade: "A", credits: 4, progress: 90, semester: "Fall 2024" },
    ];

    const { data: insertedCourses } = await supabase
      .from("courses")
      .insert(
        courses.map((c) => ({
          student_id: student.id,
          ...c,
        }))
      )
      .select();

    // Create sample attendance records
    if (insertedCourses && insertedCourses.length > 0) {
      const today = new Date();
      const attendanceRecords = [];

      for (let i = 0; i < 45; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        
        // 93% attendance rate
        const status = Math.random() < 0.93 ? "present" : "absent";
        
        attendanceRecords.push({
          student_id: student.id,
          course_id: insertedCourses[i % insertedCourses.length].id,
          date: date.toISOString().split("T")[0],
          status,
        });
      }

      await supabase.from("attendance").insert(attendanceRecords);
    }

    // Create sample activities
    const activities = [
      {
        activity_type: "assignment",
        title: "Submitted Project Report",
        description: "Final project submission for Database Systems",
        course_name: "Database Systems",
        status: "completed",
      },
      {
        activity_type: "participation",
        title: "Participated in Discussion",
        description: "Active participation in Web Development forum",
        course_name: "Web Development",
        status: "completed",
      },
      {
        activity_type: "attendance",
        title: "Attended Class",
        description: "Regular attendance in Data Structures lecture",
        course_name: "Data Structures",
        status: "completed",
      },
      {
        activity_type: "achievement",
        title: "Scored 95% on Quiz",
        description: "Excellent performance on Algorithms midterm quiz",
        course_name: "Algorithms",
        status: "completed",
      },
      {
        activity_type: "assignment",
        title: "Submitted Homework",
        description: "Weekly homework submission for Database Systems",
        course_name: "Database Systems",
        status: "completed",
      },
    ];

    await supabase.from("activities").insert(
      activities.map((a) => ({
        student_id: student.id,
        ...a,
      }))
    );

    console.log("Sample data seeded successfully");
  } catch (error) {
    console.error("Error seeding sample data:", error);
  }
};
