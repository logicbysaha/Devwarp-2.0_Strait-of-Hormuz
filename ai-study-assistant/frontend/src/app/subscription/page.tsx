'use client';

import { useMockAuth } from '@/context/MockAuthContext';
import Link from 'next/link';
import { ProtectedRoute } from '@/components/ProtectedRoute';

function SubscriptionContent() {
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
        <h1 className="text-3xl font-bold mb-8">Plans & Pricing</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4">Free</h3>
            <p className="text-3xl font-bold mb-4">₹0</p>
            <ul className="space-y-2 mb-6 text-gray-600">
              <li>✓ Basic chat</li>
              <li>✓ 5 notes</li>
              <li>✗ AI analysis</li>
            </ul>
            <button className="w-full bg-gray-200 text-gray-800 py-2 rounded-lg">Current Plan</button>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 border-2 border-blue-600">
            <h3 className="text-xl font-semibold mb-4">Pro</h3>
            <p className="text-3xl font-bold mb-4">₹99</p>
            <ul className="space-y-2 mb-6 text-gray-600">
              <li>✓ Unlimited chat</li>
              <li>✓ Unlimited notes</li>
              <li>✓ AI analysis</li>
            </ul>
            <button className="w-full bg-blue-600 text-white py-2 rounded-lg">Upgrade</button>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4">Premium</h3>
            <p className="text-3xl font-bold mb-4">₹199</p>
            <ul className="space-y-2 mb-6 text-gray-600">
              <li>✓ All Pro features</li>
              <li>✓ Priority support</li>
              <li>✓ Custom analysis</li>
            </ul>
            <button className="w-full bg-blue-600 text-white py-2 rounded-lg">Upgrade</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SubscriptionPage() {
  return <ProtectedRoute><SubscriptionContent /></ProtectedRoute>;
}
│
├── /frontend
│   ├── /public
│   ├── /src
│   │   ├── /components
│   │   ├── /pages
│   │   ├── /styles
│   │   └── /utils
│   ├── /tailwind.config.js
│   ├── /postcss.config.js
│   ├── /package.json
│   └── /next.config.js
│
└── /backend
    ├── /controllers
    ├── /models
    ├── /routes
    ├── /middlewares
    ├── /config
    ├── /package.json
    └── /server.js