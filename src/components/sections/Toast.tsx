import { Icon } from '../ui/Icon';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 left-6 sm:left-auto z-50 px-5 py-3 rounded bg-on-surface text-surface-highlight shadow-lg font-label text-label-lg flex items-center gap-2"
    >
      <Icon name="check_circle" className="text-[18px] text-primary" />
      <span>{message}</span>
    </div>
  );
}
