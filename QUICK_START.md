# PlaceMentor AI - Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Run the Application

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

### 2. Create Your Account

1. Click **"Get Started"** on the homepage
2. Fill in your details:
   - Full Name
   - Email
   - Password
   - Select Role (Student/Admin/Recruiter)
3. Click **"Create Account"**
4. You'll be auto-logged in and redirected to your dashboard

### 3. Explore Features

Choose your role to explore:

#### As a Student
1. Navigate to Student Dashboard
2. Paste your resume in the text area
3. Click **"Analyze with AI"**
4. View your scores, skills, and company matches
5. Try the **Interview Simulator**

#### As an Admin
1. Navigate to Admin Dashboard
2. View comprehensive analytics
3. Explore interactive charts
4. Download CSV reports

#### As a Recruiter
1. Navigate to Recruiter Dashboard
2. Search for candidates by skill
3. View AI compatibility scores
4. Shortlist top candidates

## 📱 Demo Credentials

For quick testing, use any of these:

**Student Account**
- Email: `student@demo.com`
- Password: `password123`
- Role: Student

**Admin Account**
- Email: `admin@demo.com`
- Password: `password123`
- Role: Admin

**Recruiter Account**
- Email: `recruiter@demo.com`
- Password: `password123`
- Role: Recruiter

> Note: Since auth uses localStorage, create these accounts on first use

## 🎯 Key Features to Try

### 1. Resume Analysis
```
Navigate: Student Dashboard → Upload Resume section
Action: Paste resume text → Click "Analyze with AI"
Result: Get scores, skills breakdown, and company recommendations
```

### 2. Interview Simulator
```
Navigate: Student Dashboard → Interview Prep section
Action: Click "Start Practice Session"
Result: Complete 10 MCQ questions with timer and get scored
```

### 3. Analytics Dashboard
```
Navigate: Admin Dashboard
Action: View all charts and statistics
Result: See department-wise placement, skills demand, trends
```

### 4. Download Reports
```
Navigate: Admin Dashboard → Reports section
Action: Click any export button
Result: CSV file downloads with analytics data
```

### 5. Candidate Search
```
Navigate: Recruiter Dashboard
Action: Enter skill name (e.g., "Python") → Click Search
Result: See matching candidates with AI scores
```

### 6. Shortlist Candidates
```
Navigate: Recruiter Dashboard
Action: Click "Shortlist" button on any candidate
Result: Candidate added to shortlist section
```

## 📊 Sample Resume for Testing

Use this sample resume in the Student Dashboard:

```
John Doe
Computer Science Student

EDUCATION
Bachelor of Technology in Computer Science
CGPA: 8.5/10

SKILLS
Programming: Python, Java, JavaScript, C++
Web Development: React, Node.js, Next.js, HTML, CSS
Data Science: Machine Learning, Pandas, NumPy
Tools: Git, Docker, Kubernetes
Cloud: AWS, Azure
Databases: MongoDB, PostgreSQL

PROJECTS
1. E-commerce Platform
   - Built using React and Node.js
   - Implemented payment gateway
   - Used MongoDB for database

2. Machine Learning Image Classifier
   - Developed using Python and TensorFlow
   - Achieved 95% accuracy
   - Deployed on AWS

EXPERIENCE
Software Engineering Intern at Tech Corp
- Worked with React and Node.js
- Developed RESTful APIs
- Collaborated with team of 5 developers

ACHIEVEMENTS
- Won first prize in college hackathon
- Published research paper on AI
- Led coding club with 100+ members
```

## 🔍 What to Expect

### Student Dashboard
- **Resume Score**: 70-95/100 (based on skills)
- **Placement Probability**: 65-90%
- **Skills Detected**: 8-15 skills
- **Company Matches**: Top 5 companies with scores

### Admin Dashboard
- **Placement Rate**: 82%
- **Total Students**: 520
- **Active Recruiters**: 47
- **Companies**: 156

### Recruiter Dashboard
- **Candidates Found**: 8-12 per search
- **Compatibility Scores**: 70-95%
- **Shortlist**: Unlimited candidates

## 💡 Tips

### For Best Experience

1. **Use Sample Resume**: Copy the sample resume above for instant results
2. **Try Different Roles**: Create accounts for each role to see all features
3. **Test Search**: Try searching for "Python", "React", or "Machine Learning"
4. **Complete Interview**: Try to finish all 10 questions in the simulator
5. **Download Reports**: Test all 4 export options in Admin Dashboard

### Navigation

- **Home**: PlaceMentor AI logo (top left)
- **Dashboards**: Top navigation menu
- **Sections**: Sidebar on dashboard pages
- **Logout**: User avatar (top right)

## 🐛 Troubleshooting

### Issue: Resume analysis fails
**Solution**: Ensure resume has at least 50 characters

### Issue: No company matches
**Solution**: Add more skills to your resume text

### Issue: Can't login
**Solution**: Register a new account first

### Issue: Charts not showing
**Solution**: Refresh the page or check browser console

### Issue: CSV download not working
**Solution**: Check browser download settings and pop-up blocker

## 📖 Learn More

- **README.md**: Comprehensive documentation
- **FEATURES.md**: Complete feature list
- **DEPLOYMENT_GUIDE.md**: How to deploy to production
- **IMPLEMENTATION_SUMMARY.md**: Technical details

## 🎨 Customization

### Change Theme Colors

Edit `app/globals.css`:
```css
.dark {
  --primary: oklch(0.65 0.25 265);  /* Change this */
}
```

### Add New Skills

Edit `lib/ai-engine.ts`:
```typescript
const SKILLS_DATABASE = [
  "Python",
  "Java",
  // Add your skills here
];
```

### Modify Scoring

Edit `lib/ai-engine.ts`:
```typescript
const baseScore = 50;  // Change base score
const skillBonus = 10;  // Change skill bonus
```

## 🚀 Next Steps

1. **Explore All Features**: Try each dashboard
2. **Test on Mobile**: Open on your phone
3. **Share with Friends**: Get feedback
4. **Deploy to Vercel**: Make it live (see DEPLOYMENT_GUIDE.md)
5. **Customize**: Adjust colors, skills, scoring to your needs

## 📞 Get Help

- **GitHub Issues**: Report bugs or request features
- **Documentation**: Check README.md for details
- **Community**: Join discussions

---

**Ready to go!** Start exploring PlaceMentor AI now! 🎓

Run `pnpm dev` and visit [http://localhost:3000](http://localhost:3000)
