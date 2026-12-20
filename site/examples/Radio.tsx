import { Radio } from "../../src";
export default function Example() {
  return (
    <div className="flex gap-4">
      <label className="inline-flex items-center gap-2">
        <Radio name="density" defaultChecked value="compact" /> 紧凑
      </label>
      <label className="inline-flex items-center gap-2">
        <Radio name="density" value="relaxed" /> 宽松
      </label>
    </div>
  );
}
