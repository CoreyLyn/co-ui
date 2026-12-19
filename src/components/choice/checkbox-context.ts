import { createContext, type AriaAttributes } from "react";

export const CheckboxContext = createContext<{
  selected: string[];
  toggle: (item: string, checked: boolean) => void;
  disabled?: boolean;
  invalid?: AriaAttributes["aria-invalid"];
} | null>(null);
