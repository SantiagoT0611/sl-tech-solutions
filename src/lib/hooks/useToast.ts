"use client";

import { useState } from "react";
import type { ToastMessage } from "@/lib/types/ui";

export function useToast() {
  const [messages, setMessages] = useState<ToastMessage[]>([]);

  const addToast = (toast: ToastMessage) => setMessages((current) => [...current, toast]);
  const removeToast = (id: string) => setMessages((current) => current.filter((toast) => toast.id !== id));

  return { messages, addToast, removeToast };
}
