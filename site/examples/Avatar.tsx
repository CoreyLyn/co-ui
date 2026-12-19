import { AvatarGroup, Avatar } from "../../src";
export default function Example() {
  return (
    <AvatarGroup>
      <Avatar alt="林" fallback="林" />
      <Avatar alt="陈" fallback="陈" />
    </AvatarGroup>
  );
}
