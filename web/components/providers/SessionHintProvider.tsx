"use client";

import { createContext, useContext } from "react";
import type { SessionHint } from "@/lib/sessionHint";

const SessionHintContext = createContext<SessionHint | null>(null);

type SessionHintProviderProps = {
  hint: SessionHint | null;
  children: React.ReactNode;
};

export function SessionHintProvider({
  hint,
  children,
}: SessionHintProviderProps) {
  return (
    <SessionHintContext.Provider value={hint}>
      {children}
    </SessionHintContext.Provider>
  );
}

export function useSessionHint(): SessionHint | null {
  return useContext(SessionHintContext);
}
