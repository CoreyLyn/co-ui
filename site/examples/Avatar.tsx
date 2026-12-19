import { Avatar, AvatarGroup } from "../../src";
export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Avatar size="sm" alt="林" fallback="林" />
      <Avatar size="md" alt="陈" fallback="陈" />
      <Avatar size="lg" alt="周" fallback="周" />
      <AvatarGroup>
        <Avatar alt="林" fallback="林" className="bg-info-soft text-info" />
        <Avatar alt="陈" fallback="陈" className="bg-success-soft text-success" />
        <Avatar alt="周" fallback="周" className="bg-accent-soft text-accent-strong" />
      </AvatarGroup>
    </div>
  );
}
