import type { StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor } from "storybook/test";
import { ScrollShadow } from "./scroll-shadow";
import { Surface } from "../surface/surface";
const items = [
  "Overview",
  "Design guidelines",
  "Weekly review",
  "Release notes",
  "Research",
  "Planning",
  "References",
  "Shared pages",
  "Resources",
  "Archive",
];
const changed = fn();
export default { title: "Components/ScrollShadow", component: ScrollShadow };
export const AllStates: StoryObj = {
  render: () => (
    <div className="grid grid-cols-2 gap-6">
      {(["canvas", "default"] as const).map((level) => (
        <Surface key={level} level={level} className="grid min-w-0 gap-5 p-4" bordered>
          <strong>{level}</strong>
          <ScrollShadow className="h-40" hideScrollBar={level === "default"} onVisibilityChange={changed}>
            <div>
              {items.map((name) => (
                <p className="py-2 border-b border-line" key={name}>
                  {name}
                </p>
              ))}
            </div>
          </ScrollShadow>
          <ScrollShadow orientation="horizontal" hideScrollBar={level === "default"}>
            <div className="flex w-max gap-2">
              {items.map((name) => (
                <span key={name} className="rounded-md bg-selected px-4 py-2">
                  {name}
                </span>
              ))}
            </div>
          </ScrollShadow>
        </Surface>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const panel = canvas.getByText("canvas").parentElement!;
    const v = panel.children[1]!,
      h = panel.children[2]!;
    const hidden = canvas.getByText("default").parentElement!.children[1]!;
    await expect(getComputedStyle(hidden).scrollbarWidth).toBe("none");
    for (const viewport of [v, h]) {
      const track = getComputedStyle(viewport, "::-webkit-scrollbar-track");
      const thumb = getComputedStyle(viewport, "::-webkit-scrollbar-thumb");
      await expect(track.backgroundColor).toBe("rgba(0, 0, 0, 0)");
      await expect(track.borderWidth).toBe("0px");
      await expect(track.boxShadow).toBe("none");
      await expect(thumb.backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
    }
    await waitFor(() => expect(v).toHaveAttribute("data-bottom-scroll", "true"));
    await expect(v).not.toHaveAttribute("data-top-scroll");
    await expect(h).toHaveAttribute("data-right-scroll", "true");
    v.scrollTop = 60;
    h.scrollLeft = 60;
    await waitFor(() => expect(v).toHaveAttribute("data-top-scroll", "true"));
    await expect(v).toHaveAttribute("data-bottom-scroll", "true");
    await waitFor(() => expect(h).toHaveAttribute("data-left-scroll", "true"));
    v.scrollTop = v.scrollHeight;
    h.scrollLeft = h.scrollWidth;
    await waitFor(() => expect(v).not.toHaveAttribute("data-bottom-scroll"));
    await waitFor(() => expect(h).not.toHaveAttribute("data-right-scroll"));
    await expect(v).toHaveAttribute("data-top-scroll", "true");
    await expect(changed).toHaveBeenCalled();
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };
