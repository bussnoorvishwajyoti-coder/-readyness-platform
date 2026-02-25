# Developer Quick Start - Company Intel Implementation

## 🔧 Code Structure

### Core Intelligence Layer
**Location:** `src/lib/companyIntel.js`

```javascript
// Main function to generate all company intel
generateCompanyIntel(companyName, jdText, skills)
├─ detectCompanySize(companyName)      // Enterprise/Mid-size/Startup
├─ inferIndustry(companyName, jdText)  // Industry detection
├─ getHiringFocus(companySize)         // Focus areas per size
└─ generateRoundMapping(skills, size)  // Dynamic rounds

// Helper functions for round generation
├─ generateEnterpriseRounds()          // 4-round structure
├─ generateMidsizeRounds()             // 3-4 round structure
└─ generateStartupRounds()             // 3-round structure
```

### Company Detection Logic
```javascript
detectCompanySize(companyName)
// Returns: "Enterprise" | "Mid-size" | "Startup"

// Algorithm:
// 1. Check KNOWN_ENTERPRISES array (40+ companies)
// 2. Case-insensitive substring matching
// 3. Default to "Startup" if no match
```

### Industry Inference Logic
```javascript
inferIndustry(companyName, jdText)
// Returns: Industry string from 10 categories

// Algorithm:
// 1. Combine company name + JD text
// 2. Check INDUSTRY_KEYWORDS for matches
// 3. Return first matching industry
// 4. Default to "Technology Services"

// Categories:
// - Finance & Banking
// - E-commerce
// - Social & Communication
// - Cloud & Infrastructure
// - Healthcare & Biotech
// - EdTech
// - Gaming & Entertainment
// - Automotive
// - Data & Analytics
// - Technology Services
```

---

## 🎨 UI Components

### CompanyIntel Component
**Location:** `src/components/CompanyIntel.jsx`

```jsx
<CompanyIntel intel={intel} />

intel object structure:
{
  companyName: string,
  industry: string,
  size: "Enterprise" | "Mid-size" | "Startup",
  hiringFocus: string,
  hiringFocusAreas: [string],
  roundMapping: [rounds],
  isDemo: true
}
```

**Renders:**
- Company info card (name, industry, size)
- Typical hiring focus section
- Size explanation
- Demo mode notice

### RoundMapping Component
**Location:** `src/components/RoundMapping.jsx`

```jsx
<RoundMapping roundMapping={roundMapping} />

roundMapping array structure:
[
  {
    round: string,              // "Round 1: Online Assessment"
    type: "coding|technical|hr",
    duration: string,           // "90 mins"
    description: string,
    whyMatters: string,
    focusAreas: [string],
    preparationTips: [string]
  },
  // ... more rounds
]
```

**Features:**
- Vertical timeline visualization
- Expandable/collapsible cards
- Color-coded round types
- Interactive state management

---

## 🔄 Data Flow

### Analysis Generation Flow
```
Analyze.jsx (page)
├─ User fills form
├─ Calls generateAnalysis() - existing function
├─ Calls extractSkills() - existing function
├─ Calls generateCompanyIntel() - NEW
│  └─ Generates: size, industry, hiring focus, rounds
├─ Calls saveAnalysis() - modified
│  └─ Saves: analysis + companyIntel
└─ Navigate to /results/:id
```

### Results Display Flow
```
Results.jsx (page)
├─ Loads analysis from storage
├─ Renders CompanyIntel component
│  └─ Shows size, industry, focus areas
├─ Renders RoundMapping component
│  └─ Shows interactive timeline
├─ Renders existing features
│  └─ Skills, plan, checklist, questions
└─ All data persists on reload
```

---

## 💾 Storage Structure

### Before (analysis entry)
```javascript
{
  id: string,
  createdAt: string,
  company: string,
  role: string,
  jdText: string,
  extractedSkills: object,
  readinessScore: number,
  checklist: array,
  plan: array,
  questions: array
}
```

### After (analysis entry)
```javascript
{
  id: string,
  createdAt: string,
  company: string,
  role: string,
  jdText: string,
  extractedSkills: object,
  readinessScore: number,
  checklist: array,
  plan: array,
  questions: array,
  skillConfidenceMap: object,        // Already existed, now saved
  companyIntel: {                    // NEW
    companyName: string,
    industry: string,
    size: string,
    hiringFocus: string,
    hiringFocusAreas: [string],
    roundMapping: [rounds],
    isDemo: boolean
  }
}
```

---

## 🚀 How to Extend

### Add New Enterprise Companies
**File:** `src/lib/companyIntel.js` (line ~6)
```javascript
const KNOWN_ENTERPRISES = [
  // ... existing companies
  'mynewcompany'  // Just add here
]
// Case-insensitive matching, so 'MyNewCompany' will match
```

### Add New Industry Category
**File:** `src/lib/companyIntel.js` (line ~15)
```javascript
const INDUSTRY_KEYWORDS = {
  // ... existing industries
  'My New Category': [
    'keyword1', 'keyword2', 'phrase that matches'
  ]
}
```

