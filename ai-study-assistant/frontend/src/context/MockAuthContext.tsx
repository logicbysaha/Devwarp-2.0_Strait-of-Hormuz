'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface MockUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  imageUrl?: string;
}

interface MockAuthContextType {
  user: MockUser | null;
  isLoaded: boolean;
  isSignedIn: boolean;
  signIn: (email: string, name: string) => void;
  signOut: () => void;
}

const MockAuthContext = createContext<MockAuthContextType | undefined>(undefined);

export const MockAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<MockUser | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Initialize from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('mockUser');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Failed to parse stored user:', error);
      }
    }
    setIsLoaded(true);
  }, []);

  const signIn = (email: string, name: string) => {
    const [firstName, lastName] = name.split(' ');
    const newUser: MockUser = {
      id: `user_${Date.now()}`,
      email,
      firstName: firstName || 'User',
      lastName: lastName || '',
      imageUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`,
    };
    setUser(newUser);
    localStorage.setItem('mockUser', JSON.stringify(newUser));
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem('mockUser');
  };

  return (
    <MockAuthContext.Provider
      value={{
        user,
        isLoaded,
        isSignedIn: !!user,
        signIn,
        signOut,
      }}
    >
      {children}
    </MockAuthContext.Provider>
  );
};

export const useMockAuth = () => {
  const context = useContext(MockAuthContext);
  if (!context) {
    throw new Error('useMockAuth must be used within MockAuthProvider');
  }
  return context;
};
