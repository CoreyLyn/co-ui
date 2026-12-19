import { ProgressCircle } from "../../src";
export default function Example() {
  return (
    <ProgressCircle size="lg" value={64} aria-label="同步">
      64%
    </ProgressCircle>
  );
}
