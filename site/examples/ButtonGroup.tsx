import { ButtonGroup, Button } from "../../src";
import { useState } from "react";
export default function Example() {
  const [view, set] = useState("列表");
  return (
    <ButtonGroup aria-label="视图">
      {["列表", "网格", "看板"].map((v) => (
        <Button key={v} aria-pressed={v === view} onClick={() => set(v)}>
          {v}
        </Button>
      ))}
    </ButtonGroup>
  );
}
