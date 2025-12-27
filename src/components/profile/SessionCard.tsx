import { Clock, Calendar, CheckCircle, XCircle } from 'lucide-react'

interface SessionCardProps {
  session: {
    id: number
    title: string
    date: string
    duration: string
    topics: string[]
    verified: boolean
  }
}

export default function SessionCard({ session }: SessionCardProps) {
  return (
    <div className="border border-primary-dark/50 rounded-xl p-4 hover:border-primary-accent hover:shadow-sm hover:shadow-primary-accent/10 transition-all bg-background-card">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-200 mb-1 text-sm">{session.title}</h3>
          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400">
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span className="text-xs">
                {new Date(session.date).toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric',
                  year: 'numeric'
                })}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span className="text-xs">{session.duration}</span>
            </div>
          </div>
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
          session.verified 
            ? 'bg-secondary-accent/20 text-secondary-accent' 
            : 'bg-primary-dark/50 text-gray-500'
        }`}>
          {session.verified ? (
            <>
              <CheckCircle className="w-3 h-3" />
              Verified
            </>
          ) : (
            <>
              <XCircle className="w-3 h-3" />
              Not Verified
            </>
          )}
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {session.topics.map((topic, index) => (
          <span
            key={index}
            className="px-2 py-1 bg-primary-accent/20 text-primary-accent text-xs font-medium rounded-full"
          >
            {topic}
          </span>
        ))}
      </div>
    </div>
  )
}
