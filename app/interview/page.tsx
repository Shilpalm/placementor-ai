"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Home,
  Trophy,
  Target,
} from "lucide-react";
import Link from "next/link";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

interface Question {
  question: string;
  options: string[];
  correct: number;
  category: string;
}

const questions: Question[] = [
  {
    question: "What is the time complexity of binary search?",
    options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
    correct: 1,
    category: "Algorithms",
  },
  {
    question: "Which data structure uses LIFO (Last In First Out)?",
    options: ["Queue", "Stack", "Array", "Tree"],
    correct: 1,
    category: "Data Structures",
  },
  {
    question: "What does API stand for?",
    options: [
      "Application Programming Interface",
      "Advanced Programming Interface",
      "Application Process Integration",
      "Advanced Process Interface",
    ],
    correct: 0,
    category: "General",
  },
  {
    question: "In React, what hook is used for side effects?",
    options: ["useState", "useEffect", "useContext", "useReducer"],
    correct: 1,
    category: "React",
  },
  {
    question: "What is the primary purpose of version control (Git)?",
    options: [
      "To compile code",
      "To track changes and collaborate",
      "To deploy applications",
      "To write documentation",
    ],
    correct: 1,
    category: "Development Tools",
  },
  {
    question: "Which HTTP method is used to update a resource?",
    options: ["GET", "POST", "PUT", "DELETE"],
    correct: 2,
    category: "Web Development",
  },
  {
    question: "What is encapsulation in OOP?",
    options: [
      "Hiding implementation details",
      "Creating multiple instances",
      "Inheriting from parent class",
      "Defining interfaces",
    ],
    correct: 0,
    category: "OOP",
  },
  {
    question: "What does SQL stand for?",
    options: [
      "Structured Query Language",
      "Simple Query Language",
      "Standard Query Language",
      "System Query Language",
    ],
    correct: 0,
    category: "Databases",
  },
  {
    question: "Which of these is NOT a programming paradigm?",
    options: ["Object-Oriented", "Functional", "Procedural", "Sequential"],
    correct: 3,
    category: "Programming Concepts",
  },
  {
    question: "What is the main benefit of using TypeScript over JavaScript?",
    options: [
      "Faster execution",
      "Static typing",
      "Smaller file size",
      "Better graphics",
    ],
    correct: 1,
    category: "TypeScript",
  },
];

