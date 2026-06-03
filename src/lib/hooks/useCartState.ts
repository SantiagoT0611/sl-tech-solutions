"use client"

import { useContext } from "react"
import { CartContext } from "@/providers/cart-provider"

export function useCartState() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCartState must be used within a CartProvider")
  }

  return context.cartState
}
