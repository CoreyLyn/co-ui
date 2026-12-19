import { TagGroup, Chip, Button } from "../../src";
import { useState } from "react";
export default function Example() {
  const [visible, set] = useState(true);
  return (
    <>
      {visible ? (
        <TagGroup aria-label="筛选">
          <Chip variant="accent" removeLabel="移除设计" onRemove={() => set(false)}>
            设计
          </Chip>
        </TagGroup>
      ) : (
        <Button onClick={() => set(true)}>恢复筛选</Button>
      )}
    </>
  );
}
