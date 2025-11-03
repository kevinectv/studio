"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface DiscordUser {
  id: string;
  username: string;
  avatar: string | null;
}

interface DiscordContextType {
  currentUser: DiscordUser | null;
  isLoading: boolean;
}

const DiscordContext = createContext<DiscordContextType | undefined>(undefined);

export const DiscordContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<DiscordUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching user data
    setTimeout(() => {
      setCurrentUser({
        id: '123456789',
        username: 'User',
        avatar: null,
      });
      setIsLoading(false);
    }, 1500);
  }, []);

  return (
    <DiscordContext.Provider value={{ currentUser, isLoading }}>
      {children}
    </DiscordContext.Provider>
  );
};

export const useDiscordContext = () => {
  const context = useContext(DiscordContext);
  if (context === undefined) {
    throw new Error('useDiscordContext must be used within a DiscordContextProvider');
  }
  return context;
};
