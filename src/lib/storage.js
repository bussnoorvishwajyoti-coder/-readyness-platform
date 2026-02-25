// localStorage utilities for history management
import { 
  normalizeEntry, 
  migrateOldEntry, 
  validateEntry,
  buildAnalysisEntry,
  calculateFinalScore 
} from './dataModel'

const HISTORY_KEY = 'placement_readiness_history'

export function saveAnalysis(analysis, company, role, jdText, companyIntel = null) {
  // Build entry using data model
  const entry = buildAnalysisEntry(analysis, company, role, jdText, companyIntel)
  
  // Normalize to ensure schema compliance
  const normalizedEntry = normalizeEntry(entry)
  
  // Validate
  const validation = validateEntry(normalizedEntry)
  if (!validation.isValid) {
    console.error('Validation errors:', validation.errors)
    return null
  }

  try {
    const history = getHistory()
    history.unshift(normalizedEntry) // Add to beginning (most recent first)
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
    return normalizedEntry
  } catch (error) {
    console.error('Error saving analysis to localStorage:', error)
    return null
  }
}

export function getHistory() {
  try {
    const data = localStorage.getItem(HISTORY_KEY)
    if (!data) return []
    
    const parsed = JSON.parse(data)
    if (!Array.isArray(parsed)) return []
    
    // Migrate and validate each entry
    const migrated = parsed.map(entry => {
      try {
        // Try to migrate old format
        const migrated = migrateOldEntry(entry)
        if (!migrated) return null
        
        // Validate
        const validation = validateEntry(migrated)
        if (!validation.isValid) {
          console.warn('Entry validation errors:', validation.errors)
          return null
        }
        
        return migrated
      } catch (error) {
        console.warn('Failed to migrate entry:', error)
        return null
      }
    }).filter(entry => entry !== null) // Remove failed entries
    
    return migrated
  } catch (error) {
    console.error('Error reading history from localStorage:', error)
    return []
  }
}

export function getAnalysisById(id) {
  try {
    const history = getHistory()
    const entry = history.find(entry => entry.id === id)
    
    if (!entry) return null
    
    // Ensure it's normalized
    return normalizeEntry(entry)
  } catch (error) {
    console.error('Error fetching analysis by ID:', error)
    return null
  }
}

export function deleteAnalysisById(id) {
  try {
    let history = getHistory()
    history = history.filter(entry => entry.id !== id)
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
    return true
  } catch (error) {
    console.error('Error deleting analysis:', error)
    return false
  }
}

export function updateAnalysis(id, updates) {
  try {
    let history = getHistory()
    const entryIndex = history.findIndex(entry => entry.id === id)
    
    if (entryIndex === -1) return null
    
    const entry = history[entryIndex]
    
    // Merge updates
    const updatedEntry = {
      ...entry,
      ...updates,
      updatedAt: new Date().toISOString()
    }
    
    // If skillConfidenceMap was updated, recalculate finalScore
    if (updates.skillConfidenceMap !== undefined) {
      updatedEntry.finalScore = calculateFinalScore(
        updatedEntry.baseScore,
        updates.skillConfidenceMap
      )
    }
    
    // Normalize and validate
    const normalizedEntry = normalizeEntry(updatedEntry)
    const validation = validateEntry(normalizedEntry)
    
    if (!validation.isValid) {
      console.error('Update validation errors:', validation.errors)
      return null
    }
    
    history[entryIndex] = normalizedEntry
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
    return normalizedEntry
  } catch (error) {
    console.error('Error updating analysis:', error)
    return null
  }
}

export function clearAllHistory() {
  try {
    localStorage.removeItem(HISTORY_KEY)
    return true
  } catch (error) {
    console.error('Error clearing history:', error)
    return false
  }
}
