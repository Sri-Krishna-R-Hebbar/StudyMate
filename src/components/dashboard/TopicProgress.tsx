interface TopicProgressProps {
  topic: string
  progress: number
  color: string
}

export default function TopicProgress({ topic, progress, color }: TopicProgressProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-300">{topic}</span>
        <span className="text-sm font-semibold text-gray-400">{progress}%</span>
      </div>
      <div className="w-full h-2 bg-primary-dark/30 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${progress}%`,
            backgroundColor: color,
          }}
        />
      </div>
    </div>
  )
}
