import * as Select from '@radix-ui/react-select';
import { Check, ChevronDown } from 'lucide-react';
import type { Ref } from 'react';

type ChoiceProps = {
  label: string;
  options: ReadonlyArray<readonly [string, string]>;
  value: string;
  onChange: (value: string) => void;
  name?: string;
  onBlur?: () => void;
  buttonRef?: Ref<HTMLButtonElement>;
  invalid?: boolean;
};

export function ChoiceSelect({
  label,
  options,
  value,
  onChange,
  name,
  onBlur,
  buttonRef,
  invalid,
}: ChoiceProps) {
  return (
    <Select.Root dir="rtl" name={name} value={value} onValueChange={onChange}>
      <Select.Trigger
        aria-label={label}
        aria-invalid={invalid}
        ref={buttonRef}
        onBlur={onBlur}
        className="flex min-h-12 min-w-0 items-center justify-between gap-4 rounded-xl border border-brand-purple/20 bg-white px-3 text-sm text-brand-ink data-[state=open]:border-brand-purple aria-invalid:border-red-700"
      >
        <Select.Value placeholder={label} />
        <Select.Icon>
          <ChevronDown size={16} aria-hidden="true" />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          position="popper"
          sideOffset={4}
          align="start"
          collisionPadding={12}
          className="z-50 max-h-[var(--radix-select-content-available-height)] min-w-[var(--radix-select-trigger-width)] overflow-auto rounded-2xl border border-brand-purple/15 bg-card p-1 shadow-lg"
        >
          <Select.Viewport>
            {options.map(([id, text]) => (
              <Select.Item
                key={id}
                value={id}
                className="flex min-h-11 cursor-pointer select-none items-center justify-between gap-4 rounded-xl px-3 text-sm outline-none data-[state=checked]:font-bold data-[highlighted]:bg-brand-purple data-[highlighted]:text-white"
              >
                <Select.ItemText>{text}</Select.ItemText>
                <span className="w-5">
                  <Select.ItemIndicator>
                    <Check size={18} className="rounded-full bg-brand-yellow p-0.5 text-brand-ink" />
                  </Select.ItemIndicator>
                </span>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
