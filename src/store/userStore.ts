import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserState {
  id: string | null;
  userName: string | null;
  email: string | null;
  profileImg: string | null;
  bio: string | null;
  followerCount: number | null;
  followingCount: number | null;
  isLoggedIn: boolean;
  error: string | null;

  // Actions
  setUser: (userData: Partial<UserState>) => void;
  updateProfileImg: (profileImg: string) => void;
  clearUser: () => void;
}

const initialState = {
  id: null,
  userName: null,
  email: null,
  profileImg: null,
  bio: null,
  followerCount: null,
  followingCount: null,
  isLoggedIn: false,
  error: null,
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      ...initialState,

      setUser: (userData) =>
        set({
          ...userData,
          isLoggedIn: !!userData.id,
          error: null,
        }),

      updateProfileImg: (profileImg) => set({ profileImg }),

      clearUser: () => set(initialState),
    }),
    {
      name: "user-storage",
      partialize: (state) => ({
        id: state.id,
        userName: state.userName,
        email: state.email,
        profileImg: state.profileImg,
        bio: state.bio,
        followerCount: state.followerCount,
        followingCount: state.followingCount,
        isLoggedIn: state.isLoggedIn,
      }),
    }
  )
);
