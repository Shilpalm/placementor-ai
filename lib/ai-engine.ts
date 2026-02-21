// AI Engine for Placementor AI
// Rule-based scoring and matching system

export const SKILLS_DATABASE = [
  "Python",
  "Java",
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Machine Learning",
  "Deep Learning",
  "Data Structures",
  "Algorithms",
  "Cloud Computing",
  "AWS",
  "Azure",
  "Docker",
  "Kubernetes",
  "SQL",
  "MongoDB",
  "Git",
  "CI/CD",
  "Agile",
  "Problem Solving",
  "Communication",
  "Leadership",
  "Team Collaboration",
];

export const COMPANIES_DATABASE = [
  { name: "Google", requiredSkills: ["Python", "Machine Learning", "Algorithms", "Cloud Computing"], tier: "A" },
  { name: "Amazon", requiredSkills: ["Java", "AWS", "Data Structures", "Problem Solving"], tier: "A" },
  { name: "Microsoft", requiredSkills: ["TypeScript", "Azure", "React", "CI/CD"], tier: "A" },
  { name: "Meta", requiredSkills: ["React", "Python", "Machine Learning", "Data Structures"], tier: "A" },
  { name: "Apple", requiredSkills: ["Python", "Machine Learning", "Algorithms"], tier: "A" },
  { name: "Infosys", requiredSkills: ["Java", "SQL", "Agile", "Communication"], tier: "B" },
  { name: "TCS", requiredSkills: ["Java", "SQL", "Problem Solving", "Team Collaboration"], tier: "B" },
  { name: "Wipro", requiredSkills: ["Java", "Cloud Computing", "SQL"], tier: "B" },
  { name: "Cognizant", requiredSkills: ["JavaScript", "Node.js", "SQL", "Agile"], tier: "B" },
  { name: "Accenture", requiredSkills: ["Python", "Cloud Computing", "Communication", "Leadership"], tier: "B" },
];

interface AnalyzeResult {
  resume_score: number;
  placement_probability: number;
  strengths: string[];
  missing_skills: string[];
  skill_categories: {
    technical: string[];
    soft: string[];
  };
}

interface CompanyMatch {
  name: string;
  score: number;
  matching_skills: string[];
  tier: string;
}

export function analyzeResume(resumeText: string): AnalyzeResult {
  const normalizedText = resumeText.toLowerCase();
  
  // Detect skills in resume
  const detectedSkills = SKILLS_DATABASE.filter((skill) =>
    normalizedText.includes(skill.toLowerCase())
  );

  // Calculate base score
  const skillCount = detectedSkills.length;
  const baseScore = 50;
  const scorePerSkill = 10;
  const maxScore = 100;
  
  const calculatedScore = Math.min(baseScore + (skillCount * scorePerSkill / 2), maxScore);
  const resumeScore = Math.round(calculatedScore);

  // Calculate placement probability with some randomization
  const probabilityVariance = Math.floor(Math.random() * 10);
  const placementProbability = Math.min(Math.max(resumeScore - probabilityVariance, 40), 95);

  // Categorize skills
  const technicalSkills = [
    "Python", "Java", "JavaScript", "TypeScript", "React", "Node.js",
    "Machine Learning", "Deep Learning", "Data Structures", "Algorithms",
    "Cloud Computing", "AWS", "Azure", "Docker", "Kubernetes",
    "SQL", "MongoDB", "Git", "CI/CD"
  ];

  const softSkills = [
    "Problem Solving", "Communication", "Leadership", "Team Collaboration", "Agile"
  ];

  const categorizedSkills = {
    technical: detectedSkills.filter(skill => technicalSkills.includes(skill)),
    soft: detectedSkills.filter(skill => softSkills.includes(skill))
  };

  // Find missing important skills
  const importantSkills = [
    "Python", "Java", "Data Structures", "Algorithms", "Problem Solving",
    "Communication", "Cloud Computing", "Machine Learning"
  ];
  
  const missingSkills = importantSkills.filter(
    (skill) => !detectedSkills.includes(skill)
  );

  return {
    resume_score: resumeScore,
    placement_probability: placementProbability,
    strengths: detectedSkills.slice(0, 8), // Top strengths
    missing_skills: missingSkills.slice(0, 6), // Top missing skills
    skill_categories: categorizedSkills
  };
}

