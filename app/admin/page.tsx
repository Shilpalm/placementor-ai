"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { StatCard } from "@/components/StatCard";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Users,
  TrendingUp,
  Building2,
  Award,
  Download,
  Loader2,
  BarChart3
} from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState<any>(null);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/analytics");
      const result = await response.json();
      if (result.success) {
        setAnalytics(result.data);
        toast.success("Analytics loaded successfully");
      } else {
        toast.error("Failed to load analytics");
      }
    } catch (error) {
      console.error("Error fetching analytics:", error);
      toast.error("Failed to load analytics");
    } finally {
      setLoading(false);
    }
  };

  const downloadReport = (reportType: string = "full") => {
    if (!analytics) return;

    // Prepare CSV data based on report type
    let csvContent = "";
    let filename = "";

    switch (reportType) {
      case "full":
        csvContent = "PlaceMentor AI - Full Analytics Report\n\n";
        csvContent += `Overall Placement Rate,${analytics.placement_rate}%\n`;
        csvContent += `Total Students,${analytics.total_students}\n`;
        csvContent += `Active Recruiters,${analytics.recruiter_stats.active_recruiters}\n`;
        csvContent += `Companies Visiting,${analytics.recruiter_stats.companies_visiting}\n\n`;
        csvContent += "Department-wise Placement\n";
        csvContent += "Department,Placement Rate\n";
        Object.entries(analytics.departments).forEach(([dept, rate]) => {
          csvContent += `${dept},${rate}%\n`;
        });
        csvContent += "\nTop Skills in Demand\n";
        csvContent += "Skill,Demand\n";
        analytics.top_skills.forEach((skill: any) => {
          csvContent += `${skill.skill},${skill.demand}\n`;
        });
        filename = "placementor-full-report.csv";
        break;

      case "department":
        csvContent = "PlaceMentor AI - Department Report\n\n";
        csvContent += "Department,Placement Rate\n";
        Object.entries(analytics.departments).forEach(([dept, rate]) => {
          csvContent += `${dept},${rate}%\n`;
        });
        filename = "placementor-department-report.csv";
        break;

      case "skills":
        csvContent = "PlaceMentor AI - Skills Analysis Report\n\n";
        csvContent += "Skill,Demand\n";
        analytics.top_skills.forEach((skill: any) => {
          csvContent += `${skill.skill},${skill.demand}\n`;
        });
        filename = "placementor-skills-report.csv";
        break;

      case "recruiter":
        csvContent = "PlaceMentor AI - Recruiter Report\n\n";
        csvContent += `Active Recruiters,${analytics.recruiter_stats.active_recruiters}\n`;
        csvContent += `Companies Visiting,${analytics.recruiter_stats.companies_visiting}\n\n`;
        csvContent += "Monthly Placements\n";
        csvContent += "Month,Placements\n";
        analytics.monthly_placements.forEach((month: any) => {
          csvContent += `${month.month},${month.placements}\n`;
        });
        filename = "placementor-recruiter-report.csv";
        break;
    }

    // Create and download file
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success(`${reportType.charAt(0).toUpperCase() + reportType.slice(1)} report downloaded successfully!`);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-background">
        <DashboardSidebar role="admin" />
        <main className="flex-1 flex items-center justify-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary" />
        </main>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="flex min-h-screen bg-background">
        <DashboardSidebar role="admin" />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">{'Failed to load analytics'}</p>
        </main>
      </div>
    );
  }

  // Prepare department data
  const departmentData = Object.entries(analytics.departments).map(
    ([name, value]) => ({
      name,
      placement_rate: value,
    })
  );

  // Prepare skills data
  const skillsData = analytics.top_skills.map((skill: any) => ({
    name: skill.skill,
    demand: skill.demand,
  }));

  // Prepare pie chart data
  const placementPieData = [
    { name: "Placed", value: analytics.placement_rate },
    { name: "Not Placed", value: 100 - analytics.placement_rate },
  ];

  const COLORS = [
    "oklch(0.65 0.25 265)",
    "oklch(0.55 0.22 285)",
    "oklch(0.60 0.20 245)",
    "oklch(0.70 0.18 295)",
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar role="admin" />

      <main className="flex-1 p-8 overflow-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">{'Admin Dashboard'}</h1>
            <p className="text-muted-foreground">
              {'Comprehensive placement analytics and insights'}
            </p>
          </div>
          <Button className="gradient-primary" onClick={() => downloadReport("full")}>
            <Download className="w-4 h-4 mr-2" />
            {'Export Report'}
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Overall Placement Rate"
            value={`${analytics.placement_rate}%`}
            icon={TrendingUp}
            trend="+5% from last year"
            delay={0}
          />
          <StatCard
            title="Total Students"
            value={analytics.total_students}
            icon={Users}
            delay={0.1}
          />
          <StatCard
            title="Active Recruiters"
            value={analytics.recruiter_stats.active_recruiters}
            icon={Building2}
            delay={0.2}
          />
          <StatCard
            title="Companies Visiting"
            value={analytics.recruiter_stats.companies_visiting}
            icon={Award}
            delay={0.3}
          />
        </div>

        {/* Department-wise Placement */}
        <Card className="glass p-8 mb-8" id="analytics">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{'Department-wise Placement Rate'}</h2>
              <p className="text-sm text-muted-foreground">
                {'Placement statistics across all departments'}
              </p>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={departmentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.03 265)" />
              <XAxis
                dataKey="name"
                tick={{ fill: "oklch(0.65 0.01 265)", fontSize: 12 }}
              />
              <YAxis
                tick={{ fill: "oklch(0.65 0.01 265)", fontSize: 12 }}
                domain={[0, 100]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "oklch(0.16 0.03 265 / 0.9)",
                  border: "1px solid oklch(0.25 0.03 265)",
                  borderRadius: "8px",
                  color: "oklch(0.98 0.01 265)",
                }}
              />
              <Legend wrapperStyle={{ color: "oklch(0.65 0.01 265)" }} />
              <Bar
                dataKey="placement_rate"
                fill="oklch(0.65 0.25 265)"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6">
            {departmentData.map((dept, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="p-4 bg-background/50 text-center">
                  <h3 className="font-bold text-lg">{dept.name}</h3>
                  <p className="text-3xl font-bold gradient-text mt-2">
                    {dept.placement_rate}%
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Skills Demand & Monthly Placements */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card className="glass p-8">
            <h2 className="text-2xl font-bold mb-6">{'Top Skills in Demand'}</h2>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={skillsData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.03 265)" />
                <XAxis
                  type="number"
                  tick={{ fill: "oklch(0.65 0.01 265)", fontSize: 12 }}
                  domain={[0, 100]}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fill: "oklch(0.65 0.01 265)", fontSize: 12 }}
                  width={150}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.16 0.03 265 / 0.9)",
                    border: "1px solid oklch(0.25 0.03 265)",
                    borderRadius: "8px",
                    color: "oklch(0.98 0.01 265)",
                  }}
                />
                <Bar
                  dataKey="demand"
                  fill="oklch(0.55 0.22 285)"
                  radius={[0, 8, 8, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="glass p-8">
            <h2 className="text-2xl font-bold mb-6">{'Monthly Placement Trend'}</h2>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={analytics.monthly_placements}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.03 265)" />
                <XAxis
                  dataKey="month"
                  tick={{ fill: "oklch(0.65 0.01 265)", fontSize: 12 }}
                />
                <YAxis tick={{ fill: "oklch(0.65 0.01 265)", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.16 0.03 265 / 0.9)",
                    border: "1px solid oklch(0.25 0.03 265)",
                    borderRadius: "8px",
                    color: "oklch(0.98 0.01 265)",
                  }}
                />
                <Legend wrapperStyle={{ color: "oklch(0.65 0.01 265)" }} />
                <Line
                  type="monotone"
                  dataKey="placements"
                  stroke="oklch(0.65 0.25 265)"
                  strokeWidth={3}
                  dot={{ fill: "oklch(0.65 0.25 265)", r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Placement Overview Pie Chart */}
        <Card className="glass p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">{'Placement Overview'}</h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={placementPieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {placementPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.16 0.03 265 / 0.9)",
                    border: "1px solid oklch(0.25 0.03 265)",
                    borderRadius: "8px",
                    color: "oklch(0.98 0.01 265)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold mb-2">{'Key Insights'}</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Badge className="bg-primary/20 text-primary">{'1'}</Badge>
                    <span className="text-sm text-muted-foreground">
                      {'AI & ML department leads with 88% placement rate'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Badge className="bg-primary/20 text-primary">{'2'}</Badge>
                    <span className="text-sm text-muted-foreground">
                      {'Python and Machine Learning are most demanded skills'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Badge className="bg-primary/20 text-primary">{'3'}</Badge>
                    <span className="text-sm text-muted-foreground">
                      {'Placement rate increased by 5% compared to last year'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Badge className="bg-primary/20 text-primary">{'4'}</Badge>
                    <span className="text-sm text-muted-foreground">
                      {'156 companies visited campus this year'}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Card>

        {/* Student Statistics */}
        <Card className="glass p-8" id="students">
          <h2 className="text-2xl font-bold mb-6">{'Student Statistics'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg bg-background/50">
              <p className="text-sm text-muted-foreground mb-2">{'Total Students'}</p>
              <p className="text-4xl font-bold gradient-text">
                {analytics.total_students}
              </p>
            </div>
            <div className="p-6 rounded-lg bg-background/50">
              <p className="text-sm text-muted-foreground mb-2">{'Students Placed'}</p>
              <p className="text-4xl font-bold gradient-text">
                {Math.round((analytics.total_students * analytics.placement_rate) / 100)}
              </p>
            </div>
            <div className="p-6 rounded-lg bg-background/50">
              <p className="text-sm text-muted-foreground mb-2">{'Students Seeking'}</p>
              <p className="text-4xl font-bold gradient-text">
                {Math.round(
                  analytics.total_students -
                    (analytics.total_students * analytics.placement_rate) / 100
                )}
              </p>
            </div>
          </div>
        </Card>

        {/* Reports Section */}
        <Card className="glass p-8 mt-8" id="reports">
          <h2 className="text-2xl font-bold mb-4">{'Generate Reports'}</h2>
          <p className="text-muted-foreground mb-6">
            {'Export detailed analytics and reports for presentations and decision making'}
          </p>
          <div className="flex flex-wrap gap-4">
            <Button className="gradient-primary" onClick={() => downloadReport("full")}>
              <Download className="w-4 h-4 mr-2" />
              {'Download Full Report'}
            </Button>
            <Button variant="outline" onClick={() => downloadReport("department")}>{'Department Report'}</Button>
            <Button variant="outline" onClick={() => downloadReport("skills")}>{'Skills Analysis Report'}</Button>
            <Button variant="outline" onClick={() => downloadReport("recruiter")}>{'Recruiter Report'}</Button>
          </div>
        </Card>
      </main>
    </div>
  );
}
