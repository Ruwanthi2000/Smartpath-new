import { useState, useCallback } from 'react';

interface Toast {
  id: string;
  title?: string;
  description?: string;
  action?: React.ReactNode;
  variant?: 'default' | 'destructive';
}

let toastCount = 0;

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback(({ title, description, action, variant = 'default' }: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newToast: Toast = { id, title, description, action, variant };
    
    setToasts(prev => [...prev, newToast]);

    // Auto remove toast after 5 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);

    return {
      id,
      dismiss: () => setToasts(prev => prev.filter(t => t.id !== id)),
      update: (props: Partial<Toast>) => {
        setToasts(prev => prev.map(t => t.id === id ? { ...t, ...props } : t));
      }
    };
  }, []);

  const dismiss = useCallback((toastId?: string) => {
    setToasts(prev => toastId ? prev.filter(t => t.id !== toastId) : []);
  }, []);

  return {
    toast,
    dismiss,
    toasts
  };
}

// Export a standalone toast function for convenience
export const toast = ({ title, description, variant = 'default' }: Omit<Toast, 'id'>) => {
  // This is a simplified version for direct usage
  console.log(`Toast: ${title} - ${description}`);
  
  // In a real implementation, you'd want to use a global toast manager
  // For now, we'll just log it
  return {
    id: `toast-${++toastCount}`,
    dismiss: () => console.log('Toast dismissed')
  };
};
