'use client'

import { useState } from 'react'
import { Send, Mic, Plus, FileText, Lightbulb, Brain, Headphones, Lock, Unlock } from 'lucide-react'

interface StudyModeProps {
  pdfName: string
}

export default function StudyMode({ pdfName }: StudyModeProps) {
  const [activeTab, setActiveTab] = useState<'chat' | 'flashcards' | 'summary' | 'quiz' | 'listen'>('chat')
  const [isTestMode, setIsTestMode] = useState(false)
  const [testStarted, setTestStarted] = useState(false)
  const [inputText, setInputText] = useState('')
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'ai', content: string }>>([])
  
  const [dummyFlashcards] = useState([
    { id: 1, front: 'What is Machine Learning?', back: 'A subset of AI that enables systems to learn from data' },
    { id: 2, front: 'Define Neural Network', back: 'Computing systems inspired by biological neural networks' }
  ])
  
  const [dummyQuiz] = useState([
    { id: 1, question: 'What is the main goal of supervised learning?', options: ['A) Clustering', 'B) Prediction', 'C) Exploration', 'D) Generation'], answer: 'B' }
  ])

  const handleSend = () => {
    if (!inputText.trim()) return
    setMessages([...messages, { role: 'user', content: inputText }, { role: 'ai', content: 'This is a simulated AI response to your question.' }])
    setInputText('')
  }

  const handleTakeTest = () => {
    setIsTestMode(true)
    setTestStarted(true)
  }

  const tabs = [
    { id: 'flashcards', label: 'FlashCards', icon: <Lightbulb className="w-4 h-4" /> },
    { id: 'summary', label: 'Summary', icon: <FileText className="w-4 h-4" /> },
    { id: 'quiz', label: 'Quiz', icon: <Brain className="w-4 h-4" /> },
    { id: 'listen', label: 'Listen', icon: <Headphones className="w-4 h-4" /> },
  ]

  return (
    <div className="h-full flex">
      {/* Left Panel - Test Mode */}
      <div className="w-56 bg-background-card border-r border-primary-dark/50 p-4 flex flex-col">
        <h3 className="font-semibold text-gray-100 mb-4 text-sm">Test Mode</h3>
        
        <div className={`flex-1 flex items-center justify-center ${!testStarted ? 'opacity-50' : ''}`}>
          {testStarted ? (
            <Lock className="w-10 h-10 text-gray-600" />
          ) : (
            <Unlock className="w-10 h-10 text-gray-600" />
          )}
        </div>

        <button
          onClick={handleTakeTest}
          disabled={testStarted}
          className={`w-full px-4 py-2.5 rounded-lg font-medium transition-colors text-sm ${
            testStarted
              ? 'bg-primary-dark/50 text-gray-500 cursor-not-allowed'
              : 'bg-primary-accent text-white hover:bg-primary-accent/90'
          }`}
        >
          {testStarted ? 'Test Active' : 'Take Test'}
        </button>

        {testStarted && (
          <p className="text-xs text-gray-500 mt-2 text-center">
            PDF is locked. Complete test to unlock.
          </p>
        )}
      </div>

      {/* Center Panel - Chat */}
      <div className="flex-1 flex flex-col bg-background-card">
        {/* Tabs */}
        <div className="border-b border-primary-dark/50 px-4 py-3">
          <div className="flex gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-colors text-sm ${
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
          {activeTab === 'chat' && (
            <div className="space-y-4">
              {messages.length === 0 ? (
                <div className="text-center text-gray-500 py-12">
                  <p className="text-sm">Start chatting! Use hashtags like #flashcards, #quiz, #summary, #listen</p>
                </div>
              ) : (
                messages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] rounded-2xl px-4 py-2.5 text-sm ${
                      msg.role === 'user' ? 'bg-primary-accent text-white' : 'bg-primary-dark/40 text-gray-200'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'flashcards' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {dummyFlashcards.map((card) => (
                <div key={card.id} className="bg-primary-dark/40 rounded-lg p-6 min-h-[140px] flex items-center justify-center text-center cursor-pointer hover:bg-primary-dark/60 border border-primary-dark/50">
                  <p className="font-medium text-gray-200 text-sm">{card.front}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'summary' && (
            <div className="bg-primary-dark/40 rounded-lg p-6 border border-primary-dark/50">
              <p className="text-gray-300 leading-relaxed text-sm">
                This is a generated summary of your study material. Key concepts include machine learning, neural networks, and their applications in modern technology.
              </p>
            </div>
          )}

          {activeTab === 'quiz' && (
            <div className="space-y-6">
              {dummyQuiz.map((q, idx) => (
                <div key={q.id} className="bg-primary-dark/40 rounded-lg p-6 border border-primary-dark/50">
                  <p className="font-semibold text-gray-200 mb-4 text-sm">{idx + 1}. {q.question}</p>
                  <div className="space-y-2">
                    {q.options.map((opt, i) => (
                      <button key={i} className="w-full text-left px-4 py-2.5 bg-background-card rounded-lg hover:bg-primary-accent/20 border border-primary-dark/50 text-gray-300 text-sm">
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'listen' && (
            <div className="bg-gradient-to-br from-primary-accent to-secondary-accent rounded-lg p-8 text-white text-center">
              <Headphones className="w-14 h-14 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Podcast Mode</h3>
              <p className="mb-6 text-sm">Listen to AI-generated explanations</p>
              <button className="px-6 py-2.5 bg-white text-primary-accent rounded-lg font-medium hover:bg-gray-100 text-sm">
                Play Audio
              </button>
            </div>
          )}
        </div>

        {/* Input Area */}
        {activeTab === 'chat' && (
          <div className="border-t border-primary-dark/50 p-4">
            <div className="flex gap-2">
              <button className="p-2.5 hover:bg-primary-dark/30 rounded-lg transition-colors">
                <Plus className="w-5 h-5 text-gray-400" />
              </button>
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask anything... (use #flashcards, #quiz, etc.)"
                className="flex-1 px-4 py-2.5 border border-primary-dark/50 rounded-lg bg-primary-dark/30 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-primary-accent/20 focus:border-primary-accent outline-none text-sm"
              />
              <button className="p-2.5 hover:bg-primary-dark/30 rounded-lg transition-colors">
                <Mic className="w-5 h-5 text-gray-400" />
              </button>
              <button onClick={handleSend} className="p-2.5 bg-primary-accent hover:bg-primary-accent/90 rounded-lg transition-colors">
                <Send className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Right Panel - PDF Viewer */}
      <div className={`w-80 bg-primary-dark/20 border-l border-primary-dark/50 p-4 ${testStarted ? 'opacity-50 pointer-events-none' : ''}`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-200 truncate text-sm">{pdfName}</h3>
          {testStarted ? <Lock className="w-4 h-4 text-red-400" /> : <Unlock className="w-4 h-4 text-green-400" />}
        </div>
        
        <div className="bg-background-card rounded-lg border-2 border-primary-dark/50 aspect-[3/4] flex items-center justify-center">
          <div className="text-center text-gray-500">
            <FileText className="w-14 h-14 mx-auto mb-2" />
            <p className="text-sm">PDF Preview</p>
            {testStarted && <p className="text-xs text-red-400 mt-2">Locked in Test Mode</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
