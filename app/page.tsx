"use client"
import VLSMCalculator from "@/components/vlsm-calculator"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">IP</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">VLSM IP Calculation Tool</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <VLSMCalculator />
      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 text-center border-t border-gray-200 bg-white">
        <p className="text-sm text-gray-500">Made by Prince Mahamud @ 2025</p>
      </footer>
    </div>
  )
}
