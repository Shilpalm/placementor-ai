"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";
import {
  Search,
  Building2,
  GraduationCap,
  MessageCircle,
  UserPlus,
  CheckCircle,
  Clock,
  X,
  Send,
  TrendingUp,
  Users,
  Plus
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

interface Alumni {
  id: number;
  name: string;
  company: string;
  role: string;
  year: number;
  department: string;
  skills: string[];
  avatar: string;
  location: string;
  linkedIn?: string;
  github?: string;
  bio?: string;
  isVerified?: boolean;
}

interface Message {
  id: number;
  text: string;
  sender: "user" | "alumni";
  timestamp: Date;
}

const ALUMNI_DATA: Alumni[] = [
  {
    id: 1,
    name: "Priya Sharma",
    company: "Google",
    role: "Senior Software Engineer",
    year: 2019,
    department: "CSE",
    skills: ["React", "Python", "Cloud"],
    avatar: "PS",
    location: "Bangalore"
  },
  {
    id: 2,
    name: "Rahul Verma",
    company: "Microsoft",
    role: "Product Manager",
    year: 2018,
    department: "CSE",
    skills: ["Product Management", "Agile", "Leadership"],
    avatar: "RV",
    location: "Hyderabad"
  },
  {
    id: 3,
    name: "Anita Patel",
    company: "Amazon",
    role: "ML Engineer",
    year: 2020,
    department: "AIML",
    skills: ["Machine Learning", "TensorFlow", "Python"],
    avatar: "AP",
    location: "Bangalore"
  },
  {
    id: 4,
    name: "Arjun Singh",
    company: "Flipkart",
    role: "Full Stack Developer",
    year: 2019,
    department: "CSE",
    skills: ["Node.js", "React", "MongoDB"],
    avatar: "AS",
    location: "Bangalore"
  },
  {
    id: 5,
    name: "Sneha Reddy",
    company: "TCS",
    role: "Data Analyst",
    year: 2021,
    department: "ECE",
    skills: ["SQL", "Python", "PowerBI"],
    avatar: "SR",
    location: "Pune"
  },
  {
    id: 6,
    name: "Vikram Joshi",
    company: "Infosys",
    role: "DevOps Engineer",
    year: 2018,
    department: "CSE",
    skills: ["Docker", "Kubernetes", "AWS"],
    avatar: "VJ",
    location: "Mysore"
  },
  {
    id: 7,
    name: "Kavya Nair",
    company: "Adobe",
    role: "UX Designer",
    year: 2020,
    department: "Design",
    skills: ["Figma", "User Research", "Prototyping"],
    avatar: "KN",
    location: "Noida"
  },
  {
    id: 8,
    name: "Amit Kumar",
    company: "Wipro",
    role: "Cloud Architect",
    year: 2017,
    department: "CSE",
    skills: ["AWS", "Azure", "Terraform"],
    avatar: "AK",
    location: "Bangalore"
  },
];

const TOP_COMPANIES = [
  { name: "Google", count: 8 },
  { name: "Microsoft", count: 6 },
  { name: "Amazon", count: 10 },
  { name: "TCS", count: 15 },
  { name: "Infosys", count: 12 },
];

const INDUSTRY_DATA = [
  { name: "Tech", value: 45 },
  { name: "Finance", value: 20 },
  { name: "Consulting", value: 15 },
  { name: "Startups", value: 12 },
  { name: "Others", value: 8 },
];

const COLORS = ["#8b5cf6", "#6366f1", "#3b82f6", "#0ea5e9", "#06b6d4"];

export default function AlumniPage() {
  const { user } = useAuth();
  const [alumniList, setAlumniList] = useState<Alumni[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState("all");
  const [connections, setConnections] = useState<Set<number>>(new Set());
  const [pendingRequests, setPendingRequests] = useState<Set<number>>(new Set());
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedAlumni, setSelectedAlumni] = useState<Alumni | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageInput, setMessageInput] = useState("");
  const [addAlumniOpen, setAddAlumniOpen] = useState(false);
  const [newAlumniForm, setNewAlumniForm] = useState({
    name: "",
    company: "",
    role: "",
    year: new Date().getFullYear(),
    department: "",
    skills: "",
    linkedIn: "",
    github: "",
    bio: "",
    location: "",
  });

  useEffect(() => {
    // Load alumni from localStorage or use default data
    const savedAlumni = localStorage.getItem("placementor_alumni");
    if (savedAlumni) {
      setAlumniList(JSON.parse(savedAlumni));
    } else {
      setAlumniList(ALUMNI_DATA);
      localStorage.setItem("placementor_alumni", JSON.stringify(ALUMNI_DATA));
    }
  }, []);

  const filteredAlumni = alumniList.filter((alumni) => {
    const matchesSearch =
      alumni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alumni.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alumni.skills.some((skill) =>
        skill.toLowerCase().includes(searchQuery.toLowerCase())
      );
    const matchesDepartment =
      departmentFilter === "all" || alumni.department === departmentFilter;
    const matchesYear =
      yearFilter === "all" || alumni.year.toString() === yearFilter;

    return matchesSearch && matchesDepartment && matchesYear;
  });

  const handleAddAlumni = () => {
    // Validate form
    if (!newAlumniForm.name || !newAlumniForm.company || !newAlumniForm.role) {
      toast.error("Please fill all required fields");
      return;
    }

    const skillsArray = newAlumniForm.skills
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s);

    const newAlumni: Alumni = {
      id: alumniList.length + 1,
      name: newAlumniForm.name,
      company: newAlumniForm.company,
      role: newAlumniForm.role,
      year: newAlumniForm.year,
      department: newAlumniForm.department,
      skills: skillsArray,
      avatar: newAlumniForm.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase(),
      location: newAlumniForm.location,
      linkedIn: newAlumniForm.linkedIn,
      github: newAlumniForm.github,
      bio: newAlumniForm.bio,
      isVerified: true,
    };

    const updatedList = [...alumniList, newAlumni];
    setAlumniList(updatedList);
    localStorage.setItem("placementor_alumni", JSON.stringify(updatedList));

    toast.success("Alumni profile added successfully!");
    setAddAlumniOpen(false);
    setNewAlumniForm({
      name: "",
      company: "",
      role: "",
      year: new Date().getFullYear(),
      department: "",
      skills: "",
      linkedIn: "",
      github: "",
      bio: "",
      location: "",
    });
  };

  const handleConnect = (alumniId: number) => {
    if (connections.has(alumniId)) {
      toast.info("Already connected with this alumni");
      return;
    }
    if (pendingRequests.has(alumniId)) {
      toast.info("Connection request already sent");
      return;
    }

    setPendingRequests(new Set([...pendingRequests, alumniId]));
    toast.success("Connection request sent successfully!");

    // Simulate auto-accept after 2 seconds
    setTimeout(() => {
      setPendingRequests((prev) => {
        const newSet = new Set(prev);
        newSet.delete(alumniId);
        return newSet;
      });
      setConnections(new Set([...connections, alumniId]));
      toast.success("Connection request accepted!");
    }, 2000);
  };

  const openChat = (alumni: Alumni) => {
    if (!connections.has(alumni.id) && !pendingRequests.has(alumni.id)) {
      toast.error("Please connect with this alumni first to start chatting");
      return;
    }
    setSelectedAlumni(alumni);
    setChatOpen(true);
    // Load initial message
    if (messages.length === 0) {
      setMessages([
        {
          id: 1,
          text: `Hi! I'm ${alumni.name}. How can I help you today?`,
          sender: "alumni",
          timestamp: new Date(),
        },
      ]);
    }
  };

  const sendMessage = () => {
    if (!messageInput.trim()) return;

    const newMessage: Message = {
      id: messages.length + 1,
      text: messageInput,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages([...messages, newMessage]);
    setMessageInput("");

    // Simulate alumni response
    setTimeout(() => {
      const responses = [
        "That's a great question! Let me share my experience...",
        "I'd be happy to help you with that!",
        "Based on my experience at " + selectedAlumni?.company + "...",
        "Feel free to reach out anytime. Happy to help!",
        "That's exactly what I thought when I was in your position!",
      ];
      const response: Message = {
        id: messages.length + 2,
        text: responses[Math.floor(Math.random() * responses.length)],
        sender: "alumni",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, response]);
    }, 1000);
  };

  const getConnectionStatus = (alumniId: number) => {
    if (connections.has(alumniId)) return "connected";
    if (pendingRequests.has(alumniId)) return "pending";
    return "none";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Alumni Network
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
            Connect with successful alumni, get mentorship, and accelerate your career journey
          </p>
          {user?.role === "alumni" && (
            <Button
              onClick={() => setAddAlumniOpen(true)}
              className="gradient-primary"
              size="lg"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Alumni Profile
            </Button>
          )}
        </motion.div>

        {/* Search and Filters */}
        <Card className="glass p-6 mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search by name, company, or skill..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="CSE">CSE</SelectItem>
                <SelectItem value="AIML">AIML</SelectItem>
                <SelectItem value="ECE">ECE</SelectItem>
                <SelectItem value="Design">Design</SelectItem>
              </SelectContent>
            </Select>
            <Select value={yearFilter} onValueChange={setYearFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                <SelectItem value="2017">2017</SelectItem>
                <SelectItem value="2018">2018</SelectItem>
                <SelectItem value="2019">2019</SelectItem>
                <SelectItem value="2020">2020</SelectItem>
                <SelectItem value="2021">2021</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        {/* Alumni Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredAlumni.map((alumni, index) => {
            const status = getConnectionStatus(alumni.id);
            return (
              <motion.div
                key={alumni.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass p-6 hover:border-primary/50 transition-all">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-xl">
                      {alumni.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-lg">{alumni.name}</h3>
                        {alumni.isVerified && (
                          <Badge className="bg-primary/10 text-primary border-primary/20">
                            Verified Alumni
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {alumni.role}
                      </p>
                      <div className="flex items-center gap-2 text-sm">
                        <Building2 className="w-4 h-4 text-primary" />
                        <span className="font-medium">{alumni.company}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <GraduationCap className="w-4 h-4 text-muted-foreground" />
                      <span>
                        {alumni.department} • Class of {alumni.year}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {alumni.skills.map((skill) => (
                        <Badge key={skill} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {status === "connected" ? (
                      <>
                        <Button
                          variant="outline"
                          className="flex-1"
                          disabled
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Connected
                        </Button>
                        <Button
                          className="flex-1 gradient-primary"
                          onClick={() => openChat(alumni)}
                        >
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Chat
                        </Button>
                      </>
                    ) : status === "pending" ? (
                      <Button
                        variant="outline"
                        className="w-full"
                        disabled
                      >
                        <Clock className="w-4 h-4 mr-2" />
                        Pending
                      </Button>
                    ) : (
                      <Button
                        className="w-full gradient-primary"
                        onClick={() => handleConnect(alumni.id)}
                      >
                        <UserPlus className="w-4 h-4 mr-2" />
                        Connect
                      </Button>
                    )}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Alumni Analytics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-3xl font-bold mb-6 gradient-text">Alumni Analytics</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Top Companies Chart */}
            <Card className="glass p-6">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-bold">Top Companies Hiring</h3>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={TOP_COMPANIES}>
                  <XAxis dataKey="name" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip
                    contentStyle={{
                      background: "oklch(0.16 0.03 265 / 0.9)",
                      border: "1px solid oklch(0.25 0.03 265)",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="count" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            {/* Industry Distribution */}
            <Card className="glass p-6">
              <div className="flex items-center gap-2 mb-6">
                <Users className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-bold">Industry Distribution</h3>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={INDUSTRY_DATA}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {INDUSTRY_DATA.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "oklch(0.16 0.03 265 / 0.9)",
                      border: "1px solid oklch(0.25 0.03 265)",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </motion.div>
      </main>

      {/* Add Alumni Profile Modal */}
      <Dialog open={addAlumniOpen} onOpenChange={setAddAlumniOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add Alumni Profile</DialogTitle>
            <DialogDescription>
              Fill in your professional details to join the alumni network
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                placeholder="Your full name"
                value={newAlumniForm.name}
                onChange={(e) =>
                  setNewAlumniForm({ ...newAlumniForm, name: e.target.value })
                }
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="company">Company *</Label>
                <Input
                  id="company"
                  placeholder="Company name"
                  value={newAlumniForm.company}
                  onChange={(e) =>
                    setNewAlumniForm({ ...newAlumniForm, company: e.target.value })
                  }
                />
              </div>
              <div>
                <Label htmlFor="role">Role *</Label>
                <Input
                  id="role"
                  placeholder="Your role"
                  value={newAlumniForm.role}
                  onChange={(e) =>
                    setNewAlumniForm({ ...newAlumniForm, role: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="year">Graduation Year</Label>
                <Input
                  id="year"
                  type="number"
                  placeholder="2020"
                  value={newAlumniForm.year}
                  onChange={(e) =>
                    setNewAlumniForm({
                      ...newAlumniForm,
                      year: parseInt(e.target.value),
                    })
                  }
                />
              </div>
              <div>
                <Label htmlFor="department">Department</Label>
                <Input
                  id="department"
                  placeholder="CSE, AIML, ECE"
                  value={newAlumniForm.department}
                  onChange={(e) =>
                    setNewAlumniForm({
                      ...newAlumniForm,
                      department: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div>
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                placeholder="City, Country"
                value={newAlumniForm.location}
                onChange={(e) =>
                  setNewAlumniForm({ ...newAlumniForm, location: e.target.value })
                }
              />
            </div>

            <div>
              <Label htmlFor="skills">Skills (comma separated)</Label>
              <Input
                id="skills"
                placeholder="React, Python, Cloud"
                value={newAlumniForm.skills}
                onChange={(e) =>
                  setNewAlumniForm({ ...newAlumniForm, skills: e.target.value })
                }
              />
            </div>

            <div>
              <Label htmlFor="linkedIn">LinkedIn URL</Label>
              <Input
                id="linkedIn"
                placeholder="https://linkedin.com/in/yourname"
                value={newAlumniForm.linkedIn}
                onChange={(e) =>
                  setNewAlumniForm({ ...newAlumniForm, linkedIn: e.target.value })
                }
              />
            </div>

            <div>
              <Label htmlFor="github">GitHub URL</Label>
              <Input
                id="github"
                placeholder="https://github.com/yourname"
                value={newAlumniForm.github}
                onChange={(e) =>
                  setNewAlumniForm({ ...newAlumniForm, github: e.target.value })
                }
              />
            </div>

            <div>
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                placeholder="Brief introduction about yourself and your career journey..."
                rows={3}
                value={newAlumniForm.bio}
                onChange={(e) =>
                  setNewAlumniForm({ ...newAlumniForm, bio: e.target.value })
                }
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setAddAlumniOpen(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleAddAlumni}
                className="gradient-primary flex-1"
              >
                Add Profile
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Chat Modal */}
      <Dialog open={chatOpen} onOpenChange={setChatOpen}>
        <DialogContent className="sm:max-w-[600px] h-[600px] flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold">
                {selectedAlumni?.avatar}
              </div>
              <div>
                <p className="font-bold">{selectedAlumni?.name}</p>
                <p className="text-sm text-muted-foreground font-normal">
                  {selectedAlumni?.role} at {selectedAlumni?.company}
                </p>
              </div>
            </DialogTitle>
          </DialogHeader>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto space-y-4 p-4 bg-background/50 rounded-lg">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[70%] p-3 rounded-lg ${
                    message.sender === "user"
                      ? "gradient-primary text-white"
                      : "bg-muted"
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p
                    className={`text-xs mt-1 ${
                      message.sender === "user"
                        ? "text-white/70"
                        : "text-muted-foreground"
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="flex gap-2 pt-4 border-t">
            <Input
              placeholder="Type your message..."
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && sendMessage()}
            />
            <Button onClick={sendMessage} className="gradient-primary">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
