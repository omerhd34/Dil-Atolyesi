"use client";

import { useEffect, type ReactNode } from "react";
import { useSectionOpen } from "@/hooks/useSectionEntry";
import { useRouter } from "@/i18n/navigation";
import { storeSectionUnlock } from "@/lib/sectionEntry/storage";
import type { SectionEntry } from "@/lib/sectionEntry/types";

type SectionEntryGateProps = {
  entry: SectionEntry;
  parentHref: string;
  children: ReactNode;
};

export function SectionEntryGate({
  entry,
  parentHref,
  children,
}: SectionEntryGateProps) {
  const router = useRouter();
  const open = useSectionOpen(entry);
  const { source, id } = entry;

  useEffect(() => {
    if (open === false) {
      router.replace(parentHref);
    } else if (open) {
      storeSectionUnlock(source.scope, id);
    }
  }, [id, open, parentHref, router, source]);

  return open ? children : null;
}
