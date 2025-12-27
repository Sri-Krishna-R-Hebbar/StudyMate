'use client'

interface LoadingScreenProps {
  progress: number
  text: string
}

export default function LoadingScreen({ progress, text }: LoadingScreenProps) {
  return (
    <div className="h-full flex items-center justify-center bg-gradient-to-br from-background-dark to-primary-dark">
      <div className="text-center">
        {/* Circular Progress */}
        <div className="relative w-36 h-36 mx-auto mb-6">
          {/* Background Circle */}
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="72"
              cy="72"
              r="64"
              stroke="#1A1734"
              strokeWidth="10"
              fill="none"
            />
            {/* Progress Circle */}
            <circle
              cx="72"
              cy="72"
              r="64"
              stroke="url(#gradient)"
              strokeWidth="10"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 64}`}
              strokeDashoffset={`${2 * Math.PI * 64 * (1 - progress / 100)}`}
              strokeLinecap="round"
              className="transition-all duration-300"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
            </defs>
          </svg>
          
          {/* Percentage Text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold text-gray-100">{progress}%</span>
          </div>
        </div>

        {/* Loading Text */}
        <p className="text-base text-gray-400 max-w-md">{text}</p>
      </div>
    </div>
  )
}
