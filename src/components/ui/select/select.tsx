'use client';

import * as React from 'react';
import { Select as SelectPrimitive } from '@base-ui/react/select';
import { FiChevronDown, FiX } from 'react-icons/fi';
import { cn } from '@/src/lib/utils';
import { Button } from '@/src/components/ui/button';

export type SelectOption = {
  value: string;
  label: string;
};

export type SelectProps = {
  value?: string;
  onChange?: (value: string) => void;
  onClear?: () => void;
  placeholder?: string;
  options: SelectOption[];
  className?: string;
};

export function Select({ value, onChange, onClear, placeholder = 'Select...', options, className }: SelectProps) {
  const hasValue = Boolean(value);

  const handleOnChange = (newValue: string | null) => {
    onChange?.(newValue ?? '');
  };

  return (
    <SelectPrimitive.Root
      items={options}
      value={value ?? ''}
      onValueChange={handleOnChange}
    >
      <div className={cn('relative inline-flex items-center', className)}>
        <SelectPrimitive.Trigger className="appearance-none grid h-10 items-center justify-items-start rounded-lg bg-surface border border-border pl-3 pr-14 text-sm text-foreground focus:outline-none focus:border-primary transition-colors cursor-pointer">
          <SelectPrimitive.Value
            placeholder={placeholder}
            className="col-start-1 row-start-1 data-placeholder:text-muted-foreground"
          />

          {/* Every possible label, stacked and invisible: the trigger is as wide as the longest one
              and keeps its width whatever is selected */}
          {[placeholder, ...options.map((option) => option.label)].map((label) => (
            <span
              key={label}
              aria-hidden
              className="invisible col-start-1 row-start-1 whitespace-nowrap"
            >
              {label}
            </span>
          ))}
        </SelectPrimitive.Trigger>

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

        <SelectPrimitive.Portal>
          <SelectPrimitive.Positioner
            sideOffset={6}
            align="start"
          >
            <SelectPrimitive.Popup className="z-50 min-w-(--anchor-width) rounded-xl bg-surface border border-border shadow-lg py-1 outline-none data-starting-style:opacity-0 data-ending-style:opacity-0 transition-opacity duration-150">
              {options.map((option) => (
                <SelectPrimitive.Item
                  key={option.value}
                  value={option.value}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm text-foreground cursor-pointer hover:bg-surface-hover transition-colors outline-none data-highlighted:bg-surface-hover"
                >
                  <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Popup>
          </SelectPrimitive.Positioner>
        </SelectPrimitive.Portal>
      </div>
    </SelectPrimitive.Root>
  );
}
