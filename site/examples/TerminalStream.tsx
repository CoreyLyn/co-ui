import { TerminalStream, Icon, TerminalStreamLine } from "../../src";
import { Terminal } from "lucide-react";
export default function Example() {
  return (
    <TerminalStream
      header={
        <>
          <span className="inline-flex items-center gap-2">
            <Icon icon={Terminal} />
            构建输出
          </span>
          <span className="font-mono text-fg-muted">1.28s</span>
        </>
      }
    >
      <TerminalStreamLine level="default" lineNumber={1}>
        $ build --check
      </TerminalStreamLine>
      <TerminalStreamLine level="info" lineNumber={2}>
        [info] Reading 12 entries
      </TerminalStreamLine>
      <TerminalStreamLine level="warning" lineNumber={3}>
        [warn] Skipped empty file
      </TerminalStreamLine>
      <TerminalStreamLine level="danger" lineNumber={4}>
        [error] Cache unavailable
      </TerminalStreamLine>
      <TerminalStreamLine level="muted" lineNumber={5}>
        Retrying locally…
      </TerminalStreamLine>
      <TerminalStreamLine level="success" lineNumber={6}>
        [ok] 11 entries verified
      </TerminalStreamLine>
    </TerminalStream>
  );
}
