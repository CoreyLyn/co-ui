import { ScrollShadow } from "../../src";
export default function Example() {
  return (
    <ScrollShadow className="h-40 w-72 max-w-full">
      {Array.from({ length: 12 }, (_, i) => (
        <div key={i} className="flex items-center justify-between gap-4 py-2 pr-3">
          <span>版本记录 · {i + 1}</span>
          <span className="text-md text-fg-muted">{i + 1} 天前</span>
        </div>
      ))}
    </ScrollShadow>
  );
}
