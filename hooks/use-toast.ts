// lib/hooks/use-toast.ts
import { toast as sonnerToast } from "sonner";

export function useToast() {
  const toast = {
    success: (message: string) =>
      sonnerToast.success(message, { duration: 3000 }),
    error: (message: string) =>
      sonnerToast.error(message, { duration: 3000 }),
    info: (message: string) =>
      sonnerToast(message, { duration: 3000 }),
  };

  return { toast };
}
