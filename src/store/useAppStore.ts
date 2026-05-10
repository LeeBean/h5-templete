import { create } from 'zustand';

interface AppState {
  token: string | null;
  userInfo: any | null;
  unreadCount: number;
  setToken: (token: string | null) => void;
  setUserInfo: (info: any) => void;
  setUnreadCount: (count: number) => void;
}

export const useAppStore = create<AppState>((set) => ({
  token: null,
  userInfo: null,
  unreadCount: 0,
  setToken: (token) => set({ token }),
  setUserInfo: (userInfo) => set({ userInfo }),
  setUnreadCount: (unreadCount) => set({ unreadCount }),
}));
