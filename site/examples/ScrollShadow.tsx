import { ScrollShadow } from "../../src";
export default function Example() {
  return (
    <ScrollShadow className="h-20">
      {Array.from({ length: 12 }, (_, i) => (
        <div key={i}>版本记录 · {i + 1}</div>
      ))}
    </ScrollShadow>
  );
}
