"use client";

import { createContext, ReactNode, useContext, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type ToastTone = "success" | "error";

interface ToastItem {
  id: number;
  title: string;
  tone: ToastTone;
}

const ToastContext = createContext<{ pushToast: (title: string, tone: ToastTone) => void } | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const value = useMemo(
    () => ({
      pushToast: (title: string, tone: ToastTone) => {
        const toast = { id: Date.now(), title, tone };
        setToasts((current) => [...current, toast]);
        window.setTimeout(() => {
          setToasts((current) => current.filter((item) => item.id !== toast.id));
        }, 3000);
      }
    }),
    []
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-50 flex w-full max-w-sm flex-col gap-3">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="surface-panel rounded-2xl border border-border px-4 py-3 text-sm text-foreground"
            >
              <span className={toast.tone === "error" ? "text-rose-300" : "text-accent"}>{toast.title}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within ToastProvider");
  return context;
}
