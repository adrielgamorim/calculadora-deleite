import { useCallback, useMemo, useState } from "react";

/**
 * Custom hook to manage modal open/close state.
 * The returned object is stable while `isOpen` does not change, so it is safe
 * in dependency arrays.
 *
 * @example
 * const confirmDelete = useModal();
 *
 * <button onClick={confirmDelete.open}>Delete</button>
 * <ConfirmDialog isOpen={confirmDelete.isOpen} onCancel={confirmDelete.close} />
 */
export function useModal() {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen(prev => !prev), []);

  return useMemo(() => ({ isOpen, open, close, toggle }), [isOpen, open, close, toggle]);
}
