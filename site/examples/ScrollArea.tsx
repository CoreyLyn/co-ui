import { ScrollArea } from "../../src";
export default function Example() {
  return (
    <ScrollArea className="h-24 w-48 rounded-lg border border-line">
      {Array.from({ length: 12 }, (_, i) => (
        <p key={i} className="px-3 py-1">第 {i + 1} 章</p>
      ))}
    </ScrollArea>
  );
}
