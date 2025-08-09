import Link from 'next/link'
import Navigation from './components/Navigation'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="w-20 h-20 rust-gradient rounded-2xl mx-auto mb-6 flex items-center justify-center">
            <span className="text-white font-bold text-2xl">R</span>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Master Rust <span className="code-highlight">Structs</span> & <span className="code-highlight">Enums</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Learn two of Rust's most powerful features through interactive examples, 
            clear explanations, and hands-on exercises designed for developers of all levels.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <Link href="/structs" className="group">
            <div className="bg-white rounded-xl p-8 shadow-sm border hover-lift group-hover:border-rust-200">
              <div className="w-12 h-12 bg-rust-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-rust-600 font-mono font-bold">{ }</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Structs</h3>
              <p className="text-gray-600 mb-4">
                Discover how to organize related data with Rust's struct types, from basic syntax to advanced patterns.
              </p>
              <span className="text-rust-600 font-medium group-hover:text-rust-700">
                Learn Structs →
              </span>
            </div>
          </Link>

          <Link href="/enums" className="group">
            <div className="bg-white rounded-xl p-8 shadow-sm border hover-lift group-hover:border-rust-200">
              <div className="w-12 h-12 bg-rust-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-rust-600 font-mono font-bold">|</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Enums</h3>
              <p className="text-gray-600 mb-4">
                Master Rust's powerful enum system for representing different states and handling complex data variants.
              </p>
              <span className="text-rust-600 font-medium group-hover:text-rust-700">
                Learn Enums →
              </span>
            </div>
          </Link>

          <Link href="/exercises" className="group">
            <div className="bg-white rounded-xl p-8 shadow-sm border hover-lift group-hover:border-rust-200">
              <div className="w-12 h-12 bg-rust-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-rust-600 font-mono font-bold">⚡</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Exercises</h3>
              <p className="text-gray-600 mb-4">
                Test your knowledge with interactive coding challenges and real-world programming scenarios.
              </p>
              <span className="text-rust-600 font-medium group-hover:text-rust-700">
                Start Practicing →
              </span>
            </div>
          </Link>
        </div>

        {/* Quick Start */}
        <div className="bg-gradient-to-r from-rust-50 to-orange-50 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Start Learning?</h2>
          <p className="text-gray-600 mb-6">
            Begin with structs to understand data organization, then move to enums for advanced type handling.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/structs" 
              className="bg-white text-rust-600 px-6 py-3 rounded-lg font-medium hover:bg-rust-50 transition-colors"
            >
              Start with Structs
            </Link>
            <Link 
              href="/enums" 
              className="rust-gradient text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Jump to Enums
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}