### Adjust Round Structure
**File:** `src/lib/companyIntel.js` (functions ~85-250)
- Modify `generateEnterpriseRounds()`
- Modify `generateMidsizeRounds()`
- Modify `generateStartupRounds()`

Each returns array of round objects.

### Style Updates
**Files:** `src/components/CompanyIntel.jsx` and `RoundMapping.jsx`
- Update Tailwind classes
- Modify color schemes
- Adjust spacing/sizing

---

## 🧪 Testing Checklist

### Unit Testing
```javascript
// Test company detection
expect(detectCompanySize('Amazon')).toBe('Enterprise')
expect(detectCompanySize('Unknown')).toBe('Startup')

// Test industry inference
expect(inferIndustry('Meta', jdText)).toBe('Social & Communication')
expect(inferIndustry('', '')).toBe('Technology Services')

// Test round generation
const rounds = generateRoundMapping(skills, 'Enterprise')
expect(rounds.length).toBe(4)
expect(rounds[0].whyMatters).toBeDefined()
```

### Integration Testing
```javascript
// Test full flow
const intel = generateCompanyIntel('Amazon', jdText, skills)
expect(intel.companyName).toBe('Amazon')
expect(intel.size).toBe('Enterprise')
expect(intel.roundMapping.length).toBe(4)
expect(intel.isDemo).toBe(true)
```

### UI Testing
- [ ] Company Intel renders without errors
- [ ] All 4 company fields visible
- [ ] Round mapping displays with dots
- [ ] Cards expand on click
- [ ] "Why this round matters" visible when expanded
- [ ] Demo notice appears
- [ ] Responsive on mobile

---

## 🐛 Debugging Tips

### Check Company Detection
```javascript
// In browser console
import { detectCompanySize } from './lib/companyIntel.js'
detectCompanySize('yourcompanyname')  // Returns size
```

### Check Industry Inference
```javascript
import { inferIndustry } from './lib/companyIntel.js'
inferIndustry('companyname', 'job description text')  // Returns industry
```

### Check Stored Data
```javascript
// In browser console
const history = JSON.parse(localStorage.getItem('placement_readiness_history'))
console.log(history[0].companyIntel)  // See what's stored
```

### Check Round Generation
```javascript
import { generateRoundMapping } from './lib/companyIntel.js'
const rounds = generateRoundMapping(skills, 'Enterprise')
console.log(rounds)  // See full round structure
```

---

## 📊 Known Enterprises (Partial List)

### Tech Giants
- amazon, google, microsoft, meta, apple, netflix, tesla

### IT Services
- infosys, tcs, wipro, cognizant, accenture, deloitte

### FinTech
- stripe, square, shopify, twilio

### Enterprise Software
- salesforce, oracle, adobe, cisco

### Finance
- goldman sachs, jpmorgan, morgan stanley, bank of america

---

## ⚙️ Performance Notes

- Company detection: O(n) where n = number of known enterprises (~40)
- Industry inference: O(n*m) where n = industries, m = keywords (minimal)
- Round generation: O(1) - fixed structure per company size
- **Overall:** Very fast, negligible performance impact

---

## 🔐 Data Privacy

- ✅ All processing client-side
- ✅ No external API calls
- ✅ No data sent to servers
- ✅ Stored in localStorage only
- ✅ User can delete anytime

---

## 📝 Code Comments

Key sections have inline documentation:
- `companyIntel.js`: Array definitions, function signatures
- `CompanyIntel.jsx`: Component structure, styling logic
- `RoundMapping.jsx`: Timeline rendering, state management

---

## 🚀 Future Enhancements

Possible improvements:
1. **ML-based company classification** - More accurate size detection
2. **Real-time company data** - Integration with company APIs
3. **User customization** - Users can input actual company info
4. **Analytics** - Track preparation by company type
5. **Feedback loop** - Users confirm accuracy, improve algorithm

---

## ✅ Deployment Checklist

Before deploying:
- [ ] No console errors
- [ ] All routes working
- [ ] Company intel renders
- [ ] Round mapping interactive
- [ ] Data persists on reload
- [ ] Mobile responsive
- [ ] Backward compatibility tested
- [ ] Demo notice visible

---

## 📞 Common Issues

### Company intel not showing
**Solution:** Check if analysis has `companyIntel` field
```javascript
// In Results.jsx, add console.log
console.log('Analysis:', analysis)
// Should have companyIntel property
```

### Rounds not mapping correctly
**Solution:** Verify skills object format
```javascript
// Skills should have structure:
{
  detected: {
    'Core CS': ['DSA', 'Algorithms'],
    'Web': ['React', 'Node.js']
  },
  categories: ['Core CS', 'Web']
}
```

### Storage not persisting
**Solution:** Check localStorage quota
```javascript
// In browser console
localStorage.setItem('test', 'value')  // Should work
alert(localStorage.getItem('placement_readiness_history').length)
```

---

**Happy coding! 🎉**

For detailed implementation notes, see `IMPLEMENTATION_SUMMARY.md`
