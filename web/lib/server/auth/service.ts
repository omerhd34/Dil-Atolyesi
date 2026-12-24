import { createHash, randomBytes } from "node:crypto";
import { getPathname } from "@/i18n/navigation";
import { AppError } from "@/lib/server/AppError";
import {
  getRefreshTokenExpiryDate,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "@/lib/server/jwt";
import {
  buildPasswordResetEmail,
  buildVerificationEmail,
  sendMail,
} from "@/lib/server/mail";
import { getServerEnv } from "@/lib/server/env";
import { hashPassword, verifyPassword } from "@/lib/server/password";
import { Prisma } from "@prisma/client";
import { getPrisma } from "@/lib/server/prisma";
import { publicUserSelect, toPublicUser } from "@/lib/server/auth/publicUser";
import type { GoogleUserProfile } from "@/lib/server/auth/google";
import { isEmailLoginIdentifier } from "@/lib/loginIdentifier";
import type {
  ChangePasswordInput,
  ForgotPasswordInput,
  LoginInput,
  RegisterInput,
  ResetPasswordInput,
  UpdateProfileInput,
  VerifyEmailInput,
} from "@/validators/auth.schema";
import { getRequestLocale } from "@/lib/server/requestLocale";
import { serverT } from "@/lib/server/serverMessages";

const VERIFICATION_TOKEN_TTL_MS = 24 * 60 * 60 * 1000;
const PASSWORD_RESET_TOKEN_TTL_MS = 60 * 60 * 1000;
const REFRESH_ROTATION_REPLAY_MS = 15_000;

type IssuedSession = {
  user: ReturnType<typeof toPublicUser>;
  accessToken: string;
  refreshToken: string;
};

const refreshRotationReplay = new Map<
  string,
  { session: IssuedSession; expiresAt: number }
>();
const refreshRotationInFlight = new Map<string, Promise<IssuedSession>>();

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

async function rememberUserLocale(userId: string) {
  const locale = getRequestLocale();
  try {
    await getPrisma().user.updateMany({
      where: { id: userId, NOT: { locale } },
      data: { locale },
    });
  } catch (error) {
    console.error("Failed to save user locale:", error);
  }
}

async function issueTokens(userId: string, email: string) {
  const prisma = getPrisma();
  await rememberUserLocale(userId);
  const accessToken = signAccessToken(userId, email);
  const refreshToken = signRefreshToken(userId);
  const tokenId = randomBytes(16).toString("hex");
  const storedToken = `${tokenId}.${hashToken(refreshToken)}`;

  await prisma.refreshToken.create({
    data: {
      token: storedToken,
      userId,
      expiresAt: getRefreshTokenExpiryDate(),
    },
  });

  return { accessToken, refreshToken };
}

async function createAndSendVerificationEmail(user: {
  id: string;
  email: string;
  name: string | null;
}) {
  const prisma = getPrisma();
  const env = getServerEnv();
  const rawToken = randomBytes(32).toString("hex");
  const tokenHash = hashToken(rawToken);

  await prisma.emailVerificationToken.deleteMany({
    where: { userId: user.id },
  });

  await prisma.emailVerificationToken.create({
    data: {
      tokenHash,
      userId: user.id,
      expiresAt: new Date(Date.now() + VERIFICATION_TOKEN_TTL_MS),
    },
  });

  const verifyPath = getPathname({
    href: "/verify-email",
    locale: getRequestLocale(),
  });
  const verifyUrl = `${env.APP_URL}${verifyPath}?token=${rawToken}`;
  const email = buildVerificationEmail({
    name: user.name,
    verifyUrl,
  });

  await sendMail({
    to: user.email,
    subject: email.subject,
    html: email.html,
    text: email.text,
  });
}

async function createAndSendPasswordResetEmail(user: {
  id: string;
  email: string;
  name: string | null;
}) {
  const prisma = getPrisma();
  const env = getServerEnv();
  const rawToken = randomBytes(32).toString("hex");
  const tokenHash = hashToken(rawToken);

  await prisma.passwordResetToken.deleteMany({
    where: { userId: user.id },
  });

  await prisma.passwordResetToken.create({
    data: {
      tokenHash,
      userId: user.id,
      expiresAt: new Date(Date.now() + PASSWORD_RESET_TOKEN_TTL_MS),
    },
  });

  const resetPath = getPathname({
    href: "/sifirla-sifre",
    locale: getRequestLocale(),
  });
  const resetUrl = `${env.APP_URL}${resetPath}?token=${rawToken}`;
  const email = buildPasswordResetEmail({
    name: user.name,
    resetUrl,
  });

  await sendMail({
    to: user.email,
    subject: email.subject,
    html: email.html,
    text: email.text,
  });
}

export async function registerUser(input: RegisterInput) {
  const prisma = getPrisma();
  const email = input.email.toLowerCase();
  const existing = await prisma.user.findUnique({
    where: { email },
  });

  if (existing?.googleId) {
    throw new AppError(serverT("auth.useGoogleLogin"), 409, "USE_GOOGLE_LOGIN");
  }

  if (existing?.emailVerifiedAt) {
    throw new AppError(serverT("auth.emailExists"), 409, "EMAIL_EXISTS");
  }

  const passwordHash = await hashPassword(input.password);

  const user = existing
    ? await prisma.user.update({
        where: { id: existing.id },
        data: {
          passwordHash,
          name: input.name ?? existing.name,
        },
      })
    : await prisma.user.create({
        data: {
          email,
          passwordHash,
          name: input.name,
          streak: {
            create: {},
          },
        },
      });

  try {
    await createAndSendVerificationEmail(user);
  } catch (error) {
    console.error("Failed to send verification email:", error);
    throw new AppError(
      serverT("auth.verificationEmailFailed"),
      502,
      "EMAIL_SEND_FAILED",
    );
  }

  return {
    email: user.email,
  };
}

export async function verifyEmail(input: VerifyEmailInput) {
  const prisma = getPrisma();
  const tokenHash = hashToken(input.token);
  const record = await prisma.emailVerificationToken.findUnique({
    where: { tokenHash },
    include: { user: true },
  });

  if (!record || record.expiresAt.getTime() <= Date.now()) {
    if (record) {
      await prisma.emailVerificationToken.delete({ where: { id: record.id } });
    }
    throw new AppError(
      serverT("auth.invalidVerificationToken"),
      400,
      "INVALID_VERIFICATION_TOKEN",
    );
  }

  const user = await prisma.$transaction(async (tx) => {
    const updated = await tx.user.update({
      where: { id: record.userId },
      data: {
        emailVerifiedAt: new Date(),
      },
      select: publicUserSelect,
    });

    await tx.emailVerificationToken.deleteMany({
      where: { userId: record.userId },
    });

    return updated;
  });

  const tokens = await issueTokens(user.id, user.email);

  return {
    user: toPublicUser(user),
    ...tokens,
  };
}

export async function requestPasswordReset(input: ForgotPasswordInput) {
  const prisma = getPrisma();
  const email = input.email.toLowerCase();

  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      email: true,
      name: true,
      googleId: true,
      passwordHash: true,
      emailVerifiedAt: true,
    },
  });

  if (!user || !user.emailVerifiedAt) {
    return { sent: true };
  }

  if (user.googleId && !user.passwordHash) {
    throw new AppError(serverT("auth.useGoogleLogin"), 409, "USE_GOOGLE_LOGIN");
  }

  try {
    await createAndSendPasswordResetEmail(user);
  } catch (error) {
    console.error("Failed to send password reset email:", error);
    throw new AppError(
      serverT("auth.resetEmailFailed"),
      502,
      "EMAIL_SEND_FAILED",
    );
  }

  return { sent: true };
}

