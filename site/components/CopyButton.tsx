import { t } from "../i18n";
import { useState, useEffect, useRef } from "react";
import { Check, Copy } from "lucide-react";
import { Icon, IconButton, Button } from "../../src";
export function useCopy(value: string, duration = 1800) {
  const [message, set] = useState("");
  const timer = useRef<number>(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      set(t("已复制"));
    } catch {
      set(t("请手动复制"));
    }
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => set(""), duration);
  }
  return { message, copy };
}
export function CopyButton({
  value,
  label = t("复制代码"),
  text = false,
}: {
  value: string;
  label?: string;
  text?: boolean;
}) {
  const { message, copy } = useCopy(value);
  const icon = (
    <Icon icon={message === t("已复制") ? Check : Copy} className={message ? "text-success" : "text-fg-muted"} />
  );
  return (
    <span className="inline-flex items-center gap-1">
      <span aria-live="polite" className={message === t("请手动复制") ? "text-xs" : "sr-only"}>
        {message}
      </span>
      {text ? (
        <Button size="sm" onClick={copy}>
          {icon}
          {message || label}
        </Button>
      ) : (
        <IconButton size="sm" label={message || label} onClick={copy}>
          {icon}
        </IconButton>
      )}
    </span>
  );
}
