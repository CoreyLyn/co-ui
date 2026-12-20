import { Popover, PopoverTrigger, Button, PopoverContent, Checkbox } from "../../src";
export default function Example() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button>筛选</Button>
      </PopoverTrigger>
      <PopoverContent aria-label="筛选条件">
        <label className="inline-flex items-center gap-2">
          <Checkbox /> 仅看未读
        </label>
      </PopoverContent>
    </Popover>
  );
}
