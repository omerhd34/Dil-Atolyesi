import { z } from "zod";
import {
  isEmailLoginIdentifier,
  LOGIN_USERNAME_PATTERN,
  normalizeLoginIdentifier,
} from "@/lib/loginIdentifier";

export function createLoginSchema(messages: {
  identifierRequired: string;
  emailInvalid: string;
  usernameInvalid: string;
  passwordRequired: string;
}) {
  return z.object({
    identifier: z
      .string()
      .trim()
      .min(1, messages.identifierRequired)
      .superRefine((value, ctx) => {
        if (isEmailLoginIdentifier(value)) {
          const parsed = z
            .string()
            .trim()
            .toLowerCase()
            .pipe(z.email(messages.emailInvalid))
            .safeParse(value);
          if (!parsed.success) {
            ctx.addIssue({
              code: "custom",
              message: messages.emailInvalid,
            });
          }
          return;
        }

        if (!LOGIN_USERNAME_PATTERN.test(value)) {
          ctx.addIssue({
            code: "custom",
            message: messages.usernameInvalid,
          });
        }
      })
      .transform(normalizeLoginIdentifier),
    password: z.string().min(1, messages.passwordRequired),
  });
}

export function createRegisterSchema(messages: {
  emailRequired: string;
  emailInvalid: string;
  passwordRequired: string;
  passwordMin: string;
}) {
  return z.object({
    name: z.string().trim().max(100).optional().or(z.literal("")),
    email: z
      .string()
      .trim()
      .min(1, messages.emailRequired)
      .toLowerCase()
      .pipe(z.email(messages.emailInvalid)),
    password: z
      .string()
      .min(1, messages.passwordRequired)
      .min(8, messages.passwordMin),
  });
}

export type LoginFormValues = z.infer<ReturnType<typeof createLoginSchema>>;
export type RegisterFormValues = z.infer<
  ReturnType<typeof createRegisterSchema>
>;
