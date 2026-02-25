// Company Intel & Round Mapping Engine

// Known enterprise companies list
const KNOWN_ENTERPRISES = [
  'amazon', 'google', 'microsoft', 'meta', 'facebook', 'apple', 'netflix', 'tesla',
  'ibm', 'oracle', 'salesforce', 'adobe', 'cisco', 'intel', 'qualcomm',
  'infosys', 'tcs', 'wipro', 'cognizant', 'accenture', 'deloitte', 'pwc',
  'goldman sachs', 'jpmorgan', 'morgan stanley', 'bank of america', 'citigroup',
  'uber', 'airbnb', 'lyft', 'stripe', 'dropbox', 'slack', 'pinterest',
  'linkedin', 'twitter', 'snapchat', 'discord', 'notion', 'asana',
  'vmware', 'square', 'shopify', 'twilio', 'datadog', 'atlassian'
]

// Industry inference mapping
const INDUSTRY_KEYWORDS = {
  'Finance & Banking': ['bank', 'financial', 'trading', 'investment', 'payment', 'fintech', 'hedge', 'venture', 'crypto', 'blockchain'],
  'E-commerce': ['ecommerce', 'retail', 'marketplace', 'shopping', 'store', 'catalog'],
  'Social & Communication': ['social', 'messaging', 'chat', 'communication', 'community', 'network'],
  'Cloud & Infrastructure': ['cloud', 'infrastructure', 'devops', 'saas', 'paas', 'iaas'],
  'Healthcare & Biotech': ['health', 'medical', 'pharma', 'biotech', 'clinic', 'hospital', 'therapeutic'],
  'EdTech': ['education', 'learning', 'course', 'university', 'school', 'edtech'],
  'Gaming & Entertainment': ['game', 'gaming', 'entertainment', 'streaming', 'media', 'video'],
  'Automotive': ['auto', 'automotive', 'vehicle', 'mobility', 'car'],
  'Data & Analytics': ['analytics', 'data', 'ai', 'machine learning', 'ml', 'bigdata'],
  'Technology Services': ['tech', 'software', 'it services', 'consulting', 'development']
}

export function inferIndustry(companyName, jdText = '') {
  if (!companyName && !jdText) return 'Technology Services'

  const searchText = (companyName + ' ' + jdText).toLowerCase()

  for (const [industry, keywords] of Object.entries(INDUSTRY_KEYWORDS)) {
    for (const keyword of keywords) {
      if (searchText.includes(keyword)) {
        return industry
      }
    }
  }

  return 'Technology Services'
}

export function detectCompanySize(companyName) {
  if (!companyName) return 'Startup'

  const nameLower = companyName.toLowerCase().trim()

  // Check if it's a known enterprise
  for (const enterprise of KNOWN_ENTERPRISES) {
    if (nameLower.includes(enterprise)) {
      return 'Enterprise'
    }
  }

  // Heuristic: if company name is very short and simple, likely startup
  // Otherwise, default to Startup for unknowns (as per requirements)
  return 'Startup'
}

export function getHiringFocus(companySize) {
  const focus = {
    Enterprise: {
      description: 'Structured DSA + Core Fundamentals',
      areas: [
        'Strong foundation in Data Structures & Algorithms',
        'Core Computer Science concepts (OS, Networks, DBMS)',
        'Problem-solving with optimization focus',
        'System Design fundamentals'
      ]
    },
    'Mid-size': {
      description: 'Balanced Technical + Practical Skills',
      areas: [
        'Core DSA with real-world application focus',
        'Framework and tool proficiency',
        'Problem-solving approach',
        'Project experience and contributions'
      ]
    },
    Startup: {
      description: 'Practical Problem Solving + Stack Depth',
      areas: [
        'Deep expertise in specific tech stack',
        'Practical implementation skills',
        'Quick learning and adaptability',
        'Full-stack thinking and ownership'
      ]
    }
  }

  return focus[companySize] || focus.Startup
}

