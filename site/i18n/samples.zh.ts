import type { Sample } from "./samples";

export default import.meta.glob<Sample>(["../examples/*.tsx", "../patterns/*.tsx"], {
  eager: true,
  query: "?sample=zh",
});
