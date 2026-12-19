import { ScrollArea } from "../../src";
export default function Example() {
  return (
    <ScrollArea className="h-24 w-48">
      {Array.from({ length: 12 }, (_, i) => (
        <p key={i}>第 {i + 1} 章</p>
      ))}
    </ScrollArea>
  );
}
