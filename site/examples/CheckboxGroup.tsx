import { CheckboxGroup, Checkbox } from "../../src";
export default function Example() {
  return (
    <CheckboxGroup aria-label="渠道" defaultValue={["email"]}>
      <label className="inline-flex items-center gap-2">
        <Checkbox value="email" /> 邮件
      </label>
      <label className="inline-flex items-center gap-2">
        <Checkbox value="sms" /> 短信
      </label>
    </CheckboxGroup>
  );
}
