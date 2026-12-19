import { InputGroup, InputGroupAddon, InputGroupInput } from "../../src";
export default function Example() {
  return (
    <InputGroup>
      <InputGroupAddon>¥</InputGroupAddon>
      <InputGroupInput aria-label="预算" defaultValue="320" />
      <InputGroupAddon>元</InputGroupAddon>
    </InputGroup>
  );
}
