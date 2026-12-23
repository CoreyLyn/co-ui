import { t } from "../i18n";
import { useState } from "react";
import { ToggleButton, ToggleButtonGroup, Button, Input, Icon, IconButton, cn } from "../../src";
import { Check } from "lucide-react";
import { useTheme, defaults, valid, accents } from "../theme-state";
export function ThemeControls({ full = false }: { full?: boolean }) {
  const { state, update, dark } = useTheme();
  const [hex, set] = useState(state.accentHex);
  function edit(v: string) {
    set(v);
    if (valid(v)) update({ accent: "custom", accentHex: v });
  }
  const group = (key: "theme" | "density" | "radius", label: string, values: Record<string, string>) => (
    <div className="grid gap-2">
      {full && <strong>{label}</strong>}
      <ToggleButtonGroup
        size="sm"
        aria-label={label}
        allowEmpty={false}
        value={state[key]}
        onValueChange={(v) => v && update({ [key]: v })}
      >
        {Object.entries(values).map(([v, t]) => (
          <ToggleButton key={v} value={v}>
            {t}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </div>
  );
  return (
    <div
      className={
        full ? "grid grid-cols-1 justify-items-start gap-4 text-md" : "flex flex-wrap items-center justify-between gap-3"
      }
    >
      {full && <strong>{t("强调色")}</strong>}
      <div className="flex gap-2">
        {Object.entries(accents).map(([id, [name, light, night]]) => (
          <IconButton
            key={id}
            label={name!}
            aria-pressed={state.accent === id}
            onClick={() => update({ accent: id })}
            className={cn(
              "size-6 rounded-full text-accent-fg",
              state.accent === id && "ring-1 ring-accent ring-offset-2 ring-offset-canvas",
            )}
            style={{ background: dark ? night : light }}
          >
            {state.accent === id ? <Icon icon={Check} /> : <span />}
          </IconButton>
        ))}
      </div>
      {full && (
        <div className="flex w-full max-w-60 gap-2">
          <Input
            type="color"
            className="w-10 shrink-0 p-1 max-md:w-10"
            aria-label={t("取色器")}
            value={state.accentHex}
            onChange={(e) => edit(e.target.value)}
          />
          <Input
            className="flex-1"
            aria-label={t("自定义 Hex")}
            value={hex}
            aria-invalid={!valid(hex)}
            onChange={(e) => edit(e.target.value)}
          />
        </div>
      )}
      {group("theme", t("外观"), { light: t("浅色"), dark: t("深色"), system: t("跟随系统") })}
      {full && group("radius", t("圆角"), { sharp: t("锐利"), default: t("标准"), rounded: t("圆润") })}
      {group("density", t("界面密度"), { compact: t("紧凑"), default: t("标准"), comfortable: t("舒适") })}
      {full && (
        <Button
          variant="ghost"
          onClick={() => {
            update(defaults);
            set(defaults.accentHex);
          }}
        >
          {t("重置为默认")}
        </Button>
      )}
    </div>
  );
}
