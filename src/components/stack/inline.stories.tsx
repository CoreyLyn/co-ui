import type { Meta } from "@storybook/react-vite";
import { layoutStates } from "../../../.storybook/layout-states";
import { Inline } from "./stack";

export default { title: "Components/Inline", component: Inline } satisfies Meta<typeof Inline>;

export const AllStates = layoutStates(Inline);
export const AllStatesDark = { ...AllStates, globals: { theme: "dark" } };