export function generateRoundMapping(skills, companySize, companyName = '') {
  const hasCorecs = checkCategory(skills, 'Core CS')
  const hasDSA = checkSkill(skills, 'dsa') || checkSkill(skills, 'algorithms')
  const hasWeb = checkCategory(skills, 'Web')
  const hasReact = checkSkill(skills, 'react')
  const hasNode = checkSkill(skills, 'node.js') || checkSkill(skills, 'nodejs')
  const hasData = checkCategory(skills, 'Data')
  const hasCloud = checkCategory(skills, 'Cloud/DevOps')

  if (companySize === 'Enterprise') {
    return generateEnterpriseRounds(hasCorecs, hasDSA, hasWeb)
  } else if (companySize === 'Mid-size') {
    return generateMidsizeRounds(hasCorecs, hasWeb, hasNode)
  } else {
    // Startup
    return generateStartupRounds(hasReact, hasNode, hasWeb)
  }
}

function checkCategory(skills, category) {
  return skills.detected && skills.detected[category] && skills.detected[category].length > 0
}

function checkSkill(skills, skillKeyword) {
  if (!skills.detected) return false
  const searchTerm = skillKeyword.toLowerCase()

  for (const skillList of Object.values(skills.detected)) {
    if (skillList.some(s => s.toLowerCase().includes(searchTerm))) {
      return true
    }
  }
  return false
}

function generateEnterpriseRounds(hasCorecs, hasDSA, hasWeb) {
  return [
    {
      round: 'Round 1: Online Assessment',
      type: 'coding',
      duration: '90 mins',
      description: 'Online coding test — DSA problems + logical reasoning',
      whyMatters: 'Filters candidates on problem-solving speed and accuracy. Focus on medium-level DSA problems.',
      focusAreas: ['Data Structures', 'Algorithms', 'Complexity Analysis'],
      preparationTips: [
        'Practice 20-30 DSA problems from LeetCode/InterviewBit',
        'Solve for both correctness and efficiency',
        'Practice time management — aim for 2-3 problems in timeline'
      ]
    },
    {
      round: 'Round 2: Technical Round 1 (DSA Focus)',
      type: 'technical',
      duration: '60 mins',
      description: 'Live coding interview with problem discussion',
      whyMatters: 'Deep dive into algorithmic thinking. Shows your approach to novel problems and communication skills.',
      focusAreas: ['Medium-Hard DSA', 'Approach explanation', 'Trade-offs'],
      preparationTips: [
        'Walk through your solution step-by-step',
        'Explain your approach before coding',
        'Discuss time & space trade-offs',
        'Test your code with edge cases'
      ]
    },
    {
      round: 'Round 3: Technical Round 2 (Core CS + Projects)',
      type: 'technical',
      duration: '60 mins',
      description: 'System design / Core CS concepts / or project deep-dive',
      whyMatters: 'Evaluates depth of CS concepts and your ability to apply them. Shows maturity in problem space.',
      focusAreas: hasCorecs ? ['System Design', 'DBMS', 'OS', 'Networking'] : ['Project Architecture', 'Problem-solving'],
      preparationTips: [
        'Study basics of system design',
        'Review projects you\'ve built',
        'Know your trade-off decisions',
        'be ready to explain why you chose certain technologies'
      ]
    },
    {
      round: 'Round 4: HR / Culture Fit',
      type: 'hr',
      duration: '30-45 mins',
      description: 'HR discussion on background, goals, and cultural fit',
      whyMatters: 'Ensures alignment with company culture and team. Last filter for fit.',
      focusAreas: ['Communication', 'Cultural alignment', 'Growth mindset'],
      preparationTips: [
        'Prepare your 2-3 minute introduction',
        'Have questions about the company and role',
        'Show genuine interest in growth'
      ]
    }
  ]
}

