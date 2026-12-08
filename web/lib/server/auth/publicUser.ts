export const publicUserSelect = {
  id: true,
  email: true,
  name: true,
  username: true,
  phone: true,
  emailVerifiedAt: true,
  createdAt: true,
  updatedAt: true,
  avatarMimeType: true,
  passwordHash: true,
} as const;

export function buildPublicAvatarUrl(
  userId: string,
  updatedAt: Date,
  avatarMimeType: string | null,
): string | null {
  if (!avatarMimeType) {
    return null;
  }
  return `/users/${userId}/avatar?v=${updatedAt.getTime()}`;
}

export type PublicAuthUser = {
  id: string;
  email: string;
  name: string | null;
  username: string | null;
  phone: string | null;
  emailVerifiedAt: string | null;
  createdAt: string;
  avatarUrl: string | null;
  hasPassword: boolean;
};

export function toPublicUser(user: {
  id: string;
  email: string;
  name: string | null;
  username: string | null;
  phone: string | null;
  emailVerifiedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  avatarMimeType: string | null;
  passwordHash: string | null;
}): PublicAuthUser {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    username: user.username,
    phone: user.phone,
    emailVerifiedAt: user.emailVerifiedAt?.toISOString() ?? null,
    createdAt: user.createdAt.toISOString(),
    avatarUrl: buildPublicAvatarUrl(
      user.id,
      user.updatedAt,
      user.avatarMimeType,
    ),
    hasPassword: user.passwordHash !== null,
  };
}
