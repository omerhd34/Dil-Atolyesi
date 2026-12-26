"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { NrgSpendKind } from "@/lib/gamification/rules";
import { trySpendNrg } from "@/store/nrgStore";

const NrgSessionContext = createContext<NrgSpendKind | null>(null);

type NrgSessionProps = {
  kind: "exercise" | "topicExam" | "levelExam";
  children: ReactNode;
};

export function NrgSession({ kind, children }: NrgSessionProps) {
  return (
    <NrgSessionContext.Provider value={kind}>
      {children}
    </NrgSessionContext.Provider>
  );
}

export function useNrgSessionKind(): NrgSpendKind | null {
  return useContext(NrgSessionContext);
}

export function useNrgStartOver(): () => boolean {
  const kind = useNrgSessionKind();
  return () => kind === null || trySpendNrg(kind);
}
