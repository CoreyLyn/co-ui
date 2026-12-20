import { cn, ScrollShadow, TabsList, type TabsListProps } from "../../src";

export function ScrollableTabsList({ className, ...props }: TabsListProps) {
  return (
    <ScrollShadow
      orientation="horizontal"
      hideScrollBar
      tabIndex={-1}
      data-scrollable-tabs=""
      className="flex w-fit min-w-0 max-w-full"
      onFocus={(event) => {
        if (event.target.matches('[role="tab"]:focus-visible')) {
          event.target.scrollIntoView({ block: "nearest", inline: "nearest" });
        }
      }}
    >
      <TabsList className={cn("shrink-0 whitespace-nowrap", className)} {...props} />
    </ScrollShadow>
  );
}
