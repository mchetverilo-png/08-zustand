"use client";

import { useEffect } from "react";
import type { MouseEvent, ReactNode } from "react";
import { createPortal } from "react-dom";
import styles from "./Modal.module.css";

interface ModalProps {
  onClose: () => void;
  children: ReactNode;
}

function Modal({ onClose, children }: ModalProps) {
  useEffect(() => {
    const onEscapePress = (event: KeyboardEvent): void => {
      if (event.code === "Escape") {
        onClose();
      }
    };

    const initialOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onEscapePress);

    return () => {
      window.removeEventListener("keydown", onEscapePress);
      document.body.style.overflow = initialOverflow;
    };
  }, [onClose]);

  const onBackdropClick = (event: MouseEvent<HTMLDivElement>): void => {
    if (event.currentTarget === event.target) {
      onClose();
    }
  };

  return createPortal(
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      onClick={onBackdropClick}
    >
      <div className={styles.modal}>{children}</div>
    </div>,
    document.body,
  );
}

export default Modal;
