import { z } from "zod";
import {
  isEmailLoginIdentifier,
  LOGIN_USERNAME_PATTERN,
  normalizeLoginIdentifier,
  USERNAME_MAX_LENGTH,
  USERNAME_MIN_LENGTH,
} from "@/lib/loginIdentifier";

const normalizedEmailSchema = z.string().trim().toLowerCase().pipe(z.email());

const loginIdentifierSchema = z
  .string()
  .trim()
  .min(1)
  .max(255)
  .superRefine((value, ctx) => {
    if (isEmailLoginIdentifier(value)) {
      const parsed = normalizedEmailSchema.safeParse(value);
      if (!parsed.success) {
        ctx.addIssue({
          code: "custom",
          message: "Invalid email",
        });
      }
      return;
    }

    if (!LOGIN_USERNAME_PATTERN.test(value)) {
      ctx.addIssue({
        code: "custom",
        message: "Invalid username",
      });
    }
  })
  .transform(normalizeLoginIdentifier);

export const registerSchema = z.object({
  email: normalizedEmailSchema,
  password: z.string().min(8).max(128),
  name: z.string().trim().min(1).max(100).optional(),
});

export const loginSchema = z.object({
  identifier: loginIdentifierSchema,
  password: z.string().min(1).max(128),
});

export const refreshSchema = z.object({
  refreshToken: z.string().min(1).optional(),
});

export const verifyEmailSchema = z.object({
  token: z.string().min(1),
});

export const updateAvatarSchema = z.object({
  dataUrl: z
    .string()
    .min(32)
    .max(600_000)
    .regex(/^data:image\/(jpeg|png|webp);base64,/),
});

export const setPasswordSchema = z.object({
  newPassword: z.string().min(8).max(128),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1).max(128),
    newPassword: z.string().min(8).max(128),
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    path: ["newPassword"],
    message: "New password must be different from current password",
  });

const profileUsernameSchema = z
  .string()
  .trim()
  .transform((value) => (value === "" ? null : value))
  .pipe(
    z.union([
      z.null(),
      z
        .string()
        .min(USERNAME_MIN_LENGTH)
        .max(USERNAME_MAX_LENGTH)
        .regex(LOGIN_USERNAME_PATTERN),
    ]),
  );

export const updateProfileSchema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z
    .string()
    .trim()
    .min(1)
    .max(50)
    .regex(/^\S+$/, "Last name must be a single word"),
  username: profileUsernameSchema,
  phone: z
    .string()
    .trim()
    .max(32)
    .regex(/^$|^[+][\d]{1,4}\s[\d\s()-]{6,20}$/, "Invalid phone number")
    .optional(),
});

export const forgotPasswordSchema = z.object({
  email: normalizedEmailSchema,
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1),
  newPassword: z.string().min(8).max(128),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type RefreshInput = z.infer<typeof refreshSchema>;
export type VerifyEmailInput = z.infer<typeof verifyEmailSchema>;
export type UpdateAvatarInput = z.infer<typeof updateAvatarSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
