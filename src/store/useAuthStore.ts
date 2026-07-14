import { create } from "zustand";
import { supabase } from "../lib/supabase/client";

interface IUser {
  id: string;
  name: string;
  email: string;
  username: string;
  profileImage?: string;
  onboardingCompleted?: string;
}

type AuthState = {
  user: IUser | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
};

export const useAuthStore = create<AuthState>(() => ({
  user: null,

  signIn: async (email, password) => {},

  signUp: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({ email, password });

    if (error) throw Error(error.message);

    if (data.user) {
      console.log(data.user);
    }
  },
}));
