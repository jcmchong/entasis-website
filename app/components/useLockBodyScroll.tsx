import { useEffect } from 'react';

export function useLockBodyScroll(isLocked: boolean): void {
  useEffect(() => {
    if (!isLocked) return;

    // Save original body overflow style
    const originalStyle = window.getComputedStyle(document.body).overflow;
    
    // Prevent scrolling
    document.body.style.overflow = 'hidden';

    // Re-enable scrolling when component unmounts or menu closes
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, [isLocked]);
}