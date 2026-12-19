import { Skeleton } from "../../src";
export default function Example() {
  return (
    <div className="grid gap-2">
      <Skeleton className="h-4 w-48" />
      <Skeleton className="h-4 w-32" />
    </div>
  );
}
