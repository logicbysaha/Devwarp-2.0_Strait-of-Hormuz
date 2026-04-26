'use client';

import { useMockAuth } from '@/context/MockAuthContext';
import Link from 'next/link';
import { ProtectedRoute } from '@/components/ProtectedRoute';

function HabitsContent() {
  const { user, signOut } = useMockAuth();
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/dashboard" className="text-2xl font-bold text-blue-600">AI Study Assistant</Link>
          <div className="flex gap-4">
            <Link href="/dashboard" className="text-gray-600">Dashboard</Link>
            <span className="text-gray-700">{user?.firstName}</span>
            <button onClick={signOut} className="bg-red-600 text-white px-4 py-2 rounded-lg">Sign Out</button>
          </div>
        </div>
      </nav>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Study Habits</h1>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg mb-6">+ Create Habit</button>
        <div className="bg-white rounded-lg shadow-lg p-12 text-center">
          <div className="text-6xl mb-4">✅</div>
          <h3 className="text-xl font-semibold mb-2">No Habits Yet</h3>
          <p className="text-gray-600">Start tracking your study habits today.</p>
        </div>
      </div>
    </div>
  );
}

export default function HabitsPage() {
  return <ProtectedRoute><HabitsContent /></ProtectedRoute>;
}
|-- /frontend
|   |-- /public
|   |-- /src
|   |   |-- /components
|   |   |-- /pages
|   |   |-- /styles
|   |   |-- /utils
|   |   |-- /hooks
|   |-- /tailwind.config.js
|   |-- /postcss.config.js
|   |-- /package.json
|-- /backend
|   |-- /controllers
|   |-- /models
|   |-- /routes
|   |-- /middleware
|   |-- /config
|   |-- /package.json
|   |-- /server.js