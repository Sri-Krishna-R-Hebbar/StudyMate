'use client'

import { useState } from 'react'
import { FileText, Quote, FileText as Summary, Sparkles } from 'lucide-react'

interface ResearchMode2Props {
  pdfName: string
}

export default function ResearchMode2({ pdfName }: ResearchMode2Props) {
  const [activeTab, setActiveTab] = useState<'citations' | 'keyfindings' | 'summary'>('citations')

  const dummyData = {
    citations: [
      { id: 1, text: 'According to Smith et al. (2020), machine learning has revolutionized data analysis...', page: 5 },
      { id: 2, text: 'The study by Johnson (2019) demonstrates significant improvements in accuracy...', page: 12 },
      { id: 3, text: 'Recent findings by Lee et al. (2021) suggest that neural networks...', page: 18 }
    ],
    keyFindings: [
      'Machine learning algorithms show 95% accuracy in classification tasks',
      'Deep learning outperforms traditional methods by 40%',
      'Transfer learning reduces training time by 60%',
      'Ensemble methods improve model robustness significantly'
    ],
    summary: 'This research paper explores the application of machine learning in modern data analysis. The study presents comprehensive findings on neural network architectures, their performance metrics, and real-world applications. Key insights include improved accuracy rates, reduced computational costs, and enhanced model interpretability.'
  }

  const tabs = [
    { id: 'citations', label: 'Citations', icon: <Quote className="w-4 h-4" /> },
    { id: 'keyfindings', label: 'Key Findings', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'summary', label: 'Summary', icon: <Summary className="w-4 h-4" /> }
  ]

  return (
    <div className="h-full flex">
      {/* Left Panel - Analysis Results */}
      <div className="flex-1 bg-background-card flex flex-col">
        {/* Tabs */}
        <div className="border-b border-primary-dark/50 px-6 py-3">
          <div className="flex gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-colors text-sm ${
                  activeTab === tab.id
                    ? 'bg-primary-accent text-white'
                    : 'bg-primary-dark/30 text-gray-300 hover:bg-primary-dark/50'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto scrollbar-thin p-6">
          {activeTab === 'citations' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-100 mb-4">Citations from Research Paper</h3>
              {dummyData.citations.map((citation) => (
                <div
                  key={citation.id}
                  className="bg-primary-dark/40 rounded-lg p-5 border-l-4 border-primary-accent hover:bg-primary-dark/60 cursor-pointer transition-colors"
                >
                  <p className="text-gray-300 mb-2 text-sm">{citation.text}</p>
                  <p className="text-sm text-primary-accent font-medium">Reference: Page {citation.page}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'keyfindings' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-100 mb-4">Key Findings</h3>
              <div className="space-y-3">
                {dummyData.keyFindings.map((finding, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-4 bg-primary-dark/40 rounded-lg p-4 hover:bg-primary-dark/60 cursor-pointer transition-colors border border-primary-dark/50"
                  >
                    <div className="w-7 h-7 rounded-full bg-secondary-accent flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-xs">{idx + 1}</span>
                    </div>
                    <p className="text-gray-300 flex-1 text-sm">{finding}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'summary' && (
            <div>
              <h3 className="text-lg font-bold text-gray-100 mb-4">Research Summary</h3>
              <div className="bg-gradient-to-br from-primary-accent/10 to-secondary-accent/10 rounded-lg p-6 border border-primary-accent/20">
                <p className="text-gray-300 leading-relaxed text-base">
                  {dummyData.summary}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Panel - PDF Viewer */}
      <div className="w-80 bg-primary-dark/20 border-l border-primary-dark/50 p-4">
        <h3 className="font-semibold text-gray-200 mb-4 truncate text-sm">{pdfName}</h3>
        
        <div className="bg-background-card rounded-lg border-2 border-primary-dark/50 aspect-[3/4] flex items-center justify-center">
          <div className="text-center text-gray-500">
            <FileText className="w-14 h-14 mx-auto mb-2" />
            <p className="text-sm">Research PDF Preview</p>
            <p className="text-xs mt-2">Click citations to see references</p>
          </div>
        </div>
      </div>
    </div>
  )
}
