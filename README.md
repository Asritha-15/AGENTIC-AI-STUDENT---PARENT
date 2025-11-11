# Student Progress & Engagement Tracking Dashboard

A comprehensive real-time student monitoring platform powered by Lovable Cloud and AI, designed for parents to track their student's academic journey.

## 🎯 Features

### 📊 **Real-time Dashboard**
- **Student Overview**: Complete profile with GPA, contact info, and academic status
- **Academic Progress**: Course grades, semester GPA tracking, and performance metrics
- **Attendance Monitoring**: Real-time attendance rates with recent class history
- **Engagement Analytics**: Track assignment submissions, participation, and online activity
- **Activity Timeline**: Chronological view of all student activities

### 🤖 **AI-Powered Features**
- **Intelligent Chatbot**: Agentic AI assistant that provides personalized academic advice
- **Smart Insights**: AI-generated recommendations based on student performance data
- **Context-Aware**: AI has access to complete student data for specific, actionable advice
- **24/7 Availability**: Get instant answers about student progress anytime

### 📈 **Analytics & Visualizations**
- **GPA Trend Charts**: Track academic performance over time
- **Attendance Graphs**: Visualize attendance patterns
- **Engagement Metrics**: Bar charts showing participation across activities
- **Real-time Updates**: Live data streaming for instant notifications

### 🔐 **Secure Authentication**
- Email/password authentication with Lovable Cloud
- Secure user profiles with role-based access control
- Protected routes and data privacy
- Auto-confirm email for seamless testing

## 🚀 Getting Started

### Quick Start

1. **Sign Up**: Create your parent account at `/auth`
2. **Explore**: Sample student data is automatically created for demo purposes
3. **Chat with AI**: Click the chatbot button to get personalized insights
4. **Monitor Progress**: View real-time updates on the dashboard

### Local Development

```sh
# Install dependencies
npm install

# Start development server
npm run dev
```

## 🏗️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development
- **TailwindCSS** for styling
- **shadcn/ui** component library
- **Recharts** for data visualization
- **React Router** for navigation

### Backend (Lovable Cloud)
- **PostgreSQL Database** with RLS policies
- **Authentication** via Supabase Auth
- **Edge Functions** for serverless AI processing
- **Real-time subscriptions** for live updates

### AI Integration
- **Lovable AI Gateway** with Google Gemini 2.5 Flash
- Context-aware academic advisory system
- Agentic capabilities for personalized recommendations

## 📁 Project Structure

```
├── src/
│   ├── components/
│   │   └── dashboard/          # Dashboard components
│   │       ├── StudentOverviewConnected.tsx
│   │       ├── AcademicProgress.tsx
│   │       ├── AttendanceMetrics.tsx
│   │       ├── EngagementMetrics.tsx
│   │       ├── AIInsights.tsx
│   │       ├── ActivityTimeline.tsx
│   │       ├── AIChatbot.tsx
│   │       └── AnalyticsChart.tsx
│   ├── pages/
│   │   ├── Index.tsx           # Main dashboard
│   │   ├── Auth.tsx            # Login/Signup page
│   │   └── NotFound.tsx
│   ├── hooks/
│   │   └── useAuth.tsx         # Authentication hook
│   ├── utils/
│   │   └── seedSampleData.ts   # Sample data generator
│   └── integrations/
│       └── supabase/           # Auto-generated Supabase client
└── supabase/
    └── functions/
        └── ai-chat/            # AI chatbot edge function
```

## 🗄️ Database Schema

### Tables
- **profiles**: User profile information
- **user_roles**: Role-based access control (parent/admin)
- **students**: Student records with academic info
- **courses**: Course enrollment and grades
- **attendance**: Daily attendance tracking
- **activities**: Student activity logs
- **chat_conversations**: AI chatbot conversations
- **chat_messages**: Individual chat messages

### Security
- Row Level Security (RLS) enabled on all tables
- Security definer functions for safe role checking
- Proper foreign key relationships
- Automated triggers for timestamps

## 🤖 AI Chatbot

The AI chatbot is powered by Lovable AI and provides:

1. **Academic Performance Insights**: Analyzes grades and trends
2. **Attendance Pattern Recognition**: Identifies concerning patterns
3. **Engagement Recommendations**: Suggests areas for improvement
4. **Personalized Advice**: Context-aware responses based on student data
5. **24/7 Support**: Always available for parent questions

### Example Queries
- "How is my student performing this semester?"
- "Should I be concerned about the recent attendance?"
- "What can we do to improve engagement?"
- "Are there any areas that need immediate attention?"

## 📊 Analytics Features

### Available Charts
1. **GPA Trend Line Chart**: Monthly GPA progression
2. **Attendance Rate Line Chart**: Weekly attendance patterns
3. **Engagement Bar Chart**: Participation metrics across categories

### Coming Soon
- Predictive analytics for grade forecasting
- Comparative analysis with peer groups
- Custom report generation
- Export functionality

## 🔒 Security Features

- **Secure Authentication**: Industry-standard password hashing
- **Row Level Security**: Database-level access control
- **Role-Based Permissions**: Parent/admin role separation
- **Input Validation**: Zod schema validation
- **Error Handling**: Graceful error management
- **No Client-Side Secrets**: All sensitive operations server-side

## 🎨 Design System

The dashboard uses a professional academic color scheme:
- **Primary**: Blue (214° 84% 46%) - Trust and professionalism
- **Secondary**: Teal (173° 58% 48%) - Growth and progress
- **Success**: Green (152° 69% 45%) - Achievements
- **Warning**: Orange (38° 92% 50%) - Attention needed
- **Accent**: Yellow (45° 100% 51%) - Highlights

All colors are semantic and defined in the design system for consistency.

## 📱 Responsive Design

Fully responsive layout that works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🔧 Environment Variables

All environment variables are automatically managed by Lovable Cloud:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `LOVABLE_API_KEY` (server-side only)

## 🚀 Deployment

Deploy with one click using Lovable:
1. Click "Publish" in the Lovable editor
2. Your app is live with automatic HTTPS
3. Backend functions deploy automatically
4. Database migrations run on deploy

## 📖 Documentation

- [Lovable Cloud Docs](https://docs.lovable.dev/features/cloud)
- [Lovable AI Docs](https://docs.lovable.dev/features/ai)
- [Supabase Documentation](https://supabase.com/docs)

## 🤝 Contributing

This is a Lovable-generated project. To contribute:
1. Clone the repository
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📄 License

This project is built with Lovable and follows standard web application practices.

## 🆘 Support

For support:
1. Check the [Lovable Documentation](https://docs.lovable.dev)
2. Join the [Lovable Discord Community](https://discord.gg/lovable)
3. Contact support via the Lovable dashboard

---

**Built with ❤️ using Lovable - The AI-Powered Full-Stack Platform**
