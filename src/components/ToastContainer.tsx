import { Toast } from "@components/Toast";
import type { ToastType } from "@components/Toast";
import { Container } from "./Toast.styled";

interface ToastContainerProps {
  toasts: ToastType[];
  onClose: (id: number) => void;
}

export function ToastContainer({ toasts, onClose }: ToastContainerProps) {
  return (
    // Named region for the toasts; each toast announces itself (role alert/status), so the
    // container is not a live region too (errors would be read twice)
    <Container role="region" aria-label="Notificações">
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          {...toast}
          onClose={onClose}
        />
      ))}
    </Container>
  );
}
