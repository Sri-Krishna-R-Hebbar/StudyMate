'use client'

export default function ActivityCalendar() {
  const weeks = 12
  const daysPerWeek = 7
  
  const generateActivity = () => {
    const data = []
    for (let week = 0; week < weeks; week++) {
      for (let day = 0; day < daysPerWeek; day++) {
        data.push({
          level: Math.floor(Math.random() * 5),
        })
      }
    }
    return data
  }

  const activityData = generateActivity()
  const intensityColors = [
    'bg-primary-dark/30',
    'bg-secondary-accent/20',
    'bg-secondary-accent/40',
    'bg-secondary-accent/60',
    'bg-secondary-accent',
  ]

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-12 gap-1.5">
        {activityData.map((day, index) => (
          <div
            key={index}
            className={`aspect-square rounded-sm ${intensityColors[day.level]} hover:ring-2 hover:ring-primary-accent transition-all cursor-pointer`}
            title={`Activity level: ${day.level}`}
          />
        ))}
      </div>
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>Less</span>
        <div className="flex gap-1">
          {intensityColors.map((color, index) => (
            <div key={index} className={`w-3 h-3 rounded-sm ${color}`} />
          ))}
        </div>
        <span>More</span>
      </div>
    </div>
  )
}
