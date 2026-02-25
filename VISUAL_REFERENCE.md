# Visual Reference - What You'll See

## 🎬 User Interface Walkthrough

### Step 1: The Analyze Page
```
URL: http://localhost:5173/analyze

┌─────────────────────────────────────┐
│         Job Analysis Page           │
├─────────────────────────────────────┤
│                                     │
│  Company Name: [Amazon          ]   │
│  Role: [Senior Full Stack     ]   │
│                                     │
│  Job Description:                   │
│  [Paste long JD here...        ]   │
│                                     │
│  [Load Sample JD] [Analyze]        │
│                                     │
└─────────────────────────────────────┘
```

### Step 2: Results Page (Top Section)
```
URL: http://localhost:5173/results/1234567890

┌─────────────────────────────────────────────────┐
│         Analysis Results                        │
│ Amazon • Senior Full Stack Engineer • Feb 25... │
│                          [New Analysis] button  │
└─────────────────────────────────────────────────┘

┌─ Demo Mode Notice ────────────────────────────┐
│ ℹ️ Demo Mode: Company intel generated         │
│    heuristically for reference.               │
└───────────────────────────────────────────────┘

┌─ Company Intel Block ──────────────────────────┐
│  🏢 Company Intel                             │
├────────────────────────────────────────────────┤
│                                                │
│  ┌──────────┬──────────┬──────────────────┐   │
│  │Company   │Industry  │Est. Size         │   │
│  │          │          │                  │   │
│  │Amazon    │Tech      │🏢 Enterprise     │   │
│  │          │          │2000+ employees   │   │
│  └──────────┴──────────┴──────────────────┘   │
│                                                │
│  💼 Typical Hiring Focus                      │
│                                                │
│  Structured DSA + Core Fundamentals           │
│                                                │
│  ① Strong foundation in Data Structures      │
│  ② Core Computer Science concepts            │
│  ③ Problem-solving with optimization        │
│  ④ System Design fundamentals                │
│                                                │
│  👥 About Enterprises                        │
│  Large established organizations with mature │
│  hiring processes. Expect structured rounds, │
│  heavy focus on DSA and core fundamentals,   │
│  defined interview pipeline.                 │
│                                                │
└────────────────────────────────────────────────┘
```

### Step 3: Results Page (Round Mapping)
```
┌─ Round Mapping Card ───────────────────────────┐
│  💼 Dynamic Round Mapping                     │
│                                                │
│  Interview flow tailored to company size and  │
│  detected skills.                             │
│                                                │
│  ┌──────────────────────────────────────────┐ │
│  │ ① Online Assessment (90 mins)            │ │
│  │    [⚡] Coding Test                      │ │
│  │                                           │ │
│  │    Assessment period. Click to expand.   │ │
│  │    [Click to expand ▼]                   │ │
│  └──────────────────────────────────────────┘ │
│                ↓↓↓ connects to                 │
│  ┌──────────────────────────────────────────┐ │
│  │ ② Technical Round 1 - DSA (60 mins)      │ │
│  │    [📖] Technical                        │ │
│  │                                           │ │
│  │    Live coding with problem discussion.  │ │
│  │    [Click to expand ▼]                   │ │
│  └──────────────────────────────────────────┘ │
│                ↓↓↓ connects to                 │
│  ┌──────────────────────────────────────────┐ │
│  │ ③ Technical Round 2 - Core CS (60 mins)  │ │
│  │    [📖] Technical                        │ │
│  │                                           │ │
│  │    System design or project deep-dive.   │ │
│  │    [Click to expand ▼]                   │ │
│  └──────────────────────────────────────────┘ │
│                ↓↓↓ connects to                 │
│  ┌──────────────────────────────────────────┐ │
│  │ ④ HR / Culture Fit (30-45 mins)          │ │
│  │    [👥] HR                               │ │
│  │                                           │ │
│  │    HR discussion and culture fit check.  │ │
│  │    [Click to expand ▼]                   │ │
│  └──────────────────────────────────────────┘ │
│                                                │
│  🎯 Pro Tip: Each round builds on previous   │
│      performance. Focus on clear             │
│      communication...                        │
│                                                │
└────────────────────────────────────────────────┘
```

