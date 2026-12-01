'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { Button } from '@/src/components/ui/button';
import { dictionaries } from '@/src/i18n/dictionaries';
import { localeFromPathname } from '@/src/i18n/locales';

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
};

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  const strings = dictionaries[localeFromPathname(usePathname())].ui;

  return (
    <dialog
      className={`modal${isOpen ? ' modal-open' : ''}`}
      open={isOpen}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
    >
      <div className="modal-box max-w-6xl p-4 md:p-6 bg-surface border border-border">
        <div className="flex items-center justify-between mb-4">
          {title && <h3 className="font-semibold text-lg text-foreground">{title}</h3>}

          <Button
            type="button"
            onClick={onClose}
            variant="ghost"
            size="sm"
            aria-label={strings.closeModal}
          >
            ✕
          </Button>
        </div>

        {children}
      </div>

      <form
        method="dialog"
        className="modal-backdrop"
        onSubmit={(event) => {
          event.preventDefault();
          onClose();
        }}
      >
        <button
          type="submit"
          aria-label={strings.closeModalBackdrop}
        >
          {strings.close}
        </button>
      </form>
    </dialog>
  );
}
