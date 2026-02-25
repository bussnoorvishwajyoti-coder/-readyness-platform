import { Building2, Briefcase, Users } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from './Card'

export default function CompanyIntel({ intel }) {
  if (!intel) return null

  const sizeColors = {
    Startup: 'bg-blue-50 border-blue-200',
    'Mid-size': 'bg-purple-50 border-purple-200',
    Enterprise: 'bg-slate-50 border-slate-200'
  }

  const sizeTextColors = {
    Startup: 'text-blue-700 bg-blue-100',
    'Mid-size': 'text-purple-700 bg-purple-100',
    Enterprise: 'text-slate-700 bg-slate-100'
  }

  const sizeIcons = {
    Startup: '🚀',
    'Mid-size': '📊',
    Enterprise: '🏢'
  }

  return (
    <div className="space-y-4">
      {/* Demo Mode Notice */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
        <p className="text-xs text-amber-900 flex items-center gap-2">
          <span>ℹ️</span>
          <span><strong>Demo Mode:</strong> Company intel generated heuristically for reference.</span>
        </p>
      </div>

      {/* Company Intel Card */}
      <Card className={`border-2 ${sizeColors[intel.size]}`}>
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <Building2 className="w-6 h-6" />
            Company Intel
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Company Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Company Name */}
            <div className="bg-white p-4 rounded-lg border border-slate-200">
              <p className="text-xs font-semibold text-slate-600 uppercase mb-1">Company</p>
              <p className="text-lg font-bold text-slate-900">{intel.companyName}</p>
            </div>

            {/* Industry */}
            <div className="bg-white p-4 rounded-lg border border-slate-200">
              <p className="text-xs font-semibold text-slate-600 uppercase mb-1">Industry</p>
              <p className="text-lg font-bold text-slate-900">{intel.industry}</p>
            </div>

            {/* Size Category */}
            <div className="bg-white p-4 rounded-lg border border-slate-200">
              <p className="text-xs font-semibold text-slate-600 uppercase mb-1">Est. Size</p>
              <div className="flex items-center gap-2">
                <span className="text-2xl">{sizeIcons[intel.size]}</span>
                <div>
                  <p className="text-lg font-bold text-slate-900">{intel.size}</p>
                  <p className="text-xs text-slate-600">
                    {intel.size === 'Startup' && '< 200'}
                    {intel.size === 'Mid-size' && '200–2000'}
                    {intel.size === 'Enterprise' && '2000+'}
                    {' employees'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Typical Hiring Focus */}
          <div className="bg-white p-4 rounded-lg border border-slate-200">
            <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" />
              Typical Hiring Focus
            </h4>
            <p className="text-sm font-medium text-primary mb-3">{intel.hiringFocus}</p>
            <div className="space-y-2">
              {intel.hiringFocusAreas.map((area, idx) => (
                <div key={idx} className="flex gap-3 text-sm text-slate-700">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                    {idx + 1}
                  </span>
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Size Category Explanation */}
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
            <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
              <Users className="w-5 h-5 text-slate-600" />
              About {intel.size}s
            </h4>
            <p className="text-sm text-slate-700">
              {intel.size === 'Enterprise' &&
                'Large established organizations with mature hiring processes. Expect structured rounds, heavy focus on DSA and core fundamentals, defined interview pipeline.'}
              {intel.size === 'Mid-size' &&
                'Growing companies with balanced technical requirements. Mix of DSA and practical skills. Process is more flexible than enterprises but more structured than startups.'}
              {intel.size === 'Startup' &&
                'Early-stage or small companies prioritizing practical skills and rapid execution. Interviews are often less formal, focus on ability to ship and learn quickly.'}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
