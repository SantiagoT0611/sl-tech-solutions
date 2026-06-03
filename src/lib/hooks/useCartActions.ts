"use client"

import { useContext } from "react"
import { CartContext } from "@/providers/cart-provider"

export function useCartActions() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCartActions must be used within a CartProvider")
  }

  const { addToCart, removeFromCart, updateQuantity, clearCart, createCheckoutPayload } = context
  return { addToCart, removeFromCart, updateQuantity, clearCart, createCheckoutPayload }
}
