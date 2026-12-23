import type { ComponentType } from "react";
import { english } from "./index";

export type Sample = { default: ComponentType; source: string };

export const samples = (await (english ? import("./samples.en") : import("./samples.zh"))).default;

export const Tasks = samples["../examples/Table.tsx"]!.default as typeof import("../examples/Table").default;
export const tableSource = samples["../examples/Table.tsx"]!.source;
