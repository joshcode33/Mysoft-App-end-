"use client";

import { createContext, useContext } from "react";

export const AdminContext = createContext(null);
export const ToastContext = createContext(() => {});

/** { user, permissions, can(permission) } de l'utilisateur connecté. */
export function useAdmin() {
  const value = useContext(AdminContext);
  if (!value) throw new Error("useAdmin doit être utilisé dans l'administration.");
  return value;
}

/** toast("Message", "success" | "error") */
export function useToast() {
  return useContext(ToastContext);
}
