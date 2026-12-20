import { Inline, Kbd, KbdGroup } from "../../src";
export default function Example() {
  return (
    <Inline gap="lg">
      <Kbd>Esc</Kbd>
      <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>
      <KbdGroup><Kbd>←</Kbd><Kbd>→</Kbd><Kbd>↑</Kbd><Kbd>↓</Kbd></KbdGroup>
    </Inline>
  );
}