### Step 4: Expanded Round Details
```
When user clicks Round 2:

┌──────────────────────────────────────────────┐
│ ②        Technical Round 1 - DSA (60 mins) │ │
│ [📖] Technical                             │ │ [▲ collapse]
├──────────────────────────────────────────────┤
│                                              │
│ Live coding interview with problem          │
│ discussion and optimization.                │
│                                              │
│ ┌────────────────────── 💡 ──────────────┐ │
│ │ Why This Round Matters                 │ │
│ └────────────────────────────────────────┘ │
│ Deep dive into algorithmic thinking. Shows  │
│ your approach to novel problems and         │
│ communication skills.                       │
│                                              │
│ Focus Areas:                                │
│ ┌─────────────┬──────────────┬──────────┐  │
│ │Medium-Hard  │Approach      │Trade-offs│  │
│ │DSA          │explanation   │          │  │
│ └─────────────┴──────────────┴──────────┘  │
│                                              │
│ Preparation Tips:                           │
│ • Walk through solution step-by-step        │
│ • Explain approach before coding            │
│ • Discuss time & space trade-offs           │
│ • Test your code with edge cases            │
│                                              │
└──────────────────────────────────────────────┘
```

### Step 5: Existing Features (Unchanged)
```
Below the new Company Intel & Round Mapping:

┌─ Readiness Score ─────────────────────────────┐
│  Readiness Score (Live)                       │
│                                               │
│  ┌────────────────────────────────────────┐  │
│  │  75 [==============▌        ] 75/100   │  │
│  │                                        │  │
│  │  Excellent! You have strong            │  │
│  │  preparation.                          │  │
│  │                                        │  │
│  │  Base: 65 • Adjusted by skill confidence
│  └────────────────────────────────────────┘  │
│                                               │
└───────────────────────────────────────────────┘

┌─ Key Skills (Interactive) ────────────────────┐
│  Click skills to mark your confidence:        │
│                                               │
│ Core CS:                                      │
│ [✓ DSA] [→ Algorithms] [DBMS] [OS]           │
│                                               │
│ Web:                                          │
│ [React] [Node.js] [REST APIs]                │
│                                               │
│ Legend:                                       │
│ [✓ Know] = +2 to score                       │
│ [→ Practice] = -2 from score                 │
│                                               │
└───────────────────────────────────────────────┘

... (7-day plan, interview questions, etc follow)
```

---

## 🎯 Different Company Scenarios

### Scenario A: Enterprise (Amazon)
```
Company Intel Output:
┌─────────────────────────────────────┐
│ Company: Amazon                      │
│ Industry: Technology Services        │
│ Size: 🏢 Enterprise (2000+)          │
├─────────────────────────────────────┤
│ Hiring Focus:                        │
│ Structured DSA + Core Fundamentals  │
│                                      │
│ Focus Areas:                         │
│ • Strong DSA foundation             │
│ • Core CS concepts (OS, Networks)   │
│ • Problem-solving + optimization    │
│ • System Design fundamentals        │
└─────────────────────────────────────┘

Round Mapping: 4 ROUNDS
Round 1: Online Assessment
Round 2: Technical DSA  
Round 3: Core CS + Projects
Round 4: HR
```

---

### Scenario B: Startup
```
Company Intel Output:
┌─────────────────────────────────────┐
│ Company: TechStartup                 │
│ Industry: Cloud & Infrastructure     │
│ Size: 🚀 Startup (<200)             │
├─────────────────────────────────────┤
│ Hiring Focus:                        │
│ Practical Problem Solving + Stack...│
│                                      │
│ Focus Areas:                         │
│ • Deep expertise in specific stack  │
│ • Practical implementation skills   │
│ • Quick learning & adaptability     │
│ • Full-stack thinking & ownership   │
└─────────────────────────────────────┘

Round Mapping: 3 ROUNDS
Round 1: Practical Coding Challenge
Round 2: System Design & Architecture
Round 3: Team & Culture Fit
```

---

### Scenario C: Unknown Company
```
Company Intel Output:
┌─────────────────────────────────────┐
│ Company: Unknown Company             │
│ Industry: Technology Services        │
│ Size: 🚀 Startup (<200)             │
├─────────────────────────────────────┤
│ Hiring Focus:                        │
│ Practical Problem Solving + Stack...│
│                                      │
│ (Default to Startup structure)       │
│                                      │
│ Note: Since company not recognized,  │
│       defaulting to startup approach │
└─────────────────────────────────────┘

Round Mapping: 3 ROUNDS
(Same as Scenario B)
```

---

## 📱 Mobile View

### Company Intel on Mobile
```
Screen width: 375px

┌─────────────────────────┐
│  Demo Mode Notice       │
│  ℹ️ Demo Mode...       │
└─────────────────────────┘

┌─────────────────────────┐
│  Company: Amazon        │
├─────────────────────────┤
│  Industry: Tech         │
├─────────────────────────┤
│  Size: Enterprise 2000+ │
├─────────────────────────┤
│  Typical Hiring Focus   │
│                         │
│  Structured DSA...      │
│                         │
│  1️⃣ Strong DSA...      │
│  2️⃣ Core CS...        │
│  3️⃣ Problem-solving...│
│  4️⃣ System Design...  │
│                         │
│  About Enterprises      │
│  Large established... │
│                         │
└─────────────────────────┘
```

