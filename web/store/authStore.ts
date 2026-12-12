/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { create } from "zustand";
import { apiRequest, setAccessTokenRefresher } from "@/lib/apiClient";
import { prefetchWorkshopDashboardData } from "@/lib/prefetchWorkshopDashboard";
import { clearSessionHint, writeSessionHint } from "@/lib/sessionHint";
import type {
  AuthPayload,
  AuthUser,
  ChangePasswordBody,
  ChangePasswordPayload,
  DeleteAccountPayload,
  LoginBody,
  RegisterBody,
  RegisterPayload,
  SetPasswordBody,
  SetPasswordPayload,
  UpdateAvatarPayload,
  UpdateProfileBody,
  UpdateProfilePayload,
  VerifyEmailBody,
} from "@/types/api";

export type AuthStatus = "unknown" | "authenticated" | "anonymous";

type AuthState = {
  [x: string]: any;
  user: AuthUser | null;
  accessToken: string | null;
  status: AuthStatus;
  isLoggingIn: boolean;
  isRegistering: boolean;
  isVerifyingEmail: boolean;
  isRefreshing: boolean;
  isLoggingOut: boolean;
  isChangingPassword: boolean;
  isUpdatingAvatar: boolean;
  isUpdatingProfile: boolean;
  isDeletingAccount: boolean;
  setCredentials: (payload: { user: AuthUser; accessToken: string }) => void;
  clearCredentials: () => void;
  setAnonymous: () => void;
  setUser: (user: AuthUser) => void;
  login: (body: LoginBody) => Promise<AuthPayload>;
  register: (body: RegisterBody) => Promise<RegisterPayload>;
  verifyEmail: (body: VerifyEmailBody) => Promise<AuthPayload>;
  refresh: () => Promise<AuthPayload>;
  changePassword: (body: ChangePasswordBody) => Promise<ChangePasswordPayload>;
  setPassword: (body: SetPasswordBody) => Promise<SetPasswordPayload>;
  updateProfile: (body: UpdateProfileBody) => Promise<AuthUser>;
  logout: () => Promise<void>;
  deleteAccount: () => Promise<DeleteAccountPayload>;
  uploadAvatar: (dataUrl: string) => Promise<AuthUser>;
  removeAvatar: () => Promise<AuthUser>;
};

