import { Disclosure, DisclosureTrigger, DisclosureContent } from "../../src";
export default function Example() {
  return (
    <Disclosure>
      <DisclosureTrigger>查看详情</DisclosureTrigger>
      <DisclosureContent>支持键盘和鼠标操作。</DisclosureContent>
    </Disclosure>
  );
}
