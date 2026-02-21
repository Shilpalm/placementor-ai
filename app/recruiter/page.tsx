"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { StatCard } from "@/components/StatCard";
import { AuthGuard } from "@/components/AuthGuard";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Search,
  Users,
  Star,
  Briefcase,
  Award,
  Loader2,
  CheckCircle,
  Mail,
  Phone,
  MapPin
} from "lucide-react";

interface Candidate {
  id: number;
  name: string;
  skills: string[];
  cgpa: number;
  department: string;
  resume_score: number;
  compatibility_score: number;
}

export default function RecruiterDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(false);
  const [shortlisted, setShortlisted] = useState<Set<number>>(new Set());
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    // Load all candidates initially
    searchCandidates("");
  }, []);

  const searchCandidates = async (query: string) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/candidates?skill=${encodeURIComponent(query)}`);
      const result = await response.json();
      if (result.success) {
        setCandidates(result.data);
        setSearched(true);
        if (query) {
          toast.success(`Found ${result.data.length} matching candidates`);
        }
      } else {
        toast.error("Failed to search candidates");
      }
    } catch (error) {
      console.error("Error searching candidates:", error);
      toast.error("Failed to search candidates");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    searchCandidates(searchQuery);
  };

  const toggleShortlist = (candidateId: number) => {
    const newShortlisted = new Set(shortlisted);
    if (newShortlisted.has(candidateId)) {
      newShortlisted.delete(candidateId);
      toast.success("Candidate removed from shortlist");
    } else {
      newShortlisted.add(candidateId);
      toast.success("Candidate shortlisted successfully");
    }
    setShortlisted(newShortlisted);
  };

  const shortlistedCandidates = candidates.filter((c) => shortlisted.has(c.id));

  return (
    <AuthGuard allowedRoles={["recruiter"]}>
      <div className="flex min-h-screen bg-background">
        <DashboardSidebar role="recruiter" />

      <main className="flex-1 p-8 overflow-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">{'Recruiter Dashboard'}</h1>
          <p className="text-muted-foreground">
            {'Find and connect with top talent powered by AI'}
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Candidates"
            value={candidates.length}
            icon={Users}
            delay={0}
          />
          <StatCard
            title="Shortlisted"
            value={shortlisted.size}
            icon={Star}
            delay={0.1}
          />
          <StatCard
            title="Avg Compatibility"
            value={`${Math.round(
              candidates.reduce((sum, c) => sum + c.compatibility_score, 0) /
                (candidates.length || 1)
            )}%`}
            icon={Award}
            delay={0.2}
          />
          <StatCard
            title="Active Searches"
            value={searched ? "1" : "0"}
            icon={Briefcase}
            delay={0.3}
          />
        </div>

        {/* Search Section */}
        <Card className="glass p-8 mb-8" id="search">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
              <Search className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{'Smart Candidate Search'}</h2>
              <p className="text-sm text-muted-foreground">
                {'Search by skills, department, or expertise'}
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <Input
              placeholder="Search by skill (e.g., Python, React, Machine Learning)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="flex-1 bg-background/50"
            />
            <Button onClick={handleSearch} disabled={loading} className="gradient-primary">
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {'Searching...'}
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 mr-2" />
                  {'Search'}
                </>
              )}
            </Button>
          </div>

          {searchQuery && (
            <div className="mt-4">
              <Badge className="bg-primary/20 text-primary">
                {'Searching for: '}{searchQuery}
              </Badge>
            </div>
          )}
        </Card>

        {/* Candidate Results */}
        <Card className="glass p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">
              {'Top Matching Candidates'}
            </h2>
            <Badge className="bg-secondary/20 text-secondary px-4 py-2">
              {candidates.length} {'Results'}
            </Badge>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : candidates.length > 0 ? (
            <div className="space-y-4">
              {candidates.map((candidate, index) => (
                <motion.div
                  key={candidate.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card className="p-6 bg-background/50 hover:bg-background/70 transition-all">
                    <div className="flex items-start justify-between gap-6">
                      {/* Candidate Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-lg">
                            {candidate.name.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-xl font-bold">{candidate.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {candidate.department} • {'CGPA: '}{candidate.cgpa}
                            </p>
                          </div>
                        </div>

                        {/* Skills */}
                        <div className="mb-4">
                          <p className="text-sm text-muted-foreground mb-2">{'Skills:'}</p>
                          <div className="flex flex-wrap gap-2">
                            {candidate.skills.map((skill, i) => (
                              <Badge
                                key={i}
                                variant="outline"
                                className="bg-primary/10 text-primary border-primary/30"
                              >
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Contact Actions */}
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Mail className="w-4 h-4 mr-1" />
                            {'Email'}
                          </Button>
                          <Button size="sm" variant="outline">
                            <Phone className="w-4 h-4 mr-1" />
                            {'Call'}
                          </Button>
                          <Button size="sm" variant="outline">
                            {'View Resume'}
                          </Button>
                        </div>
                      </div>

                      {/* Scores & Actions */}
                      <div className="flex flex-col items-end gap-4">
                        <div className="text-right">
                          <div className="text-4xl font-bold gradient-text mb-1">
                            {candidate.compatibility_score}%
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {'AI Compatibility'}
                          </p>
                        </div>

                        <div className="flex flex-col gap-2 w-full">
                          <div className="text-center p-2 rounded-lg bg-background/50">
                            <p className="text-sm font-bold">{candidate.resume_score}</p>
                            <p className="text-xs text-muted-foreground">{'Resume'}</p>
                          </div>
                          {candidate.github_score && (
                            <div className="text-center p-2 rounded-lg bg-green-500/10 border border-green-500/20">
                              <p className="text-sm font-bold text-green-500">
                                {candidate.github_score}
                              </p>
                              <p className="text-xs text-muted-foreground">{'GitHub'}</p>
                            </div>
                          )}
                        </div>

                        <Button
                          onClick={() => toggleShortlist(candidate.id)}
                          variant={shortlisted.has(candidate.id) ? "default" : "outline"}
                          className={
                            shortlisted.has(candidate.id) ? "gradient-primary" : ""
                          }
                        >
                          {shortlisted.has(candidate.id) ? (
                            <>
                              <CheckCircle className="w-4 h-4 mr-2" />
                              {'Shortlisted'}
                            </>
                          ) : (
                            <>
                              <Star className="w-4 h-4 mr-2" />
                              {'Shortlist'}
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Search className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-bold mb-2">{'No candidates found'}</h3>
              <p className="text-muted-foreground">
                {'Try adjusting your search criteria'}
              </p>
            </div>
          )}
        </Card>

        {/* Shortlisted Candidates */}
        {shortlisted.size > 0 && (
          <Card className="glass p-8" id="shortlisted">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                <Star className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">{'Shortlisted Candidates'}</h2>
                <p className="text-sm text-muted-foreground">
                  {shortlisted.size} {'candidates shortlisted'}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {shortlistedCandidates.map((candidate, index) => (
                <motion.div
                  key={candidate.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card className="p-6 bg-background/50 border-primary/50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold">
                          {candidate.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="font-bold text-lg">{candidate.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {candidate.department} • {candidate.compatibility_score}% {'Match'}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="gradient-primary">
                          {'Schedule Interview'}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => toggleShortlist(candidate.id)}
                        >
                          {'Remove'}
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 flex gap-4">
              <Button className="gradient-primary">
                {'Send Interview Invites to All'}
              </Button>
              <Button variant="outline">{'Export Shortlist'}</Button>
            </div>
          </Card>
        )}

        {/* Analytics Section */}
        <Card className="glass p-8 mt-8" id="analytics">
          <h2 className="text-2xl font-bold mb-6">{'Recruitment Analytics'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg bg-background/50">
              <MapPin className="w-8 h-8 text-primary mb-3" />
              <p className="text-sm text-muted-foreground mb-2">{'Top Department'}</p>
              <p className="text-2xl font-bold gradient-text">{'AI & ML'}</p>
            </div>
            <div className="p-6 rounded-lg bg-background/50">
              <Award className="w-8 h-8 text-primary mb-3" />
              <p className="text-sm text-muted-foreground mb-2">{'Avg Resume Score'}</p>
              <p className="text-2xl font-bold gradient-text">
                {Math.round(
                  candidates.reduce((sum, c) => sum + c.resume_score, 0) /
                    (candidates.length || 1)
                )}
              </p>
            </div>
            <div className="p-6 rounded-lg bg-background/50">
              <Users className="w-8 h-8 text-primary mb-3" />
              <p className="text-sm text-muted-foreground mb-2">{'Quality Candidates'}</p>
              <p className="text-2xl font-bold gradient-text">
                {candidates.filter((c) => c.resume_score >= 85).length}
              </p>
            </div>
          </div>
        </Card>
      </main>
    </div>
    </AuthGuard>
  );
}
