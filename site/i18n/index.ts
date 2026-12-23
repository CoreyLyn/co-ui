export const languages = { zh: "简体中文", en: "English" };
export type Locale = keyof typeof languages;

function initialLanguage(): Locale {
  const requested = new URLSearchParams(location.search).get("lang");
  if (requested === "en" || requested === "zh") return requested;
  try {
    const saved = localStorage.getItem("coui.lang");
    if (saved === "en" || saved === "zh") return saved;
  } catch {
    // 存储不可用时仍按浏览器的首选语言显示。
  }
  return /^zh(?:-|$)/i.test(navigator.language) ? "zh" : "en";
}

export const locale = initialLanguage();
export const english = locale === "en";
document.documentElement.lang = english ? "en" : "zh-CN";

export function switchLanguage(next: Locale) {
  try {
    localStorage.setItem("coui.lang", next);
  } catch {
    // 禁用存储时仍可通过链接切换语言。
  }
  if (next === locale) return;
  const url = new URL(location.href);
  url.searchParams.set("lang", next);
  location.assign(url);
}

const dictionary = english ? (await import("./dictionary")).default : undefined;
type Messages = typeof import("./dictionary").default;
export function t(key: keyof Messages) {
  return dictionary?.[key] ?? key;
}

// 目录和生成的 API 也包含无需翻译的英文标识符。
export function translate(text: string) {
  return dictionary && Object.hasOwn(dictionary, text) ? dictionary[text as keyof Messages] : text;
}
