"use client";

import { createContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Product } from "@/lib/types/ecommerce";

const FAVORITES_STORAGE_KEY = "sl-tech-favorites";

export type FavoritesContextValue = {
  favorites: Product[];
  favoriteIds: string[];
  count: number;
  isFavorite: (productId: string) => boolean;
  addFavorite: (product: Product) => void;
  removeFavorite: (productId: string) => void;
  toggleFavorite: (product: Product) => void;
  clearFavorites: () => void;
};

export const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Product[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const stored = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (!stored) return;

      const parsed = JSON.parse(stored) as Product[];
      if (Array.isArray(parsed)) {
        setFavorites(parsed);
      }
    } catch (error) {
      console.warn("No se pudo cargar favoritos desde localStorage:", error);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const favoriteIds = useMemo(() => favorites.map((product) => product.id), [favorites]);

  const isFavorite = (productId: string) => favoriteIds.includes(productId);

  const addFavorite = (product: Product) => {
    setFavorites((current) => {
      if (current.some((item) => item.id === product.id)) return current;
      return [...current, product];
    });
  };

  const removeFavorite = (productId: string) => {
    setFavorites((current) => current.filter((item) => item.id !== productId));
  };

  const toggleFavorite = (product: Product) => {
    if (isFavorite(product.id)) {
      removeFavorite(product.id);
    } else {
      addFavorite(product);
    }
  };

  const clearFavorites = () => setFavorites([]);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        favoriteIds,
        count: favorites.length,
        isFavorite,
        addFavorite,
        removeFavorite,
        toggleFavorite,
        clearFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