export async function resetPasswordWithToken(input: ResetPasswordInput) {
  const prisma = getPrisma();
  const tokenHash = hashToken(input.token);

  const record = await prisma.passwordResetToken.findUnique({
    where: { tokenHash },
    include: { user: true },
  });

  if (!record || record.expiresAt.getTime() <= Date.now()) {
    if (record) {
      await prisma.passwordResetToken.delete({ where: { id: record.id } });
    }
    throw new AppError(
      serverT("auth.invalidResetToken"),
      400,
      "INVALID_RESET_TOKEN",
    );
  }

  const passwordHash = await hashPassword(input.newPassword);

  await prisma.$transaction(async (tx) => {
    await tx.user.update({
      where: { id: record.userId },
      data: { passwordHash },
    });

    await tx.passwordResetToken.deleteMany({
      where: { userId: record.userId },
    });

    await tx.refreshToken.deleteMany({
      where: { userId: record.userId },
    });
  });

  return { message: serverT("auth.passwordResetSuccess") };
}

export async function loginUser(input: LoginInput) {
  const prisma = getPrisma();
  const identifier = input.identifier;
  const user = await prisma.user.findFirst({
    where: isEmailLoginIdentifier(identifier)
      ? { email: identifier }
      : { username: identifier },
    select: {
      ...publicUserSelect,
      passwordHash: true,
    },
  });

  if (!user) {
    throw new AppError(
      serverT("auth.invalidCredentials"),
      401,
      "INVALID_CREDENTIALS",
    );
  }

  if (!user.passwordHash) {
    throw new AppError(serverT("auth.useGoogleLogin"), 401, "USE_GOOGLE_LOGIN");
  }

  const valid = await verifyPassword(input.password, user.passwordHash);

  if (!valid) {
    throw new AppError(
      serverT("auth.invalidCredentials"),
      401,
      "INVALID_CREDENTIALS",
    );
  }

  if (!user.emailVerifiedAt) {
    throw new AppError(
      serverT("auth.emailNotVerified"),
      403,
      "EMAIL_NOT_VERIFIED",
    );
  }

  const tokens = await issueTokens(user.id, user.email);

  return {
    user: toPublicUser(user),
    ...tokens,
  };
}

