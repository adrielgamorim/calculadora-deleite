import { useEffect, useId, useRef } from "react";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
import * as S from "./Modal.styled";

/** Open modals, in stacking order (last = on top) */
const openModals: Array<{ id: string; element: HTMLElement | null }> = [];
const isTopModal = (id: string) => openModals[openModals.length - 1]?.id === id;

/**
 * A modal opened later goes on top; but one rendered inside another is always above it,
 * even when both open together (React runs the inner effect first).
 */
function pushModal(id: string, element: HTMLElement | null) {
  const firstInside = openModals.findIndex(m => !!element && !!m.element && element.contains(m.element));
  openModals.splice(firstInside === -1 ? openModals.length : firstInside, 0, { id, element });
}

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'xxs' | 'xs' | 'small' | 'medium' | 'large';
  minHeight?: string;
}

export function Modal({ isOpen, onClose, title, children, footer, size = 'medium', minHeight }: ModalProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  // Stack of open modals + focus management. The page doesn't scroll while any modal is open,
  // and only the top one takes the initial focus and reacts to Tab/ESC (a modal opened from
  // another closes alone). Focus moves into the dialog, stays inside it and is restored on close.
  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const content = contentRef.current;
    pushModal(titleId, content);
    document.body.style.overflow = 'hidden';

    const focusables = () => Array.from(content?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
    // Prefer the first field over the close button
    if (isTopModal(titleId)) {
      (focusables().find(el => !el.matches("[aria-label='Fechar']")) ?? content)?.focus();
    }

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !content || !isTopModal(titleId)) return;
      const items = focusables();
      if (items.length === 0) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || !content.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !content.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleTab);
    return () => {
      document.removeEventListener("keydown", handleTab);
      const index = openModals.findIndex(m => m.id === titleId);
      if (index >= 0) openModals.splice(index, 1);
      if (openModals.length === 0) document.body.style.overflow = '';
      // The opener may be gone (e.g. a closed popover); only restore focus to a live element
      if (previouslyFocused?.isConnected) previouslyFocused.focus();
    };
  }, [isOpen, titleId]);

  // Close modal on ESC key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen && isTopModal(titleId)) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose, titleId]);

  // Close on a backdrop click only when it also started on the backdrop: selecting text in a
  // field and releasing the mouse outside the dialog must not discard the form
  const pressStartedOnOverlay = useRef(false);

  if (!isOpen) return null;

  return (
    <S.Overlay
      onMouseDown={(e) => { pressStartedOnOverlay.current = e.target === e.currentTarget; }}
      // A press that started on the backdrop and was released inside the dialog doesn't count
      onMouseUp={(e) => { if (e.target !== e.currentTarget) pressStartedOnOverlay.current = false; }}
      onClick={(e) => {
        if (pressStartedOnOverlay.current && e.target === e.currentTarget) onClose();
        pressStartedOnOverlay.current = false;
      }}
    >
      <S.Content
        ref={contentRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        $size={size}
        $minHeight={minHeight}
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <S.Header>
            <S.Title id={titleId}>{title}</S.Title>
            <S.CloseButton onClick={onClose} aria-label="Fechar">
              ×
            </S.CloseButton>
          </S.Header>
        )}
        <S.Body>
          {children}
        </S.Body>
        {footer && (
          <S.Footer>
            {footer}
          </S.Footer>
        )}
      </S.Content>
    </S.Overlay>
  );
}
