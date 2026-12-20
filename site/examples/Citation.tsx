import { Citation } from "../../src";

export default function Example() {
  return (
    <p className="text-base leading-7">
      使用语义元素标记文本的增删{" "}
      <Citation
        label="[1]"
        title="文档编辑元素"
        excerpt="使用 ins 和 del 保留修改前后的语义，便于阅读和比较。"
        meta="developer.mozilla.org · HTML"
        href="https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ins"
      />
      ，并为复合控件提供键盘导航{" "}
      <Citation
        label="[2]"
        title="键盘交互模式"
        excerpt="用方向键在复合控件内移动焦点。"
        href="https://www.w3.org/WAI/ARIA/apg/"
      />
      。
    </p>
  );
}