export async function loginWithGoogle(profile: GoogleUserProfile) {
  const prisma = getPrisma();
  const email = profile.email.toLowerCase();

  const existing = await prisma.user.findFirst({
    where: {
      OR: [{ googleId: profile.sub }, { email }],
    },
    select: {
      id: true,
      email: true,
      googleId: true,
      name: true,
      emailVerifiedAt: true,
    },
  });

  if (existing) {
    if (existing.googleId && existing.googleId !== profile.sub) {
      throw new AppError(
        serverT("auth.googleAccountMismatch"),
        409,
        "GOOGLE_ACCOUNT_MISMATCH",
      );
    }

    const wasUnverified = !existing.emailVerifiedAt;

    const user = await prisma.user.update({
      where: { id: existing.id },
      data: {
        googleId: existing.googleId ?? profile.sub,
        name: existing.name ?? profile.name ?? null,
        ...(existing.emailVerifiedAt ? {} : { passwordHash: null }),
        emailVerifiedAt: existing.emailVerifiedAt ?? new Date(),
        ...(wasUnverified ? { passwordHash: null } : {}),
      },
      select: publicUserSelect,
    });

    if (!existing.emailVerifiedAt) {
      await prisma.emailVerificationToken.deleteMany({
        where: { userId: existing.id },
      });
    }

    if (wasUnverified) {
      await prisma.emailVerificationToken.deleteMany({
        where: { userId: existing.id },
      });
    }

    const tokens = await issueTokens(user.id, user.email);
    return {
      user: toPublicUser(user),
      ...tokens,
    };
  }

  const user = await prisma.user.create({
    data: {
      email,
      googleId: profile.sub,
      name: profile.name ?? null,
      emailVerifiedAt: new Date(),
      streak: {
        create: {},
      },
    },
    select: publicUserSelect,
  });

  const tokens = await issueTokens(user.id, user.email);

  return {
    user: toPublicUser(user),
    ...tokens,
  };
}

export async function refreshSession(rawRefreshToken: string | undefined) {
  if (!rawRefreshToken) {
    throw new AppError(
      serverT("auth.refreshTokenRequired"),
      401,
      "UNAUTHORIZED",
    );
  }

  const consumedHash = hashToken(rawRefreshToken);
  const now = Date.now();
  const replay = refreshRotationReplay.get(consumedHash);
  if (replay && replay.expiresAt > now) {
    return replay.session;
  }
  refreshRotationReplay.delete(consumedHash);

  const inFlight = refreshRotationInFlight.get(consumedHash);
  if (inFlight) {
    return inFlight;
  }

  const rotation = rotateRefreshSession(rawRefreshToken)
    .then((session) => {
      refreshRotationReplay.set(consumedHash, {
        session,
        expiresAt: Date.now() + REFRESH_ROTATION_REPLAY_MS,
      });
      return session;
    })
    .finally(() => {
      refreshRotationInFlight.delete(consumedHash);
    });

  refreshRotationInFlight.set(consumedHash, rotation);
  return rotation;
}

