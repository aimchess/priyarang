"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface JoinContextType {
  isJoinOpen: boolean;
  openJoinModal: () => void;
  closeJoinModal: () => void;
}

const JoinContext = createContext<JoinContextType | undefined>(undefined);

export function JoinProvider({ children }: { children: ReactNode }) {
  const [isJoinOpen, setIsJoinOpen] = useState(false);

  const openJoinModal = () => setIsJoinOpen(true);
  const closeJoinModal = () => setIsJoinOpen(false);

  return (
    <JoinContext.Provider value={{ isJoinOpen, openJoinModal, closeJoinModal }}>
      {children}
    </JoinContext.Provider>
  );
}

export function useJoinModal() {
  const context = useContext(JoinContext);
  if (context === undefined) {
    throw new Error("useJoinModal must be used within a JoinProvider");
  }
  return context;
}