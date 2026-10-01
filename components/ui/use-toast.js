import { toast as sonnerToast } from "sonner";

export function useToast() {
  const toast = ({ title, description, descriptionClassName, variant }) => {
    if (variant === "destructive") {
      sonnerToast.error(title, {
        description,
        descriptionClassName,
      });
    } else {
      sonnerToast.success(title, {
        description,
        descriptionClassName,
      });
    }
  };

  return { toast };
}
