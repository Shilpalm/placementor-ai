"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import {
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Building2,
  Brain,
  BarChart3,
  Award,
  CheckCircle2,
  ArrowRight,
  Zap,
  Shield,
  Globe
} from "lucide-react";

export default function LandingPage() {
  const features = [
    {
      icon: Brain,
      title: "AI Resume Analyzer",
      description: "Advanced AI-powered resume analysis with instant scoring and skill detection across 25+ technical and soft skills.",
      color: "from-blue-500 to-purple-500"
    },
    {
      icon: Target,
      title: "Smart Job Matching",
      description: "Intelligent company matching algorithm that finds your perfect fit based on skills, experience, and career goals.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: TrendingUp,
      title: "Placement Prediction Engine",
      description: "ML-powered placement probability calculator with personalized improvement recommendations and skill gap analysis.",
      color: "from-pink-500 to-red-500"
    },
    {
      icon: BarChart3,
      title: "Recruiter Intelligence Dashboard",
      description: "Comprehensive analytics for recruiters with candidate search, compatibility scoring, and hiring insights.",
      color: "from-red-500 to-orange-500"
    }
  ];

  const stats = [
    { value: "85%", label: "Placement Success Rate", icon: Award },
    { value: "5000+", label: "Students Analyzed", icon: Users },
    { value: "120+", label: "Recruiters Connected", icon: Building2 },
    { value: "95%", label: "Accuracy Score", icon: Target }
  ];

  const benefits = [
    "Real-time resume scoring and feedback",
    "Personalized company recommendations",
    "Skill gap identification and learning paths",
    "Interview preparation with AI",
    "Department-wise placement analytics",
    "Recruiter matching algorithms"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-background opacity-50" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/30 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/30 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        </div>

        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-4 px-4 py-2 bg-primary/20 text-primary border-primary/40">
                <Sparkles className="w-4 h-4 mr-2" />
                {'Powered by Advanced AI'}
              </Badge>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                <span className="gradient-text">Smarter Placements.</span>
                <br />
                <span className="text-foreground">Smarter Futures.</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                {'Transform your campus placement journey with AI-powered resume analysis, intelligent job matching, and predictive placement analytics. Built for students, admins, and recruiters.'}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center flex-wrap"
            >
              <Button size="lg" className="gradient-primary text-lg px-8 h-14" asChild>
                <Link href="/register">
                  {'Get Started Free'}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 h-14" asChild>
                <Link href="/alumni">
                  {'Alumni Network'}
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 h-14" asChild>
                <Link href="/assistant">
                  {'AI Assistant'}
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 h-14" asChild>
                <Link href="/admin">
                  {'Admin Login'}
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 h-14" asChild>
                <Link href="/recruiter">
                  {'Recruiter Portal'}
                </Link>
              </Button>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12"
            >
              {stats.map((stat, index) => (
                <Card key={index} className="glass p-6 hover:scale-105 transition-transform">
                  <div className="flex flex-col items-center text-center">
                    <stat.icon className="w-8 h-8 text-primary mb-2" />
                    <h3 className="text-3xl font-bold gradient-text">{stat.value}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                  </div>
                </Card>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 px-4 py-2 bg-primary/20 text-primary border-primary/40">
              <Zap className="w-4 h-4 mr-2" />
              {'Core Features'}
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              {'Powered by Intelligent AI'}
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {'Everything you need to succeed in campus placements, powered by cutting-edge artificial intelligence.'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="glass p-8 h-full hover:scale-105 transition-all duration-300 group">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-muted/20">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Badge className="mb-4 px-4 py-2 bg-primary/20 text-primary border-primary/40">
                <Shield className="w-4 h-4 mr-2" />
                {'Why Choose Us'}
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                {'Built for Success'}
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                {'Join thousands of students and hundreds of recruiters who trust PlaceMentor AI for their placement needs.'}
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-6 h-6 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-lg">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <Card className="glass p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">{'For Students'}</h3>
                    <p className="text-sm text-muted-foreground">{'AI-powered career guidance'}</p>
                  </div>
                </div>
                <p className="text-muted-foreground">
                  {'Get personalized resume feedback, company matches, and placement predictions to maximize your success.'}
                </p>
              </Card>

              <Card className="glass p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">{'For Admins'}</h3>
                    <p className="text-sm text-muted-foreground">{'Comprehensive analytics'}</p>
                  </div>
                </div>
                <p className="text-muted-foreground">
                  {'Track placement rates, analyze trends, and make data-driven decisions with powerful dashboards.'}
                </p>
              </Card>

              <Card className="glass p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">{'For Recruiters'}</h3>
                    <p className="text-sm text-muted-foreground">{'Smart candidate matching'}</p>
                  </div>
                </div>
                <p className="text-muted-foreground">
                  {'Find the perfect candidates faster with AI-powered search and compatibility scoring.'}
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="glass max-w-4xl mx-auto p-12 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 opacity-50" />
              <div className="relative z-10">
                <Globe className="w-16 h-16 mx-auto mb-6 text-primary" />
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  {'Ready to Transform Your Placement Journey?'}
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                  {'Join the future of campus placements. Start analyzing your resume and matching with top companies today.'}
                </p>
                <Button size="lg" className="gradient-primary text-lg px-12 h-14" asChild>
                  <Link href="/student">
                    {'Start Your Journey'}
                    <Sparkles className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-lg gradient-text">PlaceMentor AI</span>
              </div>
              <p className="text-sm text-muted-foreground">
                {'Intelligent campus placement ecosystem powered by AI.'}
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">{'Product'}</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/student" className="hover:text-foreground transition-colors">{'Student Portal'}</Link></li>
                <li><Link href="/admin" className="hover:text-foreground transition-colors">{'Admin Dashboard'}</Link></li>
                <li><Link href="/recruiter" className="hover:text-foreground transition-colors">{'Recruiter Portal'}</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">{'Resources'}</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground transition-colors">{'Documentation'}</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">{'API Reference'}</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">{'Support'}</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">{'Connect'}</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground transition-colors">{'Twitter'}</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">{'LinkedIn'}</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">{'GitHub'}</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border/40 text-center text-sm text-muted-foreground">
            <p>{'© 2024 PlaceMentor AI. All rights reserved. Built with Next.js and AI.'}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