### Round Timeline on Mobile
```
┌─────────────────────────┐
│  Dynamic Round Mapping  │
│                         │
│  Interview flow tailored
│                         │
│  🔵                     │
│  ① Online Assessment   │
│  (90 mins)              │
│  [Click to expand ▼]    │
│  ║                      │
│  🔵                     │
│  ② Technical Round 1   │
│  (60 mins)              │
│  [Click to expand ▼]    │
│  ║                      │
│  🔵                     │
│  ③ Technical Round 2   │
│  (60 mins)              │
│  [Click to expand ▼]    │
│  ║                      │
│  🔵                     │
│  ④ HR / Culture Fit   │
│  (30-45 mins)           │
│  [Click to expand ▼]    │
│                         │
│  🎯 Pro Tip: Each      │
│  round builds...       │
│                         │
└─────────────────────────┘
```

---

## 🎨 Color Scheme Reference

### Company Size Colors
```
Enterprise (Enterprise): 
├─ Background: Slate-50
├─ Border: Slate-200
├─ Badge: Slate-700 bg-slate-100
└─ Icon: 🏢

Mid-size (Mid-size):
├─ Background: Purple-50
├─ Border: Purple-200
├─ Badge: Purple-700 bg-purple-100
└─ Icon: 📊

Startup (Startup):
├─ Background: Blue-50
├─ Border: Blue-200
├─ Badge: Blue-700 bg-blue-100
└─ Icon: 🚀
```

### Round Type Colors
```
Coding:
├─ Badge: Blue-100
├─ Text: Blue-700
├─ Border: Blue-300
└─ Icon: ⚡

Technical:
├─ Badge: Purple-100
├─ Text: Purple-700
├─ Border: Purple-300
└─ Icon: 📖

HR:
├─ Badge: Green-100
├─ Text: Green-700
├─ Border: Green-300
└─ Icon: 👥
```

---

## 🔔 Interactive States

### Round Card States
```
COLLAPSED (default):
┌────────────────────────────────────┐
│ 1️⃣ Online Assessment (90 mins)    │▼
│    Assessment period...             │
└────────────────────────────────────┘

HOVER:
┌────────────────────────────────────┐
│ 1️⃣ Online Assessment (90 mins)    │▼
│    Assessment period...             │
│    [shadow increases, subtle border]│
└────────────────────────────────────┘

EXPANDED:
┌────────────────────────────────────┐
│ 1️⃣ Online Assessment (90 mins)    │▲
│    Assessment period...             │
│                                     │
│    Full description...              │
│                                     │
│    💡 Why Matters:                 │
│    Explanation text...             │
│                                     │
│    Focus Areas: [badges display]   │
│    Tips: [bulleted tips]           │
│                                     │
│    [ring-2 ring-primary effect]    │
└────────────────────────────────────┘
```

---

## ✨ Animation Effects

### Timeline Appearance
- Vertical line connects dots with gradient
- First dot: Solid primary color
- Last dot: Fades to primary/30
- Smooth scroll behavior on expand

### Card Expand
- Smooth height transition
- Content fades in
- Border ring appears
- Shadow increases

### Hover Effects
- Background color shift
- Border color change
- Subtle shadow increase
- Cursor pointer feedback

---

## 📊 Data Visibility Examples

### What Shows in /history
```
History Entries List:

┌──────────────────────────────────┐
│ Amazon                 Created: 5m ago
│ Senior Full Stack      New Analysis
│  ┌────────────────────┐
│  │ Company Intel: ✓   │
│  │ Generated: Feb 25  │
│  └────────────────────┘
│ 
│ [View Full Analysis →]
└──────────────────────────────────┘

(When clicked, shows full results page
 with Company Intel + Round Mapping)
```

---

## 🎯 Key Visual Elements

✅ Company Intel Card
- White background with colored border
- Four-field grid layout (mobile: stack)
- Color-coded size with icon
- Hiring focus section with numbered items
- About section for education

✅ Round Mapping Timeline
- Vertical line with numbered dots
- Card-per-round design
- Expandable for details
- Icon badges for round type
- "Why it matters" highlighted
- Focus areas as badges
- Tips as bulleted list

✅ Demo Mode Notice
- Amber background (amber-50)
- Information icon (ℹ️)
- Clear, concise text
- Positioned at top

---

**All visual elements are responsive and maintain premium design aesthetics across all device sizes.**
