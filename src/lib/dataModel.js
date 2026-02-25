// Strict Data Model & Validation Layer
// Ensures all analysis entries conform to standardized schema

export const ANALYSIS_SCHEMA = {
  // Core identifiers
  id: { type: 'string', required: true },
  createdAt: { type: 'string', required: true }, // ISO datetime
  updatedAt: { type: 'string', required: true }, // ISO datetime
  
  // User inputs
  company: { type: 'string', required: false, default: '' },
  role: { type: 'string', required: false, default: '' },
  jdText: { type: 'string', required: true, minLength: 50 },
  
  // Extracted data
  extractedSkills: {
    type: 'object',
    required: true,
    structure: {
      'Core CS': { type: 'array<string>', default: [] },
      'Languages': { type: 'array<string>', default: [] },
      'Web': { type: 'array<string>', default: [] },
      'Data': { type: 'array<string>', default: [] },
      'Cloud/DevOps': { type: 'array<string>', default: [] },
      'Testing': { type: 'array<string>', default: [] },
      'other': { type: 'array<string>', default: [] }
    }
  },
  
  // Scores
  baseScore: { type: 'number', required: true, min: 0, max: 100 },
  finalScore: { type: 'number', required: true, min: 0, max: 100 },
  
  // User interactions
  skillConfidenceMap: { 
    type: 'object', 
    required: false,
    default: {},
    structure: 'Record<string, "know" | "practice">'
  },
  
  // Generated content
  roundMapping: {
    type: 'array',
    required: true,
    itemStructure: {
      round: 'string',
      type: 'string (coding|technical|hr)',
      duration: 'string',
      description: 'string',
      whyMatters: 'string',
      focusAreas: 'array<string>',
      preparationTips: 'array<string>'
    }
  },
  
  checklist: {
    type: 'array',
    required: true,
    itemStructure: {
      round: 'string',
      items: 'array<string>'
    }
  },
  
  plan7Days: {
    type: 'array',
    required: true,
    itemStructure: {
      day: 'string',
      topics: 'array<string>'
    }
  },
  
  questions: {
    type: 'array<string>',
    required: true,
    minLength: 10
  },
  
  companyIntel: {
    type: 'object',
    required: false,
    structure: {
      companyName: 'string',
      industry: 'string',
      size: 'string (Enterprise|Mid-size|Startup)',
      hiringFocus: 'string',
      hiringFocusAreas: 'array<string>',
      roundMapping: 'array<object>',
      isDemo: 'boolean'
    }
  }
}

