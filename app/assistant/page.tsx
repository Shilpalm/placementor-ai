"use client";

import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import {
  Bot,
  Send,
  Trash2,
  Sparkles,
  User,
  Loader2
} from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
}

const AI_RESPONSES: Record<string, string> = {
  resume: `Here are some expert tips to improve your resume:

1. Keep it concise - Aim for 1-2 pages maximum
2. Use action verbs - Start bullet points with strong verbs like "Developed", "Led", "Achieved"
3. Quantify achievements - Use numbers and percentages (e.g., "Increased efficiency by 30%")
4. Tailor to the job - Customize your resume for each position
5. Include keywords - Use industry-specific terms from the job description
6. Highlight skills - Feature your technical and soft skills prominently
7. Clean formatting - Use consistent fonts, spacing, and bullet points
8. Proofread - Eliminate all spelling and grammar errors

Would you like specific help with any section of your resume?`,

  interview: `Here's your comprehensive interview preparation guide:

**Before the Interview:**
- Research the company thoroughly
- Understand the job description
- Prepare STAR method stories (Situation, Task, Action, Result)
- Practice common questions out loud
- Prepare questions to ask the interviewer

**Common Questions to Prepare:**
1. Tell me about yourself
2. Why do you want this position?
3. What are your strengths and weaknesses?
4. Describe a challenging situation and how you handled it
5. Where do you see yourself in 5 years?

**During the Interview:**
- Arrive 10-15 minutes early
- Dress professionally
- Make eye contact and smile
- Listen carefully before answering
- Show enthusiasm for the role

**Technical Interview Tips:**
- Practice coding problems on LeetCode/HackerRank
- Explain your thought process clearly
- Ask clarifying questions
- Test your code mentally

Would you like to practice mock interview questions?`,

  skills: `Here are the most in-demand skills for 2024:

**Technical Skills:**
1. Artificial Intelligence & Machine Learning
2. Cloud Computing (AWS, Azure, GCP)
3. Data Science & Analytics
4. Cybersecurity
5. Full-Stack Development (React, Node.js, Python)
6. DevOps & CI/CD
7. Blockchain & Web3
8. Mobile Development (React Native, Flutter)
9. IoT & Edge Computing
10. Quantum Computing

**Soft Skills:**
1. Communication
2. Problem-solving
3. Leadership
4. Adaptability
5. Critical thinking
6. Emotional intelligence
7. Time management
8. Teamwork
9. Creativity
10. Project management

**Learning Resources:**
- Online: Coursera, Udemy, edX, LinkedIn Learning
- Practice: LeetCode, HackerRank, GitHub
- Certifications: AWS, Google Cloud, Azure, CompTIA

Which skill would you like to focus on?`,

  placement: `Here's your complete placement preparation roadmap:

**6 Months Before Placements:**
Week 1-4: Foundation
- Master Data Structures (Arrays, Linked Lists, Trees, Graphs)
- Learn Algorithm Basics (Sorting, Searching)
- Start LeetCode Easy problems

Week 5-8: Core Development
- Strengthen one programming language (Java/Python/C++)
- Build 2-3 projects for your portfolio
- Learn Git and GitHub

**3-4 Months Before:**
Week 9-12: Advanced Topics
- Dynamic Programming
- System Design basics
- SQL and Database concepts
- OS and Networking fundamentals

Week 13-16: Practice
- Solve 100+ LeetCode problems
- Mock interviews with peers
- Study company-specific questions

**1-2 Months Before:**
Week 17-20: Interview Prep
- Resume polishing
- Aptitude test practice
- Group discussion preparation
- HR interview questions

Week 21-24: Final Sprint
- Revise important concepts
- Practice coding under time pressure
- Research target companies
- Prepare your elevator pitch

**Day of Interview:**
- Good sleep the night before
- Review your resume
- Be confident and honest
- Follow up with a thank you email

Ready to start? Which area do you want to focus on first?`,

  salary: `Let's talk about salary negotiation strategies:

**Research Phase:**
- Use Glassdoor, PayScale, Levels.fyi for market data
- Consider location, company size, and industry
- Know your minimum acceptable salary

**During Negotiation:**
1. Let them make the first offer
2. Never reveal your current salary if possible
3. Give a range with your target at the lower end
4. Consider total compensation (bonus, equity, benefits)
5. Be confident but professional
6. Have data to back up your ask

**Sample Scripts:**
"Based on my research and the value I bring, I'm looking for a range of ₹X to ₹Y."
"I'm excited about this role. Can we discuss the complete compensation package?"

**Red Flags:**
- Pressure to accept immediately
- Unwillingness to negotiate at all
- Significantly below market rate

Remember: Everything is negotiable - salary, joining bonus, work from home, learning budget!

What specific aspect of negotiation concerns you?`,

  default: `Hello! I'm your Virtual Career Assistant, powered by AI. I'm here to help you with:

📝 Resume building and optimization
🎯 Interview preparation and practice
💡 Skill development guidance
🚀 Placement preparation roadmap
💰 Salary negotiation strategies
🎓 Career path planning
🏢 Company research and culture fit

Simply type keywords like:
- "resume" for resume tips
- "interview" for interview prep
- "skills" for trending skills
- "placement" for placement prep
- "salary" for negotiation advice

Or ask me any career-related question! I'm here to help you succeed. 🌟`
};

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: AI_RESPONSES.default,
      sender: "ai",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes("resume")) {
      return AI_RESPONSES.resume;
    } else if (
      lowerMessage.includes("interview") ||
      lowerMessage.includes("interview prep")
    ) {
      return AI_RESPONSES.interview;
    } else if (
      lowerMessage.includes("skill") ||
      lowerMessage.includes("learn")
    ) {
      return AI_RESPONSES.skills;
    } else if (
      lowerMessage.includes("placement") ||
      lowerMessage.includes("preparation") ||
      lowerMessage.includes("roadmap")
    ) {
      return AI_RESPONSES.placement;
    } else if (
      lowerMessage.includes("salary") ||
      lowerMessage.includes("negotiate") ||
      lowerMessage.includes("compensation")
    ) {
      return AI_RESPONSES.salary;
    } else if (lowerMessage.includes("hi") || lowerMessage.includes("hello")) {
      return "Hello! Great to see you. How can I help you with your career today? You can ask me about resume tips, interview preparation, skills to learn, placement roadmap, or salary negotiation.";
    } else if (lowerMessage.includes("thank")) {
      return "You're welcome! Feel free to ask if you have any more questions. I'm here to help you succeed in your career journey! 🌟";
    } else if (lowerMessage.includes("project")) {
      return `Here are some project ideas to boost your portfolio:

**Beginner Level:**
- Todo App with authentication
- Weather application using APIs
- Portfolio website
- Calculator or unit converter

**Intermediate Level:**
- E-commerce platform
- Social media clone
- Chat application with real-time features
- Blog with CMS

**Advanced Level:**
- AI-powered application (chatbot, recommendation system)
- Real-time collaboration tool
- Blockchain-based application
- Cloud-native microservices project

**Tips:**
- Use modern tech stack (React, Node.js, MongoDB)
- Deploy to cloud (Vercel, Netlify, AWS)
- Add to GitHub with good README
- Include live demo link

Which level interests you most?`;
    } else {
      return `That's a great question! Here's some general career advice:

1. **Stay Curious**: Never stop learning and exploring new technologies
2. **Build Projects**: Hands-on experience is more valuable than certificates
3. **Network**: Connect with professionals, attend meetups, join communities
4. **Personal Brand**: Maintain an active LinkedIn and GitHub profile
5. **Soft Skills**: Communication and teamwork are just as important as technical skills
6. **Stay Updated**: Follow industry trends, read tech blogs, listen to podcasts
7. **Seek Feedback**: Regularly ask for feedback and work on improvement areas
8. **Be Patient**: Career growth takes time, focus on consistent progress

For more specific guidance, try asking about:
- Resume building
- Interview preparation  
- Skill development
- Placement strategies
- Salary negotiation

What specific area would you like to explore?`;
    }
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI thinking and response
    setTimeout(() => {
      setIsTyping(false);
      const aiResponse: Message = {
        id: messages.length + 2,
        text: getAIResponse(input),
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1500);
  };

  const clearChat = () => {
    setMessages([
      {
        id: 1,
        text: AI_RESPONSES.default,
        sender: "ai",
        timestamp: new Date(),
      },
    ]);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      {/* Header */}
      <div className="border-b border-border/40 bg-card/30 backdrop-blur-xl pt-20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold gradient-text">
                  Virtual Career Assistant
                </h1>
                <p className="text-sm text-muted-foreground">
                  24/7 AI-powered career guidance
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={clearChat}
              className="gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Clear Chat
            </Button>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-hidden">
        <div className="container mx-auto px-4 h-full">
          <div className="h-full max-w-4xl mx-auto flex flex-col py-6">
            <div className="flex-1 overflow-y-auto space-y-6 mb-6">
              <AnimatePresence>
                {messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex gap-3 ${
                      message.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {message.sender === "ai" && (
                      <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center flex-shrink-0 mt-1">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                    )}

                    <Card
                      className={`max-w-[80%] p-4 ${
                        message.sender === "user"
                          ? "glass border-primary/50"
                          : "glass"
                      }`}
                    >
                      <p className="text-sm leading-relaxed whitespace-pre-line">
                        {message.text}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {message.timestamp.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </Card>

                    {message.sender === "user" && (
                      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                        <User className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-3"
                >
                  <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <Card className="glass p-4">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-primary animate-bounce" />
                      <div
                        className="w-2 h-2 rounded-full bg-primary animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      />
                      <div
                        className="w-2 h-2 rounded-full bg-primary animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      />
                    </div>
                  </Card>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <Card className="glass p-4 border-primary/20">
              <div className="flex gap-3">
                <Input
                  placeholder="Ask me anything about your career..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                  className="flex-1"
                  disabled={isTyping}
                />
                <Button
                  onClick={sendMessage}
                  disabled={!input.trim() || isTyping}
                  className="gradient-primary"
                >
                  {isTyping ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </Button>
              </div>

              {/* Quick Suggestions */}
              <div className="flex flex-wrap gap-2 mt-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setInput("How can I improve my resume?")}
                  disabled={isTyping}
                >
                  <Sparkles className="w-3 h-3 mr-1" />
                  Resume Tips
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setInput("Prepare me for interviews")}
                  disabled={isTyping}
                >
                  <Sparkles className="w-3 h-3 mr-1" />
                  Interview Prep
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setInput("What skills should I learn?")}
                  disabled={isTyping}
                >
                  <Sparkles className="w-3 h-3 mr-1" />
                  Trending Skills
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setInput("Give me a placement roadmap")}
                  disabled={isTyping}
                >
                  <Sparkles className="w-3 h-3 mr-1" />
                  Placement Plan
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
