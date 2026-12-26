"use client";

import type { ComponentProps } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { useSectionEntry } from "@/hooks/useSectionEntry";
import { Link } from "@/i18n/navigation";
import type { SectionEntry } from "@/lib/sectionEntry/types";

type EntryProps = {
  entry: SectionEntry | undefined;
  href: string;
};

type SectionEntryLinkProps = EntryProps &
  Omit<ComponentProps<typeof Link>, "href" | "onClick">;

type SectionEntryButtonProps = EntryProps &
  Omit<ComponentProps<typeof ButtonLink>, "href" | "onClick">;

export function SectionEntryLink({
  entry,
  href,
  ...props
}: SectionEntryLinkProps) {
  const { busy, handleClick } = useSectionEntry(entry, href);
  return <Link {...props} href={href} aria-busy={busy} onClick={handleClick} />;
}

export function SectionEntryButton({
  entry,
  href,
  ...props
}: SectionEntryButtonProps) {
  const { busy, handleClick } = useSectionEntry(entry, href);
  return (
    <ButtonLink
      {...props}
      href={href}
      aria-busy={busy}
      onClick={handleClick}
    />
  );
}
