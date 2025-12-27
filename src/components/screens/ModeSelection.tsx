'use client'

import { BookOpen, Search } from 'lucide-react'

interface ModeSelectionProps {
  onModeSelect: (mode: 'study' | 'research') => void
}

export default function ModeSelection({ onModeSelect }: ModeSelectionProps) {
  return (
    <div className="h-full flex items-center justify-center bg-gradient-to-br from-background-dark to-primary-dark">
      <div className="max-w-4xl w-full px-8">
        <h1 className="text-3xl font-bold text-center text-gray-100 mb-10">
          What Do You Want To Do?
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Study Mode */}
          <button
            onClick={() => onModeSelect('study')}
            className="group relative p-6 bg-background-card rounded-xl border-2 border-primary-dark/50 hover:border-primary-accent hover:shadow-xl hover:shadow-primary-accent/20 transition-all duration-300"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-primary-accent/10 flex items-center justify-center mb-5 group-hover:bg-primary-accent group-hover:scale-110 transition-all">
                <BookOpen className="w-8 h-8 text-primary-accent group-hover:text-white transition-colors" />
              </div>
              <h2 className="text-xl font-bold text-gray-100 mb-2 group-hover:text-primary-accent transition-colors">
                Study
              </h2>
              <p className="text-sm text-gray-400">
                Upload your study materials and get personalized learning assistance
              </p>
            </div>
          </button>

          {/* Research Mode */}
          <button
            onClick={() => onModeSelect('research')}
            className="group relative p-6 bg-background-card rounded-xl border-2 border-primary-dark/50 hover:border-secondary-accent hover:shadow-xl hover:shadow-secondary-accent/20 transition-all duration-300"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-secondary-accent/10 flex items-center justify-center mb-5 group-hover:bg-secondary-accent group-hover:scale-110 transition-all">
                <Search className="w-8 h-8 text-secondary-accent group-hover:text-white transition-colors" />
              </div>
              <h2 className="text-xl font-bold text-gray-100 mb-2 group-hover:text-secondary-accent transition-colors">
                Research
              </h2>
              <p className="text-sm text-gray-400">
                Upload research papers and get deep insights and analysis
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
