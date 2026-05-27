import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { WishlistItem, Product } from '@/types';

interface WishlistStore {
  items: WishlistItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  hasItem: (productId: string) => boolean;
  getTotalItems: () => number;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product) =>
        set((state) => {
          if (state.items.some((item) => item.product.id === product.id)) {
            return state;
          }
          return {
            items: [
              ...state.items,
              {
                id: `wishlist-${product.id}-${Date.now()}`,
                product,
                addedAt: new Date(),
              },
            ],
          };
        }),
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        })),
      hasItem: (productId) => {
        return get().items.some((item) => item.product.id === productId);
      },
      getTotalItems: () => get().items.length,
    }),
    {
      name: 'wishlist-storage',
    }
  )
);
