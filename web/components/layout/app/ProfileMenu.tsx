"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronRight, LogOut, X } from "lucide-react";
import { ProfileAvatar } from "@/components/features/profile/ProfileAvatar";
import { ProfileSpeechSettings } from "@/components/layout/app/ProfileSpeechSettings";
import { Button } from "@/components/ui/Button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useProfileAvatarUpload } from "@/hooks/useProfileAvatarUpload";
import { Link } from "@/i18n/navigation";
import { resolveUserDisplayName } from "@/lib/resolveUserDisplayName";
import { useAuthStore } from "@/store/authStore";
import type { AuthUser } from "@/types/api";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

const rowClassName =
  "flex w-full cursor-pointer items-center justify-between gap-3 rounded-none border-t border-border px-4 py-3.5 text-sm font-medium outline-none hover:bg-accent focus-visible:bg-accent";

type ProfileMenuProps = {
  user: AuthUser;
  isLoggingOut: boolean;
  onLogout: () => void;
};

export function ProfileMenu({
  user,
  isLoggingOut,
  onLogout,
}: ProfileMenuProps) {
  const [open, setOpen] = useState(false);
  const t = useTranslations("AppNav");
  const tSettings = useTranslations("Settings");
  const tNav = useTranslations("Nav");
  const storeUser = useAuthStore((state) => state.user);
  const resolvedUser = storeUser ?? user;
  const displayName = resolveUserDisplayName(resolvedUser);
  const fullName = resolvedUser.name?.trim();
  const username = resolvedUser.username?.trim();
  const { pickFile, isUpdatingAvatar, error } = useProfileAvatarUpload();

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        className="ml-1 inline-flex shrink-0 cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        aria-label={displayName}
        data-btn-motion="off"
      >
        <ProfileAvatar
          name={resolvedUser.name}
          email={resolvedUser.email}
          avatarUrl={resolvedUser.avatarUrl}
          className="size-9"
          fallbackClassName="text-[0.65rem]"
        />
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={14}
        aria-label={displayName}
        className="max-h-(--available-height) w-80 max-w-[calc(100vw-2rem)] gap-0 overflow-y-auto rounded-2xl border border-border p-0 text-foreground shadow-2xl ring-0"
        style={{
          backgroundColor: "var(--background, #ffffff)",
          backgroundImage: "linear-gradient(var(--sidebar), var(--sidebar))",
        }}
      >
        <Button
          variant="unstyled"
          type="button"
          data-btn-motion="off"
          className="absolute top-2 right-2 size-8 cursor-pointer items-center justify-center rounded-lg text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
          aria-label={tNav("closeMenu")}
          onClick={() => setOpen(false)}
        >
          <X className="size-4" aria-hidden />
        </Button>
        <div className="flex min-w-0 shrink-0 items-center gap-3 py-4 pr-12 pl-4">
          <ProfileAvatar
            name={resolvedUser.name}
            email={resolvedUser.email}
            avatarUrl={resolvedUser.avatarUrl}
            className="size-14"
            fallbackClassName="text-sm"
            editable
            uploading={isUpdatingAvatar}
            onPickFile={pickFile}
            label={tSettings("profilePhotoChange")}
          />
          <div className="flex min-w-0 flex-col gap-1">
            <p className="truncate text-base leading-5 font-semibold">
              {fullName || displayName}
            </p>
            {fullName && username ? (
              <p className="truncate text-sm leading-4 font-medium text-foreground/80">
                {username}
              </p>
            ) : null}
            <p className="truncate text-[13px] leading-4 text-muted-foreground">
              {resolvedUser.email}
            </p>
          </div>
        </div>
        {error ? (
          <p className="px-4 pb-3 text-xs text-destructive" role="alert">
            {error}
          </p>
        ) : null}
        <ProfileSpeechSettings />
        <Link
          href="/settings"
          className={rowClassName}
          onClick={() => setOpen(false)}
        >
          {<BoldMessageText text={tSettings("title")} />}
          <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
        </Link>
        <Button
          variant="unstyled"
          type="button"
          data-btn-motion="off"
          className={rowClassName}
          disabled={isLoggingOut}
          onClick={onLogout}
        >
          {<BoldMessageText text={t("logoutTooltip")} />}
          <LogOut className="size-4 text-muted-foreground" aria-hidden />
        </Button>
      </PopoverContent>
    </Popover>
  );
}
