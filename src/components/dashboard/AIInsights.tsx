import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, TrendingUp, AlertTriangle, Lightbulb, RefreshCw } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const AIInsights = () => {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);

  const insights = [
    {
      type: "success",
      icon: TrendingUp,
      title: "Strong Performance",
      description: "Emma's GPA has improved by 0.12 points this semester. Keep encouraging consistent study habits.",
      priority: "high",
    },
    {
      type: "warning",
      icon: AlertTriangle,
      title: "Attendance Alert",
      description: "Missed 3 classes in the past 2 weeks. Consider checking if there are any underlying issues.",
      priority: "medium",
    },
    {
      type: "info",
      icon: Lightbulb,
      title: "Engagement Opportunity",
      description: "Online activity has decreased by 15%. Encourage participation in discussion forums and virtual office hours.",
      priority: "medium",
    },
  ];

  const handleGenerateInsights = async () => {
    setIsGenerating(true);
    try {
      // This will be connected to Lovable AI later
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast({
        title: "Insights Updated",
        description: "AI has analyzed the latest student data.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate insights. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case "success":
        return "text-success";
      case "warning":
        return "text-warning";
      default:
        return "text-primary";
    }
  };

  const getPriorityBadgeVariant = (priority: string) => {
    switch (priority) {
      case "high":
        return "destructive";
      case "medium":
        return "secondary";
      default:
        return "outline";
    }
  };

  return (
    <Card className="h-fit sticky top-24">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            AI Insights
          </CardTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleGenerateInsights}
            disabled={isGenerating}
          >
            <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {insights.map((insight, idx) => {
          const Icon = insight.icon;
          return (
            <div
              key={idx}
              className="p-4 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg bg-muted ${getIconColor(insight.type)}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-foreground">{insight.title}</h4>
                    <Badge variant={getPriorityBadgeVariant(insight.priority)} className="text-xs">
                      {insight.priority}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {insight.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}

        <Button
          className="w-full"
          variant="outline"
          onClick={() => {
            toast({
              title: "Feature Coming Soon",
              description: "Detailed AI analysis will be available soon.",
            });
          }}
        >
          <Sparkles className="w-4 h-4 mr-2" />
          Get Detailed Analysis
        </Button>
      </CardContent>
    </Card>
  );
};

export default AIInsights;
