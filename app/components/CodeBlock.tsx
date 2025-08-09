'use client'

import { useEffect } from 'react'
import Prism from 'prismjs'
import 'prismjs/components/prism-rust'

interface CodeBlockProps {
  code: string
  language?: string
  title?: string
}

const CodeBlock = ({ code, language = 'rust', title }: CodeBlockProps) => {
  useEffect(() => {
    Prism.highlightAll()
  }, [code])

  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden shadow-lg">
      {title && (
        <div className="px-4 py-2 bg-gray-800 text-gray-300 text-sm font-medium">
          {title}
        </div>
      )}
      <div className="p-4 overflow-x-auto">
        <pre className="text-sm">
          <code className={`language-${language}`}>
            {code}
          </code>
        </pre>
      </div>
    </div>
  )
}

export default CodeBlock