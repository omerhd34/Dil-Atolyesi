"use client";

import { useCallback, useSyncExternalStore, type MouseEvent } from "react";
import { useNrgGate } from "@/hooks/useNrgGate";
import { useRouter } from "@/i18n/navigation";
import { sectionUnlockKey } from "@/lib/sectionEntry/scopes";
import {
  SECTION_UNLOCK_EVENT,
  isSectionUnlockReady,
  isSectionUnlockStored,
  storeSectionUnlock,
} from "@/lib/sectionEntry/storage";
import type { SectionEntry } from "@/lib/sectionEntry/types";

function isUnlocked({ source, id }: SectionEntry): boolean {
  return isSectionUnlockStored(source.scope, id);
}

function isEntryOpen(entry: SectionEntry): boolean {
  return isUnlocked(entry) || entry.source.hasProgress(entry.id);
}

export function useSectionOpen(
  entry: SectionEntry | undefined,
): boolean | null {
  const source = entry?.source;
  const subscribe = useCallback(
    (onChange: () => void) => {
      const events = [
        SECTION_UNLOCK_EVENT,
        ...(source?.events ?? []),
        "storage",
      ];
      events.forEach((event) => window.addEventListener(event, onChange));
      return () => {
        events.forEach((event) => window.removeEventListener(event, onChange));
      };
    },
    [source],
  );
  return useSyncExternalStore<boolean | null>(
    subscribe,
    () => {
      if (!entry || entry.open) {
        return true;
      }
      if (entry.open === false ? isUnlocked(entry) : isEntryOpen(entry)) {
        return true;
      }
      return entry.pending || !isSectionUnlockReady() ? null : false;
    },
    () => null,
  );
}

export function useSectionEntry(entry: SectionEntry | undefined, href: string) {
  const router = useRouter();
  const { busy, payUnlock } = useNrgGate();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (!entry || entry.open || isEntryOpen(entry)) {
      return;
    }
    const { source, id } = entry;
    if (source.canCharge && !source.canCharge(id)) {
      return;
    }
    event.preventDefault();
    if (entry.pending) {
      return;
    }
    void payUnlock(sectionUnlockKey(source.scope, id)).then((paid) => {
      if (!paid) {
        return;
      }
      storeSectionUnlock(source.scope, id);
      router.push(href);
    });
  }

  return { busy, handleClick };
}
