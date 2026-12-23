import { english } from "./index";

type Scenarios = typeof import("../data/scenarios") & {
  demos: Record<string, Record<string, string>>;
};

const scenes = english
  ? import.meta.glob<Scenarios>("../data/scenarios.tsx", { eager: true, query: "?sample=en" })
  : import.meta.glob<Scenarios>("../data/scenarios.tsx", { eager: true, query: "?sample=zh" });
export const { scenarios, demos } = scenes["../data/scenarios.tsx"]!;
