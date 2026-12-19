import { IconButton, Icon } from "../../src";
import { useState } from "react";
import { Star } from "lucide-react";
export default function Example() {
  const [active, set] = useState(false);
  return (
    <IconButton label="收藏" aria-pressed={active} onClick={() => set(!active)}>
      <Icon icon={Star} />
    </IconButton>
  );
}