export function matchCompanies(userSkills: string[]): CompanyMatch[] {
  const matches: CompanyMatch[] = [];

  for (const company of COMPANIES_DATABASE) {
    const matchingSkills = company.requiredSkills.filter((skill) =>
      userSkills.some((userSkill) => 
        userSkill.toLowerCase() === skill.toLowerCase()
      )
    );

    const matchPercentage = (matchingSkills.length / company.requiredSkills.length) * 100;
    
    // Add some variance for realism
    const variance = Math.floor(Math.random() * 8) - 4;
    const finalScore = Math.min(Math.max(Math.round(matchPercentage + variance), 40), 98);

    matches.push({
      name: company.name,
      score: finalScore,
      matching_skills: matchingSkills,
      tier: company.tier
    });
  }

  // Sort by score descending
  matches.sort((a, b) => b.score - a.score);

  // Return top 5
  return matches.slice(0, 5);
}

export function getAnalytics() {
  // Simulated analytics data
  return {
    placement_rate: 82,
    total_students: 520,
    departments: {
      "AI & ML": 88,
      "Computer Science": 84,
      "Electronics": 70,
      "Mechanical": 60,
      "Civil": 55
    },
    top_skills: [
      { skill: "Python", demand: 92 },
      { skill: "Machine Learning", demand: 85 },
      { skill: "Cloud Computing", demand: 78 },
      { skill: "Data Structures", demand: 88 },
      { skill: "React", demand: 75 }
    ],
    monthly_placements: [
      { month: "Jan", placements: 45 },
      { month: "Feb", placements: 52 },
      { month: "Mar", placements: 48 },
      { month: "Apr", placements: 65 },
      { month: "May", placements: 78 },
      { month: "Jun", placements: 92 }
    ],
    recruiter_stats: {
      total_recruiters: 124,
      active_recruiters: 89,
      companies_visiting: 156
    }
  };
}

export function searchCandidates(skillQuery: string) {
  // Simulated candidate data
  const candidates = [
    {
      id: 1,
      name: "Amit Sharma",
      skills: ["Python", "Machine Learning", "Data Science", "TensorFlow"],
      cgpa: 8.9,
      department: "AI & ML",
      resume_score: 92,
      compatibility_score: 95,
      github_score: 88
    },
    {
      id: 2,
      name: "Priya Patel",
      skills: ["React", "TypeScript", "Node.js", "MongoDB"],
      cgpa: 8.7,
      department: "Computer Science",
      resume_score: 88,
      compatibility_score: 90,
      github_score: 82
    },
    {
      id: 3,
      name: "Rahul Kumar",
      skills: ["Java", "Spring Boot", "SQL", "Docker"],
      cgpa: 8.5,
      department: "Computer Science",
      resume_score: 85,
      compatibility_score: 87,
      github_score: 75
    },
    {
      id: 4,
      name: "Sneha Reddy",
      skills: ["Python", "Deep Learning", "TensorFlow", "Cloud Computing"],
      cgpa: 9.1,
      department: "AI & ML",
      resume_score: 94,
      compatibility_score: 93,
      github_score: 92
    },
    {
      id: 5,
      name: "Vikram Singh",
      skills: ["JavaScript", "React", "Node.js", "AWS"],
      cgpa: 8.3,
      department: "Computer Science",
      resume_score: 82,
      compatibility_score: 85,
      github_score: 78
    }
  ];

  if (!skillQuery || skillQuery.trim() === "") {
    return candidates;
  }

  // Filter candidates by skill
  const normalizedQuery = skillQuery.toLowerCase();
  return candidates.filter(candidate =>
    candidate.skills.some(skill => skill.toLowerCase().includes(normalizedQuery))
  ).sort((a, b) => b.compatibility_score - a.compatibility_score);
}
