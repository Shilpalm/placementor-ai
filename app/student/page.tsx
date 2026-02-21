"use client";

import { useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { StatCard } from "@/components/StatCard";
import { ScoreCircle } from "@/components/ScoreCircle";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Target,
  TrendingUp,
  Award,
  Upload,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Building2,
  Loader2
} from "lucide-react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";

export default function StudentDashboard() {
  const [resumeText, setResumeText] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisData, setAnalysisData] = useState<any>(null);
  const [companies, setCompanies] = useState<any[]>([]);
  const [loadingCompanies, setLoadingCompanies] = useState(false);

  const analyzed = !!analysisData;

  const handleAnalyze = async () => {
    if (resumeText.trim().length < 50) {
      toast.error("Please enter at least 50 characters");
      return;
    }

    setAnalyzing(true);
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume_text: resumeText }),
      });

      const result = await response.json();

      if (result.success) {
        setAnalysisData(result.data);

        setLoadingCompanies(true);
        const matchResponse = await fetch("/api/match", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ skills: result.data.strengths }),
        });

        const matchResult = await matchResponse.json();
        if (matchResult.success) {
          setCompanies(matchResult.data);
        }

        setLoadingCompanies(false);
      }
    } catch (err) {
      toast.error("Analysis failed");
    } finally {
      setAnalyzing(false);
    }
  };

  const radarData = analysisData
    ? [
        {
          skill: "Technical",
          value: Math.min((analysisData.skill_categories?.technical?.length || 0) * 10, 100),
        },
        {
          skill: "Soft Skills",
          value: Math.min((analysisData.skill_categories?.soft?.length || 0) * 20, 100),
        },
        {
          skill: "Experience",
          value: analysisData.resume_score || 0,
        },
        {
          skill: "Projects",
          value: Math.min((analysisData.resume_score || 0) + 10, 100),
        },
      ]
    : [];

  return (
    <div className="flex min-h-screen bg-background">

      {/* Sidebar */}
      <DashboardSidebar role="student" />

      {/* Main Content */}
      <main className="flex-1 p-6 space-y-8">

        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Student Dashboard</h1>
          <p className="text-muted-foreground">
            Analyze your resume and discover company matches
          </p>
        </div>

        {/* Stats */}
        {analyzed && (
          <div className="grid md:grid-cols-3 gap-6">
            <StatCard
              title="Resume Score"
              value={`${analysisData.resume_score}/100`}
              icon={Target}
              delay={0}
            />
            <StatCard
              title="Placement Probability"
              value={`${analysisData.placement_probability}%`}
              icon={TrendingUp}
              delay={0.1}
            />
            <StatCard
              title="Skills Detected"
              value={analysisData.strengths.length}
              icon={Award}
              delay={0.2}
            />
          </div>
        )}

        {/* Resume Upload */}
        <Card className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <Upload className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-semibold">Upload Resume</h2>
          </div>

          <Textarea
            placeholder="Paste resume text here..."
            className="min-h-[180px] mb-4"
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
          />

          <Button
            onClick={handleAnalyze}
            disabled={analyzing}
            className="gradient-primary"
          >
            {analyzing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Analyze with AI
              </>
            )}
          </Button>
        </Card>

        {/* Analysis Section */}
        {analyzed && (
          <>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6 text-center">
                <h3 className="mb-4 font-semibold">Resume Score</h3>
                <ScoreCircle score={analysisData.resume_score} />
              </Card>

              <Card className="p-6 text-center">
                <h3 className="mb-4 font-semibold">Placement Probability</h3>
                <ScoreCircle
                  score={analysisData.placement_probability}
                  label="Probability"
                />
              </Card>
            </div>

            <Card className="p-6">
              <h3 className="mb-6 font-semibold">Skills Radar</h3>
              <ResponsiveContainer width="100%" height={350}>
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="skill" />
                  <PolarRadiusAxis domain={[0, 100]} />
                  <Radar
                    dataKey="value"
                    stroke="#6366f1"
                    fill="#6366f1"
                    fillOpacity={0.5}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-6">
              <h3 className="mb-6 font-semibold">Recommended Companies</h3>

              {loadingCompanies ? (
                <div className="flex justify-center py-10">
                  <Loader2 className="w-6 h-6 animate-spin" />
                </div>
              ) : (
                <div className="space-y-4">
                  {companies.map((company, index) => (
                    <Card key={index} className="p-4">
                      <div className="flex justify-between">
                        <div>
                          <h4 className="font-semibold">{company.name}</h4>
                          <div className="flex gap-2 mt-2 flex-wrap">
                            {company.matching_skills?.slice(0, 4).map(
                              (skill: string, i: number) => (
                                <Badge key={i} variant="outline">
                                  {skill}
                                </Badge>
                              )
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold">
                            {company.score}%
                          </div>
                          <span className="text-xs text-muted-foreground">
                            Match
                          </span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </Card>

            <Card className="p-6 text-center">
              <h3 className="font-semibold mb-3">
                AI Interview Simulator
              </h3>
              <Button className="gradient-primary" asChild>
                <Link href="/interview">
                  Start Practice
                </Link>
              </Button>
            </Card>
          </>
        )}

        {!analyzed && (
          <Card className="p-8 text-center">
            <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">
              Upload your resume to unlock AI insights
            </p>
          </Card>
        )}
      </main>
    </div>
  );
}