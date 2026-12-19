import { Command, CommandInput, CommandList, CommandEmpty, CommandItem, toast } from "../../src";
export default function Example() {
  return (
    <Command label="快捷操作" className="w-64">
      <CommandInput placeholder="查找操作" />
      <CommandList>
        {["新建", "归档"].map((v) => (
          <CommandItem key={v} onSelect={() => toast(v)}>
            {v}
          </CommandItem>
        ))}
      </CommandList>
      <CommandEmpty>没有结果</CommandEmpty>
    </Command>
  );
}
