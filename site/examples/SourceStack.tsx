import { SourceStack } from "../../src";

export default function Example() {
  return (
    <SourceStack
      label="查看 4 个来源"
      items={[
        { label: "MDN", href: "https://developer.mozilla.org/" },
        { label: "W3C", href: "https://www.w3.org/" },
        { label: "HTML", href: "https://html.spec.whatwg.org/" },
        { label: "React", href: "https://react.dev/" },
      ]}
    />
  );
}
