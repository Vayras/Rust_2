'use client'

import { useState } from 'react'
import CodeBlock from './CodeBlock'

interface ExerciseProps {
  title: string
  description: string
  initialCode: string
  solution: string
  hint?: string
  testCases?: string[]
}

const Exercise = ({ title, description, initialCode, solution, hint, testCases }: ExerciseProps) => {
  const [userCode, setUserCode] = useState(initialCode)
  const [showSolution, setShowSolution] = useState(false)
  const [showHint, setShowHint] = useState(false)

  return (
    <div className="bg-white rounded-xl border shadow-sm p-6 mb-8">
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-700">{description}</p>
      </div>

      <div className="space-y-4">
        {/* Code Editor */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your Code:
          </label>
          <textarea
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
            className="w-full h-40 p-3 border border-gray-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-rust-500 focus:border-transparent"
            placeholder="Write your Rust code here..."
          />
        </div>

        {/* Test Cases */}
        {testCases && (
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">Expected Output:</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              {testCases.map((testCase, index) => (
                <li key={index} className="font-mono">• {testCase}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          {hint && (
            <button
              onClick={() => setShowHint(!showHint)}
              className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
            >
              {showHint ? 'Hide Hint' : 'Show Hint'}
            </button>
          )}
          
          <button
            onClick={() => setShowSolution(!showSolution)}
            className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
          >
            {showSolution ? 'Hide Solution' : 'Show Solution'}
          </button>
          
          <button
            onClick={() => setUserCode(initialCode)}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Reset Code
          </button>
        </div>

        {/* Hint */}
        {showHint && hint && (
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
            <p className="text-blue-800">
              <strong>💡 Hint:</strong> {hint}
            </p>
          </div>
        )}

        {/* Solution */}
        {showSolution && (
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Solution:</h4>
            <CodeBlock code={solution} title="Correct Implementation" />
          </div>
        )}
      </div>
    </div>
  )
}

export default Exercise