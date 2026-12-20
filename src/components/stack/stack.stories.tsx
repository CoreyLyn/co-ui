import type { Meta } from "@storybook/react-vite";
import { layoutStates } from "../../../.storybook/layout-states";
import { Stack } from "./stack";

export default { title: "Components/Stack", component: Stack } satisfies Meta<typeof Stack>;

export const AllStates = layoutStates(Stack);
export const AllStatesDark = { ...AllStates, globals: { theme: "dark" } };
