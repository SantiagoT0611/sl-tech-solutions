import type { InputHTMLAttributes } from "react";

type QuantityControlProps = InputHTMLAttributes<HTMLInputElement>;

export function QuantityControl({ className = "", ...props }: QuantityControlProps) {
  return <input className={`w-20 rounded-xl border px-3 py-2 ${className}`} type="number" {...props} />;
}
