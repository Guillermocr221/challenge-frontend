import { create } from "zustand";
import * as authService from "@/services/auth";
import type { APIError } from "@/types/api";
import type { User } from "@/types/domain";
import type { LoginForm, PersonalDataFormValues } from "@/utils/validation";
import { toApiError } from "@/utils/apiError";

type SessionStatus = "idle" | "loading";

interface SessionState {
  user: User | null;
  token: string | null;
  status: SessionStatus;
  /** Último error del servicio, para pintarlo en el ErrorSheet global. */
  error: APIError | null;
  isAuthenticated: () => boolean;
  signIn: (credentials: LoginForm) => Promise<boolean>;
  /** Registra los datos personales. Devuelve el APIError si el servicio falla. */
  signUp: (values: PersonalDataFormValues) => Promise<APIError | null>;
  signOut: () => Promise<void>;
  clearError: () => void;
}

export const useSessionStore = create<SessionState>((set, get) => ({
  user: null,
  token: null,
  status: "idle",
  error: null,

  isAuthenticated: () => get().token !== null,

  signIn: async (credentials) => {
    set({ status: "loading", error: null });
    try {
      const { token, user } = await authService.login(credentials);
      set({ token, user, status: "idle", error: null });
      return true;
    } catch (error) {
      set({ status: "idle", error: toApiError(error) });
      return false;
    }
  },

  signUp: async (values) => {
    set({ status: "loading" });
    try {
      const { token, user } = await authService.register(values, get().user?.email);
      set({ token, user, status: "idle", error: null });
      return null;
    } catch (error) {
      const apiError = toApiError(error);
      set({ status: "idle" });
      return apiError;
    }
  },

  signOut: async () => {
    set({ status: "loading" });
    try {
      await authService.logout();
    } finally {
      set({ user: null, token: null, status: "idle", error: null });
    }
  },

  clearError: () => set({ error: null }),
}));
