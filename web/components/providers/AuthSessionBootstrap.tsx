"use client";

import { useEffect, useRef } from "react";
import { clearSessionHint, writeSessionHint } from "@/lib/sessionHint";
import { useAuthStore } from "@/store/authStore";
import { useNrgStore } from "@/store/nrgStore";
import { useVocabularyStore } from "@/store/vocabularyStore";

type AuthSessionBootstrapProps = {
  children: React.ReactNode;
};

let sessionBootstrap: Promise<void> | null = null;

function bootstrapSession(): Promise<void> {
  if (!sessionBootstrap) {
    sessionBootstrap = useAuthStore
      .getState()
      .refresh()
      .then(() => undefined)
      .catch(() => {
        if (useAuthStore.getState().status === "unknown") {
          useAuthStore.getState().setAnonymous();
        }
      })
      .finally(() => {
        sessionBootstrap = null;
      });
  }

  return sessionBootstrap;
}

export function AuthSessionBootstrap({ children }: AuthSessionBootstrapProps) {
  const accessToken = useAuthStore((state) => state.accessToken);
  const status = useAuthStore((state) => state.status);
  const user = useAuthStore((state) => state.user);
  const clearVocabulary = useVocabularyStore((state) => state.clearAll);
  const vocabularySynced = useRef(false);

  useEffect(() => {
    if (status === "authenticated" && user) {
      writeSessionHint({
        id: user.id,
        email: user.email,
        name: user.name,
        username: user.username,
      });
      if (!vocabularySynced.current) {
        vocabularySynced.current = true;
        const vocabulary = useVocabularyStore.getState();
        vocabulary.invalidate(["known", "quota", "quiz", "studiedToday"]);
        void vocabulary.refetchInvalidated();
        void useNrgStore.getState().fetchState();
      }
      return;
    }

    if (status === "anonymous") {
      vocabularySynced.current = false;
      clearSessionHint();
      clearVocabulary();
    }
  }, [clearVocabulary, status, user]);

  useEffect(() => {
    if (status !== "unknown" || accessToken) {
      return;
    }

    void bootstrapSession();
  }, [accessToken, status]);

  return children;
}
