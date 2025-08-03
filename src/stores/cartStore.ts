import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product, ProductVariant } from "../utils/fakeApi";

export interface CartItem {
  productId: string;
  variantId: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  addToCart: (product: Product, variant: ProductVariant, quantity?: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  clearCart: () => void;
  totalQuantity: () => number;
  totalPrice: () => number;
}

function zustandMMKVStorage() {
  return {
    getItem: async (name: string) => {
      const value = await AsyncStorage.getItem(name);
      if (!value) return null;
      try {
        return JSON.parse(value);
      } catch {
        return null;
      }
    },
    setItem: async (name: string, value: any) => {
      await AsyncStorage.setItem(name, JSON.stringify(value));
    },
    removeItem: async (name: string) => {
      await AsyncStorage.removeItem(name);
    },
  };
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addToCart: (product, variant, quantity = 1) => {
        set((state) => {
          const idx = state.items.findIndex((item) => item.productId === product.id && item.variantId === variant.id);
          if (idx !== -1) {
            // Update quantity
            const updated = [...state.items];
            updated[idx].quantity += quantity;
            return { items: updated };
          }
          // Add new item
          return {
            items: [
              ...state.items,
              {
                productId: product.id,
                variantId: variant.id,
                product,
                variant,
                quantity,
              },
            ],
          };
        });
      },
      removeFromCart: (productId, variantId) => {
        set((state) => ({
          items: state.items.filter((item) => !(item.productId === productId && item.variantId === variantId)),
        }));
      },
      updateQuantity: (productId, variantId, quantity) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId && item.variantId === variantId ? { ...item, quantity } : item,
          ),
        }));
      },
      clearCart: () => set({ items: [] }),
      totalQuantity: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: () => get().items.reduce((sum, item) => sum + item.quantity * item.variant.price, 0),
    }),
    {
      name: "cart-storage",
      storage: zustandMMKVStorage(),
    },
  ),
);
