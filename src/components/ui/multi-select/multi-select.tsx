'use client';

import { Combobox } from '@base-ui/react/combobox';
import { FiCheck, FiChevronDown, FiSearch, FiX } from 'react-icons/fi';
import { cn } from '@/src/lib/utils';
import { Button } from '@/src/components/ui/button';

type SelectOption = {
  value: string;
  label: string;
};

type MultiSelectProps = {
  value?: string[];
  onChange?: (value: string[]) => void;
  onClear?: () => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  options: SelectOption[];
  className?: string;
};

// Picks several options from a long list, narrowed down by typing
export function MultiSelect({
  value = [],
  onChange,
  onClear,
  placeholder = 'Select...',
  searchPlaceholder = 'Search...',
  emptyMessage = 'Nothing found',
  options,
  className,
}: MultiSelectProps) {
  const hasValue = value.length > 0;

  return (
    <Combobox.Root
      multiple
      items={options}
      value={value}
      onValueChange={onChange}
    >
      <div className={cn('relative inline-flex items-center', className)}>
        <Combobox.Trigger className="appearance-none grid h-10 items-center justify-items-start rounded-lg bg-surface border border-border pl-3 pr-14 text-sm text-foreground focus:outline-none focus:border-primary transition-colors cursor-pointer">
          {hasValue ? (
            <span className="col-start-1 row-start-1 whitespace-nowrap">
              {placeholder} <span className="text-text-tertiary">({value.length})</span>
            </span>
          ) : (
            <span className="col-start-1 row-start-1 text-muted-foreground">{placeholder}</span>
          )}

          {/* Invisible, as wide as the longest text can get, so selecting doesn't change the width */}
          <span
            aria-hidden
            className="invisible col-start-1 row-start-1 whitespace-nowrap"
          >
            {placeholder} ({options.length})
          </span>
        </Combobox.Trigger>

        {hasValue && onClear && (
          <Button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onClear();
            }}
            variant="ghost"
            className="absolute right-7 top-1/2 -translate-y-1/2 p-0"
          >
            <FiX size={12} />
          </Button>
        )}

        <FiChevronDown
          size={14}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none"
        />

        <Combobox.Portal>
          <Combobox.Positioner
            sideOffset={6}
            align="start"
            className="z-50"
          >
            <Combobox.Popup
              aria-label={placeholder}
              className="flex max-h-[min(22rem,var(--available-height))] w-64 max-w-(--available-width) flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-lg outline-none transition-opacity duration-150 data-starting-style:opacity-0 data-ending-style:opacity-0"
            >
              <div className="relative shrink-0 border-b border-border">
                <FiSearch
                  size={14}
                  className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-text-tertiary"
                />

                <Combobox.Input
                  placeholder={searchPlaceholder}
                  className="h-10 w-full bg-transparent pr-3 pl-9 text-base text-foreground outline-none placeholder:text-text-tertiary md:text-sm"
                />
              </div>

              <Combobox.Empty className="px-3 py-4 text-center text-sm text-text-tertiary empty:hidden">
                {emptyMessage}
              </Combobox.Empty>

              <Combobox.List className="min-h-0 flex-1 overflow-y-auto overscroll-contain py-1 outline-none [scrollbar-width:thin] data-empty:hidden">
                {(option: SelectOption) => (
                  <Combobox.Item
                    key={option.value}
                    value={option.value}
                    className="group flex cursor-pointer items-center gap-2 px-3 py-1.5 text-sm text-foreground outline-none transition-colors data-highlighted:bg-surface-hover"
                  >
                    <span className="flex size-3.5 shrink-0 items-center justify-center rounded border border-border text-white transition-colors group-data-[selected]:border-primary group-data-[selected]:bg-primary">
                      <Combobox.ItemIndicator>
                        <FiCheck
                          size={10}
                          strokeWidth={2.5}
                        />
                      </Combobox.ItemIndicator>
                    </span>
                    {option.label}
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </div>
    </Combobox.Root>
  );
}
