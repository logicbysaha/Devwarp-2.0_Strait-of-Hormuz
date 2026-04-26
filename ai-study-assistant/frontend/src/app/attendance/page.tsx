'use client';

import { useMockAuth } from '@/context/MockAuthContext';
import Link from 'next/link';
import { ProtectedRoute } from '@/components/ProtectedRoute';

function AttendanceContent() {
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
        <h1 className="text-3xl font-bold mb-8">Attendance Tracker</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-green-50 rounded-lg p-6 border border-green-200">
            <h4 className="text-gray-700 font-semibold mb-2">Present</h4>
            <p className="text-3xl font-bold text-green-600">0</p>
          </div>
          <div className="bg-red-50 rounded-lg p-6 border border-red-200">
            <h4 className="text-gray-700 font-semibold mb-2">Absent</h4>
            <p className="text-3xl font-bold text-red-600">0</p>
          </div>
          <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
            <h4 className="text-gray-700 font-semibold mb-2">Attendance %</h4>
            <p className="text-3xl font-bold text-blue-600">--</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-12 text-center">
          <div className="text-6xl mb-4">📊</div>
          <h3 className="text-xl font-semibold mb-2">No Classes Yet</h3>
          <p className="text-gray-600">Add your classes to track attendance.</p>
        </div>
      </div>
    </div>
  );
}

export default function AttendancePage() {
  return <ProtectedRoute><AttendanceContent /></ProtectedRoute>;
}
|-- /frontend
|   |-- /public
|   |-- /src
|   |   |-- /components
|   |   |-- /pages
|   |   |-- /styles
|   |   |-- /utils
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