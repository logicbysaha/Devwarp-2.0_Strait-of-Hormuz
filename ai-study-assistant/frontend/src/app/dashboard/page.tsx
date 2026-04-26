'use client';

import { useMockAuth } from '@/context/MockAuthContext';
import Link from 'next/link';
import { ProtectedRoute } from '@/components/ProtectedRoute';

function DashboardContent() {
  const { user, signOut } = useMockAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">AI Study Assistant</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-700">Welcome, {user?.firstName}!</span>
            <button
              onClick={signOut}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Feature Cards */}
          <Link href="/chat">
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Chat</h3>
              <p className="text-gray-600">Talk to AI about your studies</p>
            </div>
          </Link>

          <Link href="/notes">
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Notes</h3>
              <p className="text-gray-600">Create and manage your notes</p>
            </div>
          </Link>

          <Link href="/habits">
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Habits</h3>
              <p className="text-gray-600">Track your study habits</p>
            </div>
          </Link>

          <Link href="/attendance">
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Attendance</h3>
              <p className="text-gray-600">Manage your attendance</p>
            </div>
          </Link>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
            <h4 className="text-gray-700 font-semibold mb-2">Study Streak</h4>
            <p className="text-3xl font-bold text-blue-600">0 days</p>
          </div>

          <div className="bg-green-50 rounded-lg p-6 border border-green-200">
            <h4 className="text-gray-700 font-semibold mb-2">Notes Created</h4>
            <p className="text-3xl font-bold text-green-600">0</p>
          </div>

          <div className="bg-purple-50 rounded-lg p-6 border border-purple-200">
            <h4 className="text-gray-700 font-semibold mb-2">AI Interactions</h4>
            <p className="text-3xl font-bold text-purple-600">0</p>
          </div>
        </div>

        {/* Test Mode Notice */}
        <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-sm text-amber-800">
            <strong>Test Mode:</strong> You're using the temporary mock authentication. Some features may be limited. Set up real Clerk authentication in production.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
    ├── /package.json
    └── /server.js