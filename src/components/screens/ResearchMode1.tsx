'use client'

import { useState } from 'react'
import { Send, Mic, FileText } from 'lucide-react'

interface ResearchMode1Props {
  pdfName: string
  onSubmit: () => void
}

export default function ResearchMode1({ pdfName, onSubmit }: ResearchMode1Props) {
  const [question, setQuestion] = useState('')

  const handleSubmit = () => {
    if (question.trim()) {
      onSubmit()
    }
  }

  return (
    <div className="h-full flex">
      {/* Left Panel - Question Input */}
      <div className="flex-1 bg-background-card flex flex-col items-center justify-center p-12">
        <div className="max-w-2xl w-full">
          <h2 className="text-2xl font-bold text-gray-100 mb-8 text-center">
            Ask about Research Paper?
          </h2>

          <div className="bg-primary-dark/40 border-2 border-primary-dark/50 rounded-xl p-2 focus-within:border-primary-accent transition-colors">
            <div className="flex gap-2">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                placeholder="Enter your research question..."
                className="flex-1 px-4 py-3 text-base bg-transparent text-gray-200 placeholder-gray-500 outline-none"
              />
              <button className="p-3 hover:bg-primary-dark/30 rounded-lg transition-colors">
                <Mic className="w-5 h-5 text-gray-400" />
              </button>
              <button 
                onClick={handleSubmit}
                className="p-3 bg-primary-accent hover:bg-primary-accent/90 rounded-lg transition-colors"
              >
                <Send className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          <p className="text-gray-500 text-center mt-4 text-sm">
            Type your research idea or use the microphone for speech-to-text
          </p>
        </div>
      </div>

      {/* Right Panel - PDF Viewer */}
      <div className="w-80 bg-primary-dark/20 border-l border-primary-dark/50 p-4">
        <h3 className="font-semibold text-gray-200 mb-4 truncate text-sm">{pdfName}</h3>
        
        <div className="bg-background-card rounded-lg border-2 border-primary-dark/50 aspect-[3/4] flex items-center justify-center">
          <div className="text-center text-gray-500">
            <FileText className="w-14 h-14 mx-auto mb-2" />
            <p className="text-sm">Research PDF Preview</p>
          </div>
        </div>
      </div>
    </div>
  )
}