async function rotateRefreshSession(
  rawRefreshToken: string,
): Promise<IssuedSession> {
  let payload;

  try {
    payload = verifyRefreshToken(rawRefreshToken);
  } catch {
    throw new AppError(
      serverT("auth.invalidRefreshToken"),
      401,
      "UNAUTHORIZED",
    );
  }

  const prisma = getPrisma();
  const hashed = hashToken(rawRefreshToken);
  const stored = await prisma.refreshToken.findFirst({
    where: {
      userId: payload.sub,
      token: {
        endsWith: hashed,
      },
      expiresAt: {
        gt: new Date(),
      },
    },
  });

  if (!stored) {
    throw new AppError(
      serverT("auth.invalidRefreshToken"),
      401,
      "UNAUTHORIZED",
    );
  }

  await prisma.refreshToken.delete({ where: { id: stored.id } });

  const user = await prisma.user.findUnique({
    where: { id: payload.sub },
    select: publicUserSelect,
  });

  if (!user || !user.emailVerifiedAt) {
    throw new AppError(serverT("common.userNotFound"), 401, "UNAUTHORIZED");
  }

  const tokens = await issueTokens(user.id, user.email);

  return {
    user: toPublicUser(user),
    ...tokens,
  };
}

export async function logoutUser(rawRefreshToken: string | undefined) {
  if (!rawRefreshToken) {
    return;
  }

  const prisma = getPrisma();
  const hashed = hashToken(rawRefreshToken);

  try {
    await prisma.refreshToken.deleteMany({
      where: {
        token: {
          endsWith: hashed,
        },
      },
    });
  } catch (error) {
    console.error("Failed to revoke refresh token during logout:", error);
  }
}

export async function getCurrentUser(userId: string) {
  const prisma = getPrisma();
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: publicUserSelect,
  });

  if (!user || !user.emailVerifiedAt) {
    throw new AppError(serverT("common.userNotFound"), 404, "NOT_FOUND");
  }

  return toPublicUser(user);
}

export async function updateProfile(userId: string, input: UpdateProfileInput) {
  const prisma = getPrisma();
  const existing = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, emailVerifiedAt: true },
  });

  if (!existing || !existing.emailVerifiedAt) {
    throw new AppError(serverT("common.userNotFound"), 404, "NOT_FOUND");
  }

  const name = `${input.firstName} ${input.lastName}`.trim();
  const phone = input.phone?.trim() ? input.phone.trim() : null;
  const username = input.username;

  try {
    const user = await prisma.user.update({
      where: { id: userId },
      data: { name, phone, username },
      select: publicUserSelect,
    });

    return toPublicUser(user);
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      const target = error.meta?.target;
      if (
        (Array.isArray(target) && target.includes("username")) ||
        target === "User_username_key"
      ) {
        throw new AppError(
          serverT("auth.usernameTaken"),
          409,
          "USERNAME_TAKEN",
        );
      }
    }
    throw error;
  }
}

export async function changePassword(
  userId: string,
  input: ChangePasswordInput,
) {
  const prisma = getPrisma();
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user || !user.emailVerifiedAt) {
    throw new AppError(serverT("common.userNotFound"), 404, "NOT_FOUND");
  }

  if (!user.passwordHash) {
    throw new AppError(serverT("auth.noPasswordSet"), 400, "NO_PASSWORD_SET");
  }

  const valid = await verifyPassword(input.currentPassword, user.passwordHash);

  if (!valid) {
    throw new AppError(
      serverT("auth.invalidCurrentPassword"),
      400,
      "INVALID_CURRENT_PASSWORD",
    );
  }

  const passwordHash = await hashPassword(input.newPassword);

  await prisma.user.update({
    where: { id: userId },
    data: { passwordHash },
  });

  return { message: serverT("auth.passwordUpdated") };
}

export async function setPassword(
  userId: string,
  input: { newPassword: string },
) {
  const prisma = getPrisma();
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, emailVerifiedAt: true, passwordHash: true },
  });

  if (!user || !user.emailVerifiedAt) {
    throw new AppError(serverT("common.userNotFound"), 404, "NOT_FOUND");
  }

  if (user.passwordHash) {
    throw new AppError(
      serverT("auth.passwordAlreadySet"),
      409,
      "PASSWORD_ALREADY_SET",
    );
  }

  const passwordHash = await hashPassword(input.newPassword);

  const result = await prisma.user.updateMany({
    where: { id: userId, passwordHash: null },
    data: { passwordHash },
  });

  if (result.count === 0) {
    throw new AppError(
      serverT("auth.passwordAlreadySet"),
      409,
      "PASSWORD_ALREADY_SET",
    );
  }
  return { message: serverT("auth.passwordSet") };
}

export async function deleteUserAccount(userId: string) {
  const prisma = getPrisma();
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, emailVerifiedAt: true },
  });

  if (!user || !user.emailVerifiedAt) {
    throw new AppError(serverT("common.userNotFound"), 404, "NOT_FOUND");
  }

  await prisma.user.delete({
    where: { id: userId },
  });

  return { message: serverT("auth.accountDeleted") };
}