// Validation functions
export function validateEntry(entry) {
  const errors = []
  
  // Check required fields
  if (!entry.id) errors.push('Missing id')
  if (!entry.createdAt) errors.push('Missing createdAt')
  if (!entry.updatedAt) errors.push('Missing updatedAt')
  if (!entry.jdText || entry.jdText.trim().length < 50) {
    errors.push('JD text must be at least 50 characters')
  }
  if (typeof entry.baseScore !== 'number' || entry.baseScore < 0 || entry.baseScore > 100) {
    errors.push('baseScore must be number 0-100')
  }
  if (typeof entry.finalScore !== 'number' || entry.finalScore < 0 || entry.finalScore > 100) {
    errors.push('finalScore must be number 0-100')
  }
  
  // Check extractedSkills structure
  if (!entry.extractedSkills || typeof entry.extractedSkills !== 'object') {
    errors.push('extractedSkills must be object')
  } else {
    const validCategories = ['Core CS', 'Languages', 'Web', 'Data', 'Cloud/DevOps', 'Testing', 'other']
    for (const category of validCategories) {
      if (!entry.extractedSkills[category] || !Array.isArray(entry.extractedSkills[category])) {
        errors.push(`extractedSkills.${category} must be array`)
      }
    }
  }
  
  // Check arrays
  if (!Array.isArray(entry.roundMapping)) errors.push('roundMapping must be array')
  if (!Array.isArray(entry.checklist)) errors.push('checklist must be array')
  if (!Array.isArray(entry.plan7Days)) errors.push('plan7Days must be array')
  if (!Array.isArray(entry.questions) || entry.questions.length < 10) {
    errors.push('questions must be array with at least 10 items')
  }
  
  // Check skillConfidenceMap
  if (entry.skillConfidenceMap && typeof entry.skillConfidenceMap !== 'object') {
    errors.push('skillConfidenceMap must be object')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

// Normalize entry to schema compliance
export function normalizeEntry(entry) {
  if (!entry) return null
  
  return {
    id: entry.id || Date.now().toString(),
    createdAt: entry.createdAt || new Date().toISOString(),
    updatedAt: entry.updatedAt || new Date().toISOString(),
    company: String(entry.company || '').trim(),
    role: String(entry.role || '').trim(),
    jdText: String(entry.jdText || '').trim(),
    
    // Ensure extractedSkills structure
    extractedSkills: {
      'Core CS': Array.isArray(entry.extractedSkills?.['Core CS']) ? entry.extractedSkills['Core CS'] : [],
      'Languages': Array.isArray(entry.extractedSkills?.['Languages']) ? entry.extractedSkills['Languages'] : [],
      'Web': Array.isArray(entry.extractedSkills?.['Web']) ? entry.extractedSkills['Web'] : [],
      'Data': Array.isArray(entry.extractedSkills?.['Data']) ? entry.extractedSkills['Data'] : [],
      'Cloud/DevOps': Array.isArray(entry.extractedSkills?.['Cloud/DevOps']) ? entry.extractedSkills['Cloud/DevOps'] : [],
      'Testing': Array.isArray(entry.extractedSkills?.['Testing']) ? entry.extractedSkills['Testing'] : [],
      'other': Array.isArray(entry.extractedSkills?.['other']) ? entry.extractedSkills['other'] : []
    },
    
    baseScore: typeof entry.baseScore === 'number' ? Math.max(0, Math.min(100, entry.baseScore)) : 0,
    finalScore: typeof entry.finalScore === 'number' ? Math.max(0, Math.min(100, entry.finalScore)) : 0,
    
    skillConfidenceMap: entry.skillConfidenceMap && typeof entry.skillConfidenceMap === 'object' 
      ? entry.skillConfidenceMap 
      : {},
    
    roundMapping: Array.isArray(entry.roundMapping) ? entry.roundMapping : [],
    checklist: Array.isArray(entry.checklist) ? entry.checklist : [],
    plan7Days: Array.isArray(entry.plan7Days) ? entry.plan7Days : [],
    questions: Array.isArray(entry.questions) ? entry.questions : [],
    
    companyIntel: entry.companyIntel && typeof entry.companyIntel === 'object' ? entry.companyIntel : null
  }
}

// Build entry from analysis and components
export function buildAnalysisEntry(
  analysis,
  company,
  role,
  jdText,
  companyIntel = null,
  existingId = null
) {
  const now = new Date().toISOString()
  
  return {
    id: existingId || Date.now().toString(),
    createdAt: existingId ? undefined : now, // Don't override on update
    updatedAt: now,
    company: String(company || '').trim(),
    role: String(role || '').trim(),
    jdText: String(jdText || '').trim(),
    
    extractedSkills: analysis.extractedSkills || {
      'Core CS': [],
      'Languages': [],
      'Web': [],
      'Data': [],
      'Cloud/DevOps': [],
      'Testing': [],
      'other': []
    },
    
    baseScore: analysis.readinessScore || 0,
    finalScore: analysis.readinessScore || 0, // Start same as base, changes with confidence marks
    
    skillConfidenceMap: analysis.skillConfidenceMap || {},
    
    roundMapping: companyIntel?.roundMapping || analysis.roundMapping || [],
    checklist: analysis.checklist || [],
    plan7Days: analysis.plan || [],
    questions: analysis.questions || [],
    
    companyIntel: companyIntel || null
  }
}

// Ensure old entries are migrated to new schema
export function migrateOldEntry(entry) {
  if (!entry) return null
  
  // Already migrated
  if (entry.baseScore !== undefined && entry.plan7Days !== undefined) {
    return normalizeEntry(entry)
  }
  
  // Migrate from old format
  const migrated = {
    id: entry.id,
    createdAt: entry.createdAt,
    updatedAt: entry.updatedAt || entry.createdAt,
    company: entry.company || '',
    role: entry.role || '',
    jdText: entry.jdText || '',
    
    extractedSkills: entry.extractedSkills || {
      'Core CS': [],
      'Languages': [],
      'Web': [],
      'Data': [],
      'Cloud/DevOps': [],
      'Testing': [],
      'other': []
    },
    
    baseScore: entry.readinessScore || 0,
    finalScore: entry.readinessScore || 0,
    
    skillConfidenceMap: entry.skillConfidenceMap || {},
    
    roundMapping: entry.roundMapping || [],
    checklist: entry.checklist || [],
    plan7Days: entry.plan || [], // Old format uses "plan"
    questions: entry.questions || [],
    
    companyIntel: entry.companyIntel || null
  }
  
  return normalizeEntry(migrated)
}

// Calculate final score based on confidence marks
export function calculateFinalScore(baseScore, skillConfidenceMap = {}) {
  if (!skillConfidenceMap || Object.keys(skillConfidenceMap).length === 0) {
    return baseScore
  }
  
  let adjustedScore = baseScore
  
  for (const [skill, confidence] of Object.entries(skillConfidenceMap)) {
    if (confidence === 'know') {
      adjustedScore += 2
    } else if (confidence === 'practice') {
      adjustedScore -= 2
    }
  }
  
  // Ensure score stays in bounds
  return Math.max(0, Math.min(100, adjustedScore))
}

// Get default fallback content
export function getDefaultFallbackContent() {
  return {
    extractedSkills: {
      'Core CS': [],
      'Languages': [],
      'Web': [],
      'Data': [],
      'Cloud/DevOps': [],
      'Testing': [],
      'other': ['Communication', 'Problem solving', 'Basic coding', 'Projects']
    },
    
    roundMapping: [
      {
        round: 'Round 1: Technical Screening',
        type: 'technical',
        duration: '60 mins',
        description: 'Initial technical interview to assess fundamental skills.',
        whyMatters: 'First technical gate to evaluate baseline capabilities.',
        focusAreas: ['Communication', 'Problem solving', 'Basic coding'],
        preparationTips: [
          'Review basic coding fundamentals',
          'Practice explaining your approach clearly',
          'Prepare examples of your projects'
        ]
      },
      {
        round: 'Round 2: Technical Deep Dive',
        type: 'technical',
        duration: '60 mins',
        description: 'Deeper technical discussion on your strengths and projects.',
        whyMatters: 'Evaluates depth and ability to dive into complex problems.',
        focusAreas: ['Problem solving', 'Project experience', 'Technical decisions'],
        preparationTips: [
          'Know your projects inside-out',
          'Be ready to explain technical decisions',
          'Discuss trade-offs you made'
        ]
      },
      {
        round: 'Round 3: HR & Culture Fit',
        type: 'hr',
        duration: '45 mins',
        description: 'Discussion about background, goals, and team fit.',
        whyMatters: 'Ensures alignment with company culture and team dynamics.',
        focusAreas: ['Communication', 'Teamwork', 'Growth mindset'],
        preparationTips: [
          'Prepare your background story',
          'Have questions for the interviewer',
          'Show genuine interest in the role'
        ]
      }
    ],
    
    checklist: [
      {
        round: 'Round 1: Technical Screening',
        items: [
          '✓ Review fundamental coding concepts',
          '✓ Practice explaining code clearly',
          '✓ Prepare 2-3 project examples'
        ]
      },
      {
        round: 'Round 2: Technical Deep Dive',
        items: [
          '✓ Deep dive into your best project',
          '✓ Prepare technical trade-off discussions',
          '✓ Review problem-solving approach'
        ]
      },
      {
        round: 'Round 3: HR & Culture Fit',
        items: [
          '✓ Prepare your introduction',
          '✓ Have thoughtful questions ready',
          '✓ Research the company'
        ]
      }
    ],
    
    plan7Days: [
      {
        day: 'Day 1-2: Foundations',
        topics: [
          'Communication skills review',
          'Problem-solving fundamentals',
          'Coding basics',
          'Project review preparation'
        ]
      },
      {
        day: 'Day 3-4: Technical Deep Dive',
        topics: [
          'Project deep-dive preparation',
          'Technical decision review',
          'Edge case discussion',
          'Code quality review'
        ]
      },
      {
        day: 'Day 5-6: Interview Practice',
        topics: [
          'Mock interview practice',
          'Behavioral questions',
          'Technical discussion practice',
          'Q&A preparation'
        ]
      },
      {
        day: 'Day 7: Final Review',
        topics: [
          'Final project review',
          'Key talking points',
          'Practice confidence building',
          'Relaxation and preparation'
        ]
      }
    ],
    
    questions: [
      'Tell me about your background and why you\'re interested in this role.',
      'Describe a challenging project you\'ve worked on and how you overcame obstacles.',
      'How do you approach solving a problem you\'ve never seen before?',
      'Tell me about a time you had to collaborate with others. How did it go?',
      'What are your strengths, and how do they apply to this role?',
      'Describe a time you made a mistake. How did you handle it?',
      'Where do you see yourself in 5 years?',
      'Why do you want to work for this company?',
      'What questions do you have for us?',
      'How do you stay updated with new technologies and industry trends?'
    ]
  }
}

// Get default entry structure
export function getDefaultEntry(company = '', role = '', jdText = '', companyIntel = null) {
  const now = new Date().toISOString()
  const defaults = getDefaultFallbackContent()
  
  return {
    id: Date.now().toString(),
    createdAt: now,
    updatedAt: now,
    company: String(company || '').trim(),
    role: String(role || '').trim(),
    jdText: String(jdText || '').trim(),
    
    extractedSkills: defaults.extractedSkills,
    baseScore: 50,
    finalScore: 50,
    skillConfidenceMap: {},
    
    roundMapping: defaults.roundMapping,
    checklist: defaults.checklist,
    plan7Days: defaults.plan7Days,
    questions: defaults.questions,
    
    companyIntel: companyIntel || null
  }
}