export default function InterviewPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [isStarted, setIsStarted] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null));

  useEffect(() => {
    if (!isStarted || showResult) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isStarted, showResult]);

  const handleStart = () => {
    setIsStarted(true);
  };

  const handleAnswer = (answerIndex: number) => {
    if (answered) return;
    setSelectedAnswer(answerIndex);
  };

  const handleNext = () => {
    if (selectedAnswer === null) return;

    const newAnswers = [...answers];
    newAnswers[currentQuestion] = selectedAnswer;
    setAnswers(newAnswers);

    if (selectedAnswer === questions[currentQuestion].correct) {
      setScore(score + 1);
    }

    setAnswered(false);
    setSelectedAnswer(null);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleFinish();
    }
  };

  const handleFinish = () => {
    setShowResult(true);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (!isStarted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl w-full"
        >
          <Card className="glass p-12 text-center">
            <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-6">
              <Target className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold mb-4 gradient-text">AI Interview Simulator</h1>
            <p className="text-muted-foreground mb-8 text-lg">
              Test your technical knowledge with 10 carefully curated questions
            </p>

            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <div className="p-4 bg-background/50 rounded-lg">
                <p className="text-2xl font-bold text-primary">10</p>
                <p className="text-sm text-muted-foreground">Questions</p>
              </div>
              <div className="p-4 bg-background/50 rounded-lg">
                <p className="text-2xl font-bold text-primary">10</p>
                <p className="text-sm text-muted-foreground">Minutes</p>
              </div>
              <div className="p-4 bg-background/50 rounded-lg">
                <p className="text-2xl font-bold text-primary">MCQ</p>
                <p className="text-sm text-muted-foreground">Format</p>
              </div>
            </div>

            <div className="space-y-3 mb-8 text-left">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                <p className="text-sm text-muted-foreground">Answer all questions before time runs out</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                <p className="text-sm text-muted-foreground">Each question has one correct answer</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                <p className="text-sm text-muted-foreground">Your score will be calculated at the end</p>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <Button onClick={handleStart} size="lg" className="gradient-primary">
                Start Interview
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/student">
                  <Home className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Link>
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  if (showResult) {
    const percentage = (score / questions.length) * 100;
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full"
        >
          <Card className="glass p-12 text-center">
            <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-6">
              <Trophy className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Interview Complete!</h1>
            <p className="text-muted-foreground mb-8">
              Here's how you performed
            </p>

            <div className="mb-8">
              <div className="text-6xl font-bold gradient-text mb-2">
                {score}/{questions.length}
              </div>
              <p className="text-xl text-muted-foreground">
                {percentage.toFixed(0)}% Score
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <div className="p-4 bg-background/50 rounded-lg">
                <CheckCircle2 className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <p className="text-2xl font-bold">{score}</p>
                <p className="text-sm text-muted-foreground">Correct</p>
              </div>
              <div className="p-4 bg-background/50 rounded-lg">
                <XCircle className="w-8 h-8 text-red-500 mx-auto mb-2" />
                <p className="text-2xl font-bold">{questions.length - score}</p>
                <p className="text-sm text-muted-foreground">Incorrect</p>
              </div>
              <div className="p-4 bg-background/50 rounded-lg">
                <Clock className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold">{10 - minutes}m</p>
                <p className="text-sm text-muted-foreground">Time Used</p>
              </div>
            </div>

            <Badge
              className={`${
                percentage >= 80
                  ? "bg-green-500/20 text-green-500"
                  : percentage >= 60
                  ? "bg-yellow-500/20 text-yellow-500"
                  : "bg-red-500/20 text-red-500"
              } px-6 py-2 text-lg mb-8`}
            >
              {percentage >= 80
                ? "Excellent Performance!"
                : percentage >= 60
                ? "Good Job!"
                : "Keep Practicing!"}
            </Badge>

            <div className="flex gap-4 justify-center">
              <Button onClick={() => window.location.reload()} className="gradient-primary">
                Retry Interview
              </Button>
              <Button variant="outline" asChild>
                <Link href="/student">Back to Dashboard</Link>
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen p-4 md:p-8 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">Interview Preparation</h1>
            <p className="text-muted-foreground">
              Question {currentQuestion + 1} of {questions.length}
            </p>
          </div>
          <Card className="glass p-4 flex items-center gap-3">
            <Clock className="w-5 h-5 text-primary" />
            <span className="text-2xl font-bold tabular-nums">
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </span>
          </Card>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="glass p-8 mb-6">
              <Badge className="mb-4">{question.category}</Badge>
              <h2 className="text-2xl font-bold mb-6">{question.question}</h2>

              <RadioGroup value={selectedAnswer?.toString()} onValueChange={(value) => handleAnswer(parseInt(value))}>
                <div className="space-y-3">
                  {question.options.map((option, index) => (
                    <div
                      key={index}
                      className={`flex items-center space-x-3 p-4 rounded-lg border transition-all cursor-pointer ${
                        selectedAnswer === index
                          ? "border-primary bg-primary/10"
                          : "border-border hover:border-primary/50"
                      }`}
                      onClick={() => handleAnswer(index)}
                    >
                      <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                      <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </Card>

            <div className="flex justify-between items-center">
              <Button variant="outline" asChild>
                <Link href="/student">
                  <Home className="w-4 h-4 mr-2" />
                  Exit Interview
                </Link>
              </Button>
              <Button
                onClick={handleNext}
                disabled={selectedAnswer === null}
                className="gradient-primary"
                size="lg"
              >
                {currentQuestion === questions.length - 1 ? "Finish" : "Next Question"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
