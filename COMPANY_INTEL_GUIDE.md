# Company Intel + Round Mapping - Quick Reference

## What's New? 🎉

The Placement Readiness Platform now includes **Company Intel & Round Mapping** - AI-powered interview strategies tailored to your target company!

---

## When You See Company Intel

When you analyze a job description, you'll see:

### 1️⃣ Company Information Block
- **Company Name:** The company you're applying to
- **Industry:** Inferred from company name and job description
- **Estimated Size:** Startup / Mid-size / Enterprise (with employee range)
- **Typical Hiring Focus:** What this company size usually looks for

### 2️⃣ Dynamic Round Mapping
An interactive timeline showing the expected interview rounds:
- **Before clicking:** See round number, title, and duration
- **After clicking:** See detailed explanation of:
  - Why this round is important
  - What areas to focus on
  - Preparation tips specific to this round

---

## How It Works

### Company Size Detection
```
amazon, google, microsoft, meta, apple
↓
Recognized as Enterprise
↓
4-Round Interview Structure
(Online Assessment → DSA → Core CS → HR)
```

### Unknown Companies
```
Company name not in our database
↓
Defaults to Startup structure
↓
3-Round Interview Structure  
(Practical Coding → System Design → Culture Fit)
```

---

## Interview Round Examples

### 🏢 Enterprise Company (e.g., Amazon)
**Round 1: Online Assessment** (90 mins)
- Why: Filters on problem-solving speed
- Focus: DSA problems + aptitude testing
- Tips: Practice 20-30 medium problems

**Round 2: Technical DSA** (60 mins)
- Why: Deep algorithmic thinking
- Focus: Complex DSA problems with trade-offs
- Tips: Explain approach before coding

**Round 3: Core CS + Projects** (60 mins)
- Why: Depth in computer science fundamentals
- Focus: System Design, DBMS, OS concepts
- Tips: Have projects ready to discuss

**Round 4: HR** (30-45 mins)
- Why: Culture fit and communication
- Focus: Behavioral questions
- Tips: Prepare your story in STAR format

---

### 🚀 Startup Company
**Round 1: Practical Coding** (90 mins)
- Why: Startups value shipping speed
- Focus: Build a real feature end-to-end
- Tips: Working code > perfect code

**Round 2: System Design** (60 mins)
- Why: Can you architect at scale?
- Focus: How you'd design and scale systems
- Tips: Discuss alternatives openly

**Round 3: Culture Fit** (45 mins)
- Why: Works well with the team?
- Focus: Collaboration and learning mindset
- Tips: Show genuine interest in their problem

---

## How to Use

### Step 1: Go to Job Analysis Page
```
URL: http://localhost:5173/analyze
```

### Step 2: Enter Job Details
- **Company Name** (optional): "Amazon", "Startup Inc", etc.
- **Role** (optional): "Senior Backend Engineer"
- **Job Description** (required): Paste the full job description

### Step 3: Analyze
Click "Analyze Job Description" button

### Step 4: View Results
You'll see:
1. **Company Intel** - What the company looks for
2. **Round Mapping** - The interview flow
3. **Extracted Skills** - What the job requires
4. **7-Day Plan** - How to prepare
5. **Interview Checklist** - What to practice
6. **Sample Questions** - Example interview questions

### Step 5: Expand Rounds
Click on any round card to see:
- Full description
- Why it matters for your preparation
- Specific focus areas
- Detailed preparation tips

---

## Pro Tips 💡

### For Enterprise Companies
- Start early with DSA practice
- Study system design concepts
- Focus on optimization and trade-offs
- Prepare behavioral examples

### For Startups
- Build projects that you can discuss
- Understand your full tech stack deeply
- Show you can ship quickly
- Demonstrate learning agility

### For Mid-size Companies
- Balanced approach to DSA + practical
- Know your specialty well
- Discuss actual projects you've worked on
- Show communication skills

---

## What Gets Saved?

When you analyze a job:
- ✅ Company Intel (size, industry, hiring focus)
- ✅ Round Mapping (all 3-4 rounds with details)
- ✅ Extracted Skills
- ✅ Readiness Score
- ✅ 7-Day Study Plan
- ✅ Interview Checklist
- ✅ Interview Questions

Everything is saved to **History** so you can revisit it anytime.

---

## Industry Categories

The system recognizes these industries:
- Finance & Banking
- E-commerce
- Social & Communication
- Cloud & Infrastructure
- Healthcare & Biotech
- EdTech
- Gaming & Entertainment
- Automotive
- Data & Analytics
- Technology Services (default)

---

## Known Enterprise Companies

The system recognizes 40+ major companies including:
- **Tech:** Amazon, Google, Microsoft, Meta, Apple, Netflix
- **IT Services:** Infosys, TCS, Wipro, Cognizant, Accenture
- **Finance:** Goldman Sachs, JPMorgan, Morgan Stanley
- **Startups:** Uber, Airbnb, Stripe, Dropbox
- **SaaS:** Salesforce, Adobe, Slack, Notion
- ...and many more!

---

## Demo Mode Note

⚠️ **Important:** Company Intel is generated heuristically for reference only.
- Company sizes are estimates
- Industries are inferred from keywords
- Use as guidance, not absolute truth
- Always research the actual company separately

---

## Feedback

If you notice:
- A company should have a different size classification
- An industry needs better detection
- A round mapping should be adjusted

Feel free to provide feedback and suggest improvements!

---

**Happy Preparation! 🚀**

Use this Company Intel to craft a targeted preparation strategy that matches your dream company's actual interview process.
