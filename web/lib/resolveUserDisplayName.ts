type DisplayNameUser = {
  username?: string | null;
  name?: string | null;
  email: string;
};

export function resolveUserDisplayName(user: DisplayNameUser): string {
  const username = user.username?.trim();
  if (username) {
    return username;
  }

  const name = user.name?.trim();
  if (name) {
    return name;
  }

  const local = user.email.split("@")[0];
  return local || user.email;
}