let refreshInFlight: Promise<AuthPayload> | null = null;

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  accessToken: null,
  status: "unknown",
  isLoggingIn: false,
  isRegistering: false,
  isVerifyingEmail: false,
  isRefreshing: false,
  isLoggingOut: false,
  isChangingPassword: false,
  isSettingPassword: false,
  isUpdatingAvatar: false,
  isUpdatingProfile: false,
  isDeletingAccount: false,

  setCredentials: ({ user, accessToken }) => {
    set({
      user,
      accessToken,
      status: "authenticated",
    });
    writeSessionHint({
      id: user.id,
      email: user.email,
      name: user.name,
      username: user.username,
    });
    prefetchWorkshopDashboardData();
  },

  clearCredentials: () => {
    clearSessionHint();
    set({
      user: null,
      accessToken: null,
      status: "anonymous",
    });
  },

  setAnonymous: () => {
    set({
      user: null,
      accessToken: null,
      status: "anonymous",
    });
  },

  setUser: (user) => {
    set({ user });
  },

  login: async (body) => {
    set({ isLoggingIn: true });
    try {
      const data = await apiRequest<AuthPayload>("/auth/login", {
        method: "POST",
        body,
      });
      get().setCredentials({
        user: data.user,
        accessToken: data.accessToken,
      });
      return data;
    } finally {
      set({ isLoggingIn: false });
    }
  },

  register: async (body) => {
    set({ isRegistering: true });
    try {
      return await apiRequest<RegisterPayload>("/auth/register", {
        method: "POST",
        body,
      });
    } finally {
      set({ isRegistering: false });
    }
  },

  verifyEmail: async (body) => {
    set({ isVerifyingEmail: true });
    try {
      const data = await apiRequest<AuthPayload>("/auth/verify-email", {
        method: "POST",
        body,
      });
      get().setCredentials({
        user: data.user,
        accessToken: data.accessToken,
      });
      return data;
    } finally {
      set({ isVerifyingEmail: false });
    }
  },

  refresh: () => {
    if (refreshInFlight) {
      return refreshInFlight;
    }

    set({ isRefreshing: true });
    const pending = apiRequest<AuthPayload>("/auth/refresh", {
      method: "POST",
      body: {},
    })
      .then((data) => {
        get().setCredentials({
          user: data.user,
          accessToken: data.accessToken,
        });
        return data;
      })
      .finally(() => {
        refreshInFlight = null;
        set({ isRefreshing: false });
      });

    refreshInFlight = pending;
    return pending;
  },

  changePassword: async (body) => {
    set({ isChangingPassword: true });
    try {
      return await apiRequest<ChangePasswordPayload>("/auth/me/password", {
        method: "POST",
        body,
        accessToken: get().accessToken,
      });
    } finally {
      set({ isChangingPassword: false });
    }
  },

  setPassword: async (body) => {
    set({ isSettingPassword: true });
    try {
      const data = await apiRequest<SetPasswordPayload>(
        "/auth/me/password/set",
        {
          method: "POST",
          body,
          accessToken: get().accessToken,
        },
      );
      const current = get().user;
      if (current) {
        set({ user: { ...current, hasPassword: true } });
      }
      return data;
    } finally {
      set({ isSettingPassword: false });
    }
  },

  updateProfile: async (body) => {
    set({ isUpdatingProfile: true });
    try {
      const data = await apiRequest<UpdateProfilePayload>("/auth/me", {
        method: "PATCH",
        body,
        accessToken: get().accessToken,
      });
      set({ user: data.user });
      writeSessionHint({
        id: data.user.id,
        email: data.user.email,
        name: data.user.name,
        username: data.user.username,
      });
      return data.user;
    } finally {
      set({ isUpdatingProfile: false });
    }
  },

  logout: async () => {
    set({ isLoggingOut: true });
    try {
      await apiRequest<{ message: string }>("/auth/logout", {
        method: "POST",
        body: {},
        accessToken: get().accessToken,
      });
    } catch {
    } finally {
      get().clearCredentials();
      set({ isLoggingOut: false });
    }
  },

  uploadAvatar: async (dataUrl) => {
    set({ isUpdatingAvatar: true });
    try {
      const data = await apiRequest<UpdateAvatarPayload>("/auth/me/avatar", {
        method: "PUT",
        body: { dataUrl },
        accessToken: get().accessToken,
      });
      set({ user: data.user });
      return data.user;
    } finally {
      set({ isUpdatingAvatar: false });
    }
  },

  removeAvatar: async () => {
    set({ isUpdatingAvatar: true });
    try {
      const data = await apiRequest<UpdateAvatarPayload>("/auth/me/avatar", {
        method: "DELETE",
        accessToken: get().accessToken,
      });
      set({ user: data.user });
      return data.user;
    } finally {
      set({ isUpdatingAvatar: false });
    }
  },

  deleteAccount: async () => {
    set({ isDeletingAccount: true });
    try {
      const data = await apiRequest<DeleteAccountPayload>("/auth/me", {
        method: "DELETE",
        accessToken: get().accessToken,
      });
      get().clearCredentials();
      return data;
    } finally {
      set({ isDeletingAccount: false });
    }
  },
}));

setAccessTokenRefresher(async () => {
  const accessTokenBefore = useAuthStore.getState().accessToken;
  try {
    const data = await useAuthStore.getState().refresh();
    return data.accessToken;
  } catch {
    const accessTokenAfter = useAuthStore.getState().accessToken;
    if (accessTokenAfter && accessTokenAfter !== accessTokenBefore) {
      return accessTokenAfter;
    }
    useAuthStore.getState().setAnonymous();
    return null;
  }
});
