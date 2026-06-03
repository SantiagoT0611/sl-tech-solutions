"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartItem, CartState, CheckoutPayload, PaymentMethod } from "@/lib/types/cart";
import type { Product } from "@/lib/types/ecommerce";

const STORAGE_KEY = "sltech_cart";

const initialCartState: CartState = {
  items: [],
  totalItems: 0,
  subtotal: 0,
  shipping: 0,
  discount: 0,
  total: 0,
};

function computeTotals(items: CartItem[]): Pick<CartState, "totalItems" | "subtotal" | "shipping" | "discount" | "total"> {
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const shipping = items.length > 0 ? 10 : 0;
  const discount = 0;
  const total = Math.max(0, subtotal + shipping - discount);

  return { totalItems, subtotal, shipping, discount, total };
}

function loadCartState(): CartState {
  if (typeof window === "undefined") {
    return initialCartState;
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return initialCartState;
    const parsed = JSON.parse(stored) as CartState;
    return { ...initialCartState, ...parsed, ...computeTotals(parsed.items) };
  } catch {
    return initialCartState;
  }
}

export type CartContextValue = {
  cartState: CartState;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  createCheckoutPayload: (
    name: string,
    phone: string,
    address: string,
    neighborhood: string,
    city: string,
    paymentMethod: PaymentMethod,
    notes?: string,
  ) => CheckoutPayload;
};

export const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartState, setCartState] = useState<CartState>(loadCartState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartState));
    } catch {
      // Ignore localStorage write failures silently.
    }
  }, [cartState]);

  const setItems = useCallback(
    (itemsOrUpdater: CartItem[] | ((items: CartItem[]) => CartItem[])) => {
      setCartState((current) => {
        const nextItems = typeof itemsOrUpdater === "function" ? itemsOrUpdater(current.items) : itemsOrUpdater
        const totals = computeTotals(nextItems)
        return { items: nextItems, ...totals }
      })
    },
    []
  )

  const addToCart = useCallback((product: Product, quantity = 1) => {
    setCartState((current) => {
      const existing = current.items.find((item) => item.product.id === product.id);
      const items = existing
        ? current.items.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [...current.items, { product, quantity, selectedOptions: {} }];

      return { items, ...computeTotals(items) };
    });
  }, []);

  const removeFromCart = useCallback(
    (productId: string) => {
      setItems((items) => items.filter((item) => item.product.id !== productId));
    },
    [setItems]
  );

  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      setItems(
        (items) =>
          items
            .map((item) =>
              item.product.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
            )
            .filter((item) => item.quantity > 0)
      );
    },
    [setItems]
  );

  const clearCart = useCallback(() => {
    setCartState(initialCartState);
  }, []);

  const createCheckoutPayload = useCallback(
    (
      name: string,
      phone: string,
      address: string,
      neighborhood: string,
      city: string,
      paymentMethod: PaymentMethod,
      notes?: string,
    ) => ({
      name,
      phone,
      address,
      neighborhood,
      city,
      paymentMethod,
      items: cartState.items,
      total: cartState.total,
      notes,
    }),
    [cartState.items, cartState.total]
  );

  return (
    <CartContext.Provider
      value={{
        cartState,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        createCheckoutPayload,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
