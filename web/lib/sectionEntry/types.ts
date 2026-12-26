import type { UnlockScope } from "@/lib/sectionEntry/scopes";

export type SectionEntrySource = {
  scope: UnlockScope;
  events: readonly string[];
  hasProgress: (id: string) => boolean;
  canCharge?: (id: string) => boolean;
};

export type SectionEntry = {
  source: SectionEntrySource;
  id: string;
  open?: boolean;
  pending?: boolean;
};
