"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  Upload, 
  Target, 
  TrendingUp, 
  Building2, 
  MessageSquare,
  Sparkles,
  BarChart3,
  Users,
  Search,
  GraduationCap,
  Bot
} from "lucide-react";

interface NavItem {
  title: string;
  href: string;
  icon: any;
}

interface DashboardSidebarProps {
  role: "student" | "admin" | "recruiter";
}

const navItems = {
  student: [
    { title: "Overview", href: "/student", icon: Home },
    { title: "Upload Resume", href: "/student#upload", icon: Upload },
    { title: "AI Score", href: "/student#score", icon: Target },
    { title: "Skill Gap", href: "/student#skills", icon: TrendingUp },
    { title: "Companies", href: "/student#companies", icon: Building2 },
    { title: "Interview Prep", href: "/interview", icon: MessageSquare },
    { title: "Alumni Network", href: "/alumni", icon: GraduationCap },
    { title: "AI Assistant", href: "/assistant", icon: Bot },
  ],
  admin: [
    { title: "Dashboard", href: "/admin", icon: Home },
    { title: "Analytics", href: "/admin#analytics", icon: BarChart3 },
    { title: "Students", href: "/admin#students", icon: Users },
    { title: "Reports", href: "/admin#reports", icon: TrendingUp },
  ],
  recruiter: [
    { title: "Dashboard", href: "/recruiter", icon: Home },
    { title: "Search Candidates", href: "/recruiter#search", icon: Search },
    { title: "Shortlisted", href: "/recruiter#shortlisted", icon: Users },
    { title: "Analytics", href: "/recruiter#analytics", icon: BarChart3 },
  ],
};

export function DashboardSidebar({ role }: DashboardSidebarProps) {
  const pathname = usePathname();
  const items = navItems[role];

  return (
    <aside className="w-64 border-r border-border/40 glass h-screen sticky top-0 flex flex-col">
      <div className="p-6 border-b border-border/40">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg gradient-text">PlaceMentor AI</span>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {items.map((item) => {
          const isActive = pathname === item.href || (item.href !== `/${role}` && pathname.startsWith(item.href));
          return (
            <Button
              key={item.href}
              variant={isActive ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start gap-3",
                isActive && "bg-primary/10 text-primary hover:bg-primary/20"
              )}
              asChild
            >
              <Link href={item.href}>
                <item.icon className="w-4 h-4" />
                {item.title}
              </Link>
            </Button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border/40">
        <Button variant="outline" className="w-full" asChild>
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    </aside>
  );
}
