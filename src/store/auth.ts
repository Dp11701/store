import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@/types';

interface AuthStore {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  signup: (name: string, email: string, password: string) => Promise<void>;
  setUser: (user: User) => void;
}

// Mock user for development
const MOCK_USER: User = {
  id: 'user-001',
  name: 'Phương Linh',
  email: 'phuong.linh@example.com',
  phone: '0901234567',
  memberSince: new Date('2023-01-15'),
  tier: 'platinum',
  points: 8640,
  addresses: [
    {
      id: 'addr-1',
      name: 'Nhà riêng',
      phone: '0901234567',
      street: '123 Nguyễn Văn A',
      ward: 'Phường Bến Nghé',
      district: 'Quận 1',
      province: 'TP Hồ Chí Minh',
      isDefault: true,
    },
  ],
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      isAuthenticated: false,
      login: async (email: string, password: string) => {
        set({ isLoading: true });
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        // Mock login - just accept any email/password combo
        if (email && password) {
          set({
            user: { ...MOCK_USER, email },
            isAuthenticated: true,
            isLoading: false,
          });
        } else {
          set({ isLoading: false });
          throw new Error('Invalid credentials');
        }
      },
      logout: () =>
        set({
          user: null,
          isAuthenticated: false,
        }),
      signup: async (name: string, email: string, password: string) => {
        set({ isLoading: true });
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        if (name && email && password) {
          set({
            user: {
              ...MOCK_USER,
              name,
              email,
              memberSince: new Date(),
              tier: 'silver',
              points: 0,
            },
            isAuthenticated: true,
            isLoading: false,
          });
        } else {
          set({ isLoading: false });
          throw new Error('Invalid signup data');
        }
      },
      setUser: (user) => set({ user, isAuthenticated: true }),
    }),
    {
      name: 'auth-storage',
    }
  )
);
