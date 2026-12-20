import { useState, useEffect, useRef } from "react";
export function useCopy(
  code: string,
  copiedDuration = 1600,
  onCopy?: (code: string) => void,
  onCopyError?: (error: unknown) => void,
) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(undefined);
  const request = useRef(0);
  useEffect(() => {
    setCopied(false);
    return () => {
      request.current++;
      window.clearTimeout(timer.current);
    };
  }, [code]);
  async function copy() {
    const id = ++request.current;
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(code);
    } catch (error) {
      if (id === request.current) {
        setCopied(false);
        onCopyError?.(error);
      }
      return;
    }
    if (id !== request.current) return;
    setCopied(true);
    timer.current = window.setTimeout(() => setCopied(false), copiedDuration);
    onCopy?.(code);
  }
  return { copied, copy };
}
