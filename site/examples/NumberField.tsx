import { NumberField } from "../../src";
export default function Example() {
  return (
    <NumberField aria-label="数量" incrementLabel="增加" decrementLabel="减少" min={0} defaultValue={3} />
  );
}
