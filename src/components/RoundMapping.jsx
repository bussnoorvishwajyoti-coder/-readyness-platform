import { useState } from 'react'
import { ChevronDown, ChevronUp, Zap, BookOpen, Users, Briefcase, Lightbulb } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from './Card'

const roundTypeIcons = {
  coding: <Zap className="w-5 h-5" />,
  technical: <BookOpen className="w-5 h-5" />,
  hr: <Users className="w-5 h-5" />
}

const roundTypeColors = {
  coding: 'bg-blue-100 text-blue-700 border-blue-300',
  technical: 'bg-purple-100 text-purple-700 border-purple-300',
  hr: 'bg-green-100 text-green-700 border-green-300'
}

export default function RoundMapping({ roundMapping = [] }) {
  const [expandedRound, setExpandedRound] = useState(0)

  if (!roundMapping || roundMapping.length === 0) {
    return null
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 mb-4">
        <Briefcase className="w-6 h-6 text-primary" />
        <h3 className="text-2xl font-bold text-slate-900">Dynamic Round Mapping</h3>
      </div>

      <p className="text-slate-600 text-sm mb-4">
        Interview flow tailored to company size and detected skills.
      </p>

      {/* Vertical Timeline */}
      <div className="relative space-y-3">
        {roundMapping.map((round, idx) => {
          const isExpanded = expandedRound === idx
          const isLast = idx === roundMapping.length - 1

          return (
            <div key={idx} className="relative">
              {/* Timeline Line */}
              {!isLast && (
                <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-gradient-to-b from-primary to-primary/30" />
              )}

              {/* Timeline Dot */}
              <div className="absolute left-2 top-3 w-8 h-8 bg-white border-2 border-primary rounded-full flex items-center justify-center text-sm font-bold text-primary">
                {idx + 1}
              </div>

              {/* Round Card */}
              <Card
                className={`ml-16 cursor-pointer transition-all ${
                  isExpanded ? 'ring-2 ring-primary shadow-md' : 'hover:shadow-sm'
                }`}
                onClick={() => setExpandedRound(isExpanded ? -1 : idx)}
              >
                <CardHeader className="pb-3 cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`p-1.5 rounded border ${roundTypeColors[round.type]}`}>
                          {roundTypeIcons[round.type]}
                        </div>
                        <CardTitle className="text-lg">{round.round}</CardTitle>
                      </div>
                      <p className="text-xs text-slate-600 font-medium">
                        {round.duration}
                      </p>
                    </div>
                    <button
                      className="text-slate-600 hover:text-slate-900 p-1"
                      onClick={(e) => {
                        e.stopPropagation()
                        setExpandedRound(isExpanded ? -1 : idx)
                      }}
                    >
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </CardHeader>

                {isExpanded && (
                  <CardContent className="space-y-4 border-t pt-4">
                    {/* Description */}
                    <div>
                      <p className="text-sm text-slate-700 italic">{round.description}</p>
                    </div>

                    {/* Why This Round Matters */}
                    <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
                      <div className="flex gap-2 items-start">
                        <Lightbulb className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-primary uppercase mb-1">
                            Why This Round Matters
                          </p>
                          <p className="text-sm text-slate-700">{round.whyMatters}</p>
                        </div>
                      </div>
                    </div>

                    {/* Focus Areas */}
                    <div>
                      <h5 className="text-sm font-semibold text-slate-900 mb-2">Focus Areas:</h5>
                      <div className="flex flex-wrap gap-2">
                        {round.focusAreas.map((area, aIdx) => (
                          <span
                            key={aIdx}
                            className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Preparation Tips */}
                    <div>
                      <h5 className="text-sm font-semibold text-slate-900 mb-2">Preparation Tips:</h5>
                      <ul className="space-y-2">
                        {round.preparationTips.map((tip, tIdx) => (
                          <li key={tIdx} className="flex gap-2 text-sm text-slate-700">
                            <span className="flex-shrink-0 text-primary font-bold">•</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                )}
              </Card>
            </div>
          )
        })}
      </div>

      {/* Success Note */}
      <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
        <p className="text-sm text-green-900 flex items-center gap-2">
          <span>🎯</span>
          <span>
            <strong>Pro Tip:</strong> Each round builds on previous performance. Focus on clear communication
            and showing your problem-solving approach.
          </span>
        </p>
      </div>
    </div>
  )
}