function generateMidsizeRounds(hasCorecs, hasWeb, hasNode) {
  return [
    {
      round: 'Round 1: Technical Screening',
      type: 'technical',
      duration: '45-60 mins',
      description: 'Live coding + technical discussion',
      whyMatters: 'First technical gate. Shows coding ability and technical clarity.',
      focusAreas: ['DSA fundamentals', 'Code quality', 'Communication'],
      preparationTips: [
        'Practice 10-15 medium DSA problems',
        'Write clean, readable code',
        'Explain your approach clearly'
      ]
    },
    {
      round: 'Round 2: Technical Deep-Dive',
      type: 'technical',
      duration: '60 mins',
      description: 'Stack-specific round — focus on your tech specialization',
      whyMatters: 'Evaluates practical expertise in the tech stack they use. Shows real-world readiness.',
      focusAreas: hasNode ? ['Node.js', 'Express', 'Async patterns'] : hasWeb ? ['React/Frontend', 'State management'] : ['Backend fundamentals'],
      preparationTips: [
        'Know your tech stack deeply',
        'Discuss recent projects using these tools',
        'Be ready for design decisions'
      ]
    },
    {
      round: 'Round 3: Manager + Fit Discussion',
      type: 'hr',
      duration: '45 mins',
      description: 'Discussion with engineering manager and team fit',
      whyMatters: 'Manager assesses collaboration potential and learning attitude. Culture fit check.',
      focusAreas: ['Team collaboration', 'Learning mindset', 'Problem-solving'],
      preparationTips: [
        'Prepare specific examples of collaboration',
        'Show curiosity and eagerness to learn',
        'Ask thoughtful questions about the role'
      ]
    }
  ]
}

function generateStartupRounds(hasReact, hasNode, hasWeb) {
  return [
    {
      round: 'Round 1: Practical Coding Challenge',
      type: 'coding',
      duration: '90 mins',
      description: 'Build a small feature or solve practical problem using their stack',
      whyMatters: 'Startups value shipping speed. Shows you can actually build and solve real problems.',
      focusAreas: ['Practical implementation', 'Code quality', 'Speed of execution'],
      preparationTips: [
        'Practice building small projects end-to-end',
        'Know your stack deeply (React/Node if applicable)',
        'Focus on working solution over perfect code',
        'Think about edge cases'
      ]
    },
    {
      round: 'Round 2: System Design & Architecture',
      type: 'technical',
      duration: '60 mins',
      description: 'Discuss how you\'d design a system or scale a feature',
      whyMatters: 'Startups need people who think about architecture. Shows you can own features end-to-end.',
      focusAreas: ['Scalability thinking', 'Tech choices', 'Trade-offs'],
      preparationTips: [
        'Study system design concepts',
        'Think about databases, caching, APIs',
        'Be comfortable discussing alternatives',
        'Own your decisions'
      ]
    },
    {
      round: 'Round 3: Team & Culture Fit',
      type: 'hr',
      duration: '45 mins',
      description: 'Casual discussion with team members about working style and culture mesh',
      whyMatters: 'Startups need collaborative, self-driven people. This tests if you fit the vibe and work style.',
      focusAreas: ['Ownership mentality', 'Collaboration', 'Adaptability'],
      preparationTips: [
        'Show enthusiasm for the problem they\'re solving',
        'Discuss your learning agility',
        'Demonstrate ability to work in ambiguity',
        'Show genuine interest in their product'
      ]
    }
  ]
}

export function generateCompanyIntel(companyName, jdText, skills) {
  const size = detectCompanySize(companyName)
  const industry = inferIndustry(companyName, jdText)
  const hiringFocus = getHiringFocus(size)
  const roundMapping = generateRoundMapping(skills, size, companyName)

  return {
    companyName: companyName || 'Unknown Company',
    industry,
    size,
    hiringFocus: hiringFocus.description,
    hiringFocusAreas: hiringFocus.areas,
    roundMapping,
    isDemo: true
  }
}
