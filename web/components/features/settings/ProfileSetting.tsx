"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { ImagePlus, Loader2, Save, Trash2, UserRound } from "lucide-react";
import { ProfileAvatar } from "@/components/features/profile/ProfileAvatar";
import { PhoneField } from "@/components/features/settings/PhoneField";
import { SettingsSection } from "@/components/features/settings/SettingsSection";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { toast } from "@/components/ui/toast";
import {
  getPhoneCountryByIso,
  isValidNationalNumber,
  joinPhoneNumber,
  splitPhoneNumber,
} from "@/lib/phoneCountryCodes";
import { ApiClientError } from "@/lib/apiClient";
import { resizeImageFileToDataUrl } from "@/lib/resizeImageToDataUrl";
import { joinDisplayName, splitDisplayName } from "@/lib/splitDisplayName";
import { useAuthStore } from "@/store/authStore";

import {
  LOGIN_USERNAME_PATTERN,
  USERNAME_MAX_LENGTH,
} from "@/lib/loginIdentifier";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type FieldErrors = {
  name?: string;
  username?: string;
  phone?: string;
};

const PHOTO_SPECS = ["256×256 px", "JPEG", "PNG", "WebP"];

type PendingAvatar =
  | { type: "unchanged" }
  | { type: "upload"; dataUrl: string }
  | { type: "remove" };

