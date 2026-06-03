export type MenuItem = {
  label: string;
  href: string;
  icon?: string;
};

export type ToastMessage = {
  id: string;
  title: string;
  description?: string;
  variant?: "success" | "error" | "warning" | "info";
};
