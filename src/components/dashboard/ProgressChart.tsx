'use client'

export default function ProgressChart() {
  const weekData = [
    { day: 'Mon', hours: 2.5 },
    { day: 'Tue', hours: 3.2 },
    { day: 'Wed', hours: 1.8 },
    { day: 'Thu', hours: 4.1 },
    { day: 'Fri', hours: 2.9 },
    { day: 'Sat', hours: 3.5 },
    { day: 'Sun', hours: 2.2 },
  ]

  const maxHours = Math.max(...weekData.map(d => d.hours))

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between gap-3 h-44">
        {weekData.map((data, index) => (
          <div key={index} className="flex-1 flex flex-col items-center gap-2">
            <div className="w-full bg-primary-dark/30 rounded-t-lg relative overflow-hidden" style={{ height: '100%' }}>
              <div
                className="absolute bottom-0 w-full bg-gradient-to-t from-primary-accent to-secondary-accent rounded-t-lg transition-all duration-500"
                style={{ height: `${(data.hours / maxHours) * 100}%` }}
              >
                <div className="absolute top-0 left-0 right-0 h-full bg-white/10 animate-shimmer"></div>
              </div>
            </div>
            <span className="text-xs font-medium text-gray-400">{data.day}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-400">This Week</span>
        <span className="font-semibold text-primary-accent">
          {weekData.reduce((sum, d) => sum + d.hours, 0).toFixed(1)}h total
        </span>
      </div>
    </div>
  )
}