export function ProfileSetting() {
  const t = useTranslations("Settings");
  const user = useAuthStore((state) => state.user);
  const updateProfile = useAuthStore((state) => state.updateProfile);
  const uploadAvatar = useAuthStore((state) => state.uploadAvatar);
  const removeAvatar = useAuthStore((state) => state.removeAvatar);
  const isUpdatingProfile = useAuthStore((state) => state.isUpdatingProfile);
  const isUpdatingAvatar = useAuthStore((state) => state.isUpdatingAvatar);

  const initialPhone = splitPhoneNumber(user?.phone);
  const [fullName, setFullName] = useState(
    joinDisplayName(splitDisplayName(user?.name)),
  );
  const [username, setUsername] = useState(user?.username ?? "");
  const [phoneCountryIso, setPhoneCountryIso] = useState(initialPhone.iso);
  const [phoneNational, setPhoneNational] = useState(
    initialPhone.nationalNumber,
  );
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [profileError, setProfileError] = useState<string | null>(null);
  const [avatarError, setAvatarError] = useState<string | null>(null);
  const [pendingAvatar, setPendingAvatar] = useState<PendingAvatar>({
    type: "unchanged",
  });
  const [isPreparingAvatar, setIsPreparingAvatar] = useState(false);

  useEffect(() => {
    const nextPhone = splitPhoneNumber(user?.phone);
    setFullName(joinDisplayName(splitDisplayName(user?.name)));
    setUsername(user?.username ?? "");
    setPhoneCountryIso(nextPhone.iso);
    setPhoneNational(nextPhone.nationalNumber);
  }, [user?.name, user?.phone, user?.username]);

  if (!user) {
    return null;
  }

  const isSaving = isUpdatingProfile || isUpdatingAvatar || isPreparingAvatar;
  const previewSrc =
    pendingAvatar.type === "upload"
      ? pendingAvatar.dataUrl
      : pendingAvatar.type === "remove"
        ? null
        : undefined;
  const canRemovePhoto =
    pendingAvatar.type === "upload" ||
    (pendingAvatar.type !== "remove" && Boolean(user.avatarUrl));

  function validate(): FieldErrors {
    const errors: FieldErrors = {};
    const { firstName, lastName } = splitDisplayName(fullName.trim());
    const trimmedUsername = username.trim();
    const trimmedNational = phoneNational.trim();

    if (!firstName || !lastName) {
      errors.name = t("profileFullNameRequired");
    }

    if (
      trimmedUsername.length > 0 &&
      !LOGIN_USERNAME_PATTERN.test(trimmedUsername)
    ) {
      errors.username = t("profileUsernameInvalid");
    }

    if (trimmedNational && !isValidNationalNumber(trimmedNational)) {
      errors.phone = t("profilePhoneInvalid");
    }

    return errors;
  }

  async function handlePickFile(file: File) {
    setAvatarError(null);
    setIsPreparingAvatar(true);
    try {
      const dataUrl = await resizeImageFileToDataUrl(file);
      setPendingAvatar({ type: "upload", dataUrl });
    } catch {
      setAvatarError(t("profilePhotoInvalid"));
    } finally {
      setIsPreparingAvatar(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user) {
      return;
    }

    setProfileError(null);
    setAvatarError(null);

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    const splitName = splitDisplayName(fullName.trim());
    const nextFirstName = splitName.firstName;
    const nextLastName = splitName.lastName;
    const nextUsername = username.trim();
    const dialCode =
      getPhoneCountryByIso(phoneCountryIso)?.dialCode ?? initialPhone.dialCode;
    const nextPhone = joinPhoneNumber(dialCode, phoneNational) ?? "";
    const currentName = splitDisplayName(user.name);
    const currentUsername = user.username?.trim() ?? "";
    const nameChanged =
      nextFirstName !== currentName.firstName ||
      nextLastName !== currentName.lastName;
    const usernameChanged = nextUsername !== currentUsername;
    const phoneChanged = nextPhone !== (user.phone ?? "");
    const avatarChanged = pendingAvatar.type !== "unchanged";

    if (!nameChanged && !usernameChanged && !phoneChanged && !avatarChanged) {
      setFieldErrors({});
      return;
    }

    try {
      if (nameChanged || usernameChanged || phoneChanged) {
        await updateProfile({
          firstName: nextFirstName,
          lastName: nextLastName,
          username: nextUsername,
          phone: nextPhone,
        });
      }

      if (pendingAvatar.type === "upload") {
        await uploadAvatar(pendingAvatar.dataUrl);
      } else if (pendingAvatar.type === "remove") {
        await removeAvatar();
      }

      setPendingAvatar({ type: "unchanged" });
      setFieldErrors({});
      toast.add({
        id: "profile-update-success",
        type: "success",
        title: t("profileUpdateSuccess"),
      });
    } catch (error) {
      if (error instanceof ApiClientError && error.code === "USERNAME_TAKEN") {
        setFieldErrors((prev) => ({
          ...prev,
          username: t("profileUsernameTaken"),
        }));
        return;
      }
      setProfileError(t("profileUpdateError"));
    }
  }

  return (
    <SettingsSection
      id="profil"
      titleId="settings-profile"
      title={t("profile")}
      description={<p>{<BoldMessageText text={t("profileHint")} />}</p>}
      icon={<UserRound className="size-5" aria-hidden />}
    >
      <form
        className="@container flex min-w-0 flex-col gap-4"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="flex flex-col gap-4">
          <div className="grid min-w-0 grid-cols-1 items-start gap-4 @lg:grid-cols-2">
            <Input
              name="fullName"
              type="text"
              autoComplete="name"
              label={t("profileFullName")}
              value={fullName}
              disabled={isSaving}
              error={fieldErrors.name}
              onChange={(event) => {
                setFullName(event.target.value);
              }}
            />
            <Input
              name="username"
              type="text"
              autoComplete="username"
              spellCheck={false}
              maxLength={USERNAME_MAX_LENGTH}
              label={t("profileUsername")}
              value={username}
              disabled={isSaving}
              error={fieldErrors.username}
              onChange={(event) => {
                setUsername(event.target.value);
              }}
            />
          </div>
          <div className="grid min-w-0 grid-cols-1 items-start gap-4 @lg:grid-cols-2">
            <Input
              name="email"
              type="email"
              autoComplete="email"
              label={t("profileEmail")}
              value={user.email}
              readOnly
              disabled
            />
            <PhoneField
              countryIso={phoneCountryIso}
              nationalNumber={phoneNational}
              disabled={isSaving}
              error={fieldErrors.phone}
              onCountryIsoChange={setPhoneCountryIso}
              onNationalNumberChange={setPhoneNational}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-brand-200/80 bg-surface-muted/60 p-4 sm:p-5 dark:border-brand-700/70 dark:bg-brand-950/40">
          <div className="flex flex-wrap items-center gap-4 @lg:gap-5">
            <ProfileAvatar
              name={user.name}
              email={user.email}
              avatarUrl={user.avatarUrl}
              previewSrc={previewSrc}
              shape="rounded"
              className="aspect-square size-24 shrink-0 shadow-md ring-2 ring-white/80 sm:size-28 dark:ring-white/15"
              fallbackClassName="text-lg"
              editable
              uploading={isSaving}
              onPickFile={handlePickFile}
              label={t("profilePhotoChange")}
            />

            <div className="flex min-w-fit flex-wrap items-center gap-2">
              <div className="inline-grid grid-cols-[1fr] gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-9 w-full bg-background"
                  disabled={isSaving}
                  onClick={() => {
                    const input = document.createElement("input");
                    input.type = "file";
                    input.accept = "image/jpeg,image/png,image/webp,image/*";
                    input.onchange = () => {
                      const file = input.files?.[0];
                      if (file) {
                        void handlePickFile(file);
                      }
                    };
                    input.click();
                  }}
                >
                  <ImagePlus aria-hidden />
                  {<BoldMessageText text={t("profilePhotoChange")} />}
                </Button>
                {canRemovePhoto ? (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-9 w-full bg-background text-destructive hover:bg-destructive/10 hover:text-destructive dark:hover:text-destructive"
                    disabled={isSaving}
                    onClick={() => {
                      setAvatarError(null);
                      setPendingAvatar({ type: "remove" });
                    }}
                  >
                    <Trash2 className="size-3.5" aria-hidden />
                    {<BoldMessageText text={t("profilePhotoRemove")} />}
                  </Button>
                ) : null}
              </div>
            </div>

            <div className="flex min-w-48 flex-1 flex-col gap-2">
              <p className="text-sm font-medium text-brand-950 dark:text-brand-100">
                {<BoldMessageText text={t("profilePhotoSpec")} />}
              </p>
              <ul className="grid w-fit grid-cols-2 gap-1.5">
                {PHOTO_SPECS.map((spec) => (
                  <li
                    key={spec}
                    className="rounded-full bg-sky-500/10 px-2.5 py-0.5 text-center text-xs font-medium text-sky-800 tabular-nums dark:bg-sky-400/15 dark:text-sky-200"
                  >
                    {spec}
                  </li>
                ))}
              </ul>
            </div>

            {avatarError ? (
              <p
                className="basis-full text-xs text-red-600 dark:text-red-400"
                role="alert"
              >
                {avatarError}
              </p>
            ) : null}
          </div>
        </div>

        {profileError ? (
          <p className="text-sm text-destructive" role="alert">
            {profileError}
          </p>
        ) : null}

        <Button
          type="submit"
          disabled={isSaving}
          className="h-10 w-full sm:w-auto"
        >
          {isSaving ? (
            <Loader2 className="size-4 animate-spin text-current" aria-hidden />
          ) : (
            <Save className="size-4 text-current" aria-hidden />
          )}
          {isSaving ? t("profileUpdateSubmitting") : t("profileUpdateSubmit")}
        </Button>
      </form>
    </SettingsSection>
  );
}
