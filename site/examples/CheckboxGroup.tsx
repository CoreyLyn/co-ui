import { CheckboxGroup, Checkbox } from "../../src";
export default function Example() {
  return (
    <CheckboxGroup aria-label="渠道" defaultValue={["email"]}>
      <label>
        <Checkbox value="email" /> 邮件
      </label>
      <label>
        <Checkbox value="sms" /> 短信
      </label>
    </CheckboxGroup>
  );
}
