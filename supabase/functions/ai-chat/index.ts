import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, studentId } = await req.json();
    
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    // Get auth token from request
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      throw new Error('No authorization header');
    }

    // Create Supabase client with user's token
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_PUBLISHABLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey, {
      global: {
        headers: { Authorization: authHeader },
      },
    });

    // Fetch student data for context
    let contextData = "";
    if (studentId) {
      const { data: student } = await supabase
        .from('students')
        .select(`
          *,
          courses (*),
          activities (*)
        `)
        .eq('id', studentId)
        .single();

      if (student) {
        // Calculate attendance rate
        const { data: attendance } = await supabase
          .from('attendance')
          .select('*')
          .eq('student_id', studentId);

        const totalClasses = attendance?.length || 0;
        const presentClasses = attendance?.filter(a => a.status === 'present').length || 0;
        const attendanceRate = totalClasses > 0 ? Math.round((presentClasses / totalClasses) * 100) : 0;

        contextData = `
Student Information:
- Name: ${student.student_name}
- Major: ${student.major}
- Year: ${student.year}
- GPA: ${student.gpa}
- Attendance Rate: ${attendanceRate}%

Current Courses (${student.courses?.length || 0}):
${student.courses?.map((c: any) => `- ${c.course_name} (${c.grade || 'In Progress'}) - ${c.progress}% complete`).join('\n') || 'No courses'}

Recent Activities (${student.activities?.slice(0, 5).length || 0}):
${student.activities?.slice(0, 5).map((a: any) => `- ${a.title} (${a.course_name || 'General'})`).join('\n') || 'No activities'}
`;
      }
    }

    const systemPrompt = `You are an intelligent academic advisor AI assistant for a student progress tracking system. 
You help parents understand their student's academic performance, attendance, and engagement.

${contextData ? `Here is the current student data you should reference:\n${contextData}` : ''}

Your role is to:
1. Provide insights on academic performance and trends
2. Answer questions about courses, grades, and progress
3. Suggest actionable recommendations for improvement
4. Explain attendance patterns and their impact
5. Highlight engagement opportunities
6. Be encouraging and supportive while being honest about areas needing attention

Be concise, insightful, and action-oriented. Use the student data provided to give specific, personalized advice.`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'AI service quota exceeded. Please contact support.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      throw new Error(`AI Gateway returned ${response.status}`);
    }

    const data = await response.json();
    const aiMessage = data.choices[0]?.message?.content;

    return new Response(JSON.stringify({ message: aiMessage }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error in ai-chat function:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
