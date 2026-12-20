import { Inline, Stack } from "../../src";
export default function Example() {
  return (
    <Stack className="w-full max-w-96">
      <Inline justify="between" className="font-semibold">
        <span>Stack · 纵向 12px</span>
        <span>Inline · 横向 8px</span>
      </Inline>
      {([["none", 0], ["xs", 4], ["sm", 8], ["md", 12], ["lg", 16], ["xl", 24]] as const).map(([gap, px]) => (
        <Inline key={gap}>
          <code className="w-12 text-fg-muted">{gap}</code>
          <Inline gap={gap} aria-hidden>
            <span className="h-5 w-16 rounded-sm bg-accent" />
            <span className="h-5 w-16 rounded-sm bg-accent" />
          </Inline>
          <span className="ml-auto tabular-nums">{px}px</span>
        </Inline>
      ))}
    </Stack>
  );
}
