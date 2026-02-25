#!/bin/bash

# Integration Test Script for Company Intel + Round Mapping
# Tests various company/skill combinations

echo "================================"
echo "Company Intel + Round Mapping"
echo "Integration Test Scenarios"
echo "================================"

cat << 'EOF'

## TEST SCENARIO 1: Enterprise + Full DSA Stack
### Input:
- Company: Amazon
- Role: Senior Backend Engineer  
- Job Description: Full Stack engineer with 5+ years, expert DSA, System Design, Java/Python

### Expected Output:
✓ Company Size: Enterprise (2000+ employees)
✓ Industry: Technology Services
✓ Hiring Focus: Structured DSA + Core Fundamentals
✓ Focus Areas:
  - Strong foundation in Data Structures & Algorithms
  - Core Computer Science concepts (OS, Networks, DBMS)
  - Problem-solving with optimization focus
  - System Design fundamentals

✓ Round Mapping (4 Rounds):
  Round 1: Online Assessment
  - Type: Coding challenge
  - Why Matters: Filters candidates on problem-solving speed
  - Focus: DSA problems + aptitude
  
  Round 2: Technical Round 1 (DSA)
  - Type: Live coding
  - Why Matters: Deep dive into algorithmic thinking
  - Focus: Medium-Hard DSA + trade-offs
  
  Round 3: Technical Round 2 (Core CS + Projects)
  - Type: System design or project deep-dive
  - Why Matters: Evaluates CS concepts depth
  - Focus: System Design, DBMS, OS, Networking
  
  Round 4: HR / Culture Fit
  - Type: HR discussion
  - Why Matters: Culture alignment check
  - Focus: Communication, cultural fit

---

## TEST SCENARIO 2: Startup + React/Node Stack
### Input:
- Company: TechStartup (Custom)
- Role: Full Stack Developer
- Job Description: React + Node.js startup, practical skills, ship fast, small team

### Expected Output:
✓ Company Size: Startup (< 200 employees)
✓ Industry: Technology Services (or inferred from keywords)
✓ Hiring Focus: Practical Problem Solving + Stack Depth
✓ Focus Areas:
  - Deep expertise in specific tech stack (React/Node)
  - Practical implementation skills
  - Quick learning and adaptability
  - Full-stack thinking and ownership

✓ Round Mapping (3 Rounds):
  Round 1: Practical Coding Challenge
  - Type: Build a small feature
  - Why Matters: Startups value shipping speed
  - Focus: Practical implementation, code quality
  
  Round 2: System Design & Architecture
  - Type: Design discussion
  - Why Matters: Show end-to-end thinking
  - Focus: Scalability, tech choices, trade-offs
  
  Round 3: Team & Culture Fit
  - Type: Casual team discussion
  - Why Matters: Culture mesh and collaboration
  - Focus: Ownership, adaptability, learning

---

## TEST SCENARIO 3: Mid-size + Core CS (TCS/Infosys)
### Input:
- Company: Infosys
- Role: Software Engineer
- Job Description: Mid-size IT services, Java, C++, DBMS, basic DSA

### Expected Output:
✓ Company Size: Enterprise (Known enterprise)
✓ Industry: Technology Services / IT Services
✓ Hiring Focus: Structured DSA + Core Fundamentals
✓ Round Mapping (4 Rounds): Adjusted for mid-size process

---

## TEST SCENARIO 4: Unknown Company + Minimal Skills
### Input:
- Company: (Empty or Unknown Company Name)
- Role: Junior Developer
- Job Description: Small, generic JD with minimal technical skills mentioned

### Expected Output:
✓ Company Size: Startup (Default for unknowns)
✓ Industry: Technology Services (Default)
✓ Company Name: "Unknown Company"
✓ Hiring Focus: Practical problem solving approach
✓ Round Mapping: 3 Rounds (Startup format) with general guidance

---

## TEST VERIFICATION CHECKLIST

### Data Persistence:
✓ Company intel saved to localStorage with analysis
✓ Round mapping included in saved entry
✓ Data persists when viewing /history
✓ Can reload results page and see intel preserved

### UI Rendering:
✓ Company Intel card displays all 4 fields (name, industry, size, hiring focus)
✓ Vertical timeline renders correctly
✓ Each round card expands/collapses on click
✓ Timeline dots numbered 1-4 (or 1-3 for startup)
✓ Focus areas display as badges

### Interactivity:
✓ Clicking round card expands with full details
✓ "Why This Round Matters" explains purpose
✓ Preparation tips are visible when expanded
✓ Demo mode notice displays at top of intel section

### Responsive Design:
✓ Company info grid stacks on mobile
✓ Timeline displays properly on mobile
✓ Text is readable and buttons are clickable

---

## DEMO MODE NOTE
"Demo Mode: Company intel generated heuristically for reference."

This notice appears on the Company Intel section to indicate the company 
size and industry are inferred, not from real data.

EOF

echo "================================"
echo "Test scenarios documented above"
echo "================================"
