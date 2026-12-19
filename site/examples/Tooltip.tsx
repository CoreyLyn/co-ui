import { TooltipProvider, Tooltip, TooltipTrigger, IconButton, Icon, TooltipContent, toast } from "../../src";
import { Star } from "lucide-react";
export default function Example() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <IconButton label="收藏" nativeTitle={false} onClick={() => toast("已收藏")}>
            <Icon icon={Star} />
          </IconButton>
        </TooltipTrigger>
        <TooltipContent>添加到收藏夹</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
