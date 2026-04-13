"use client";

import { create } from "zustand";
import { DashboardOverview, Post, SocialAccount, User } from "@/types";

interface AppState {
  token: string | null;
  user: User | null;
  overview: DashboardOverview | null;
  posts: Post[];
  accounts: SocialAccount[];
  setToken: (token: string | null) => void;
  setUser: (user: User | null) => void;
  setOverview: (overview: DashboardOverview) => void;
  setPosts: (posts: Post[]) => void;
  setAccounts: (accounts: SocialAccount[]) => void;
}

export const useAppStore = create<AppState>((set) => ({
  token: null,
  user: null,
  overview: null,
  posts: [],
  accounts: [],
  setToken: (token) => {
    if (typeof window !== "undefined") {
      if (token) {
        window.localStorage.setItem("threate-token", token);
      } else {
        window.localStorage.removeItem("threate-token");
      }
    }
    set({ token });
  },
  setUser: (user) => set({ user }),
  setOverview: (overview) => set({ overview }),
  setPosts: (posts) => set({ posts }),
  setAccounts: (accounts) => set({ accounts })
}));
