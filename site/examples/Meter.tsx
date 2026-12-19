import { Meter } from "../../src";
export default function Example() {
  return <Meter aria-label="存储" value={78} low={50} high={80} optimum={20} className="w-48 max-w-full" />;
}
