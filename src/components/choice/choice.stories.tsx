import type { Meta, StoryObj } from "@storybook/react-vite";
import { RadioGroup, RadioGroupItem } from "../choice-group/choice-group";
import { Switch } from "../switch/switch";
import { expect, within } from "storybook/test";
import { expectFocusRing } from "../../../.storybook/test-helpers";
import { Checkbox, Radio } from "./choice";

export default { title: "Components/Checkbox and Radio" } satisfies Meta;
export const AllStates: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-3">
      <label className="inline-flex items-center gap-2"><Checkbox /> Include</label>
      <label className="inline-flex items-center gap-2"><Checkbox disabled defaultChecked /> Locked</label>
      <label className="inline-flex items-center gap-2"><Checkbox aria-invalid /> Required</label>
      <fieldset className="flex gap-3">
        <legend>View</legend>
        <label className="inline-flex items-center gap-2"><Radio name="view" defaultChecked /> List</label>
        <label className="inline-flex items-center gap-2"><Radio name="view" disabled /> Grid</label>
        <label className="inline-flex items-center gap-2"><Radio name="view" aria-invalid /> Table</label>
      </fieldset>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByRole("checkbox", { name: "Include" });
    await userEvent.tab();
    await expectFocusRing(box);
    await userEvent.keyboard(" ");
    await expect(box).toBeChecked();
    await userEvent.tab();
    const invalid = canvas.getByRole("checkbox", { name: "Required" });
    await expect(invalid).toHaveFocus();
    await expect(getComputedStyle(invalid).boxShadow).not.toBe("none");
    await userEvent.tab();
    await expectFocusRing(canvas.getByRole("radio", { name: "List" }));
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("radio", { name: "Table" })).toBeChecked();
  },
};
export const AllStatesDark: StoryObj = { ...AllStates, globals: { theme: "dark" } };

function AlignmentExamples() {
  return (
    <article className="inline-grid grid-cols-2 gap-6 bg-canvas p-6 text-fg">
      {["Checkbox", "Radio", "RadioGroupItem", "Switch"].map((name) => (
        <section key={name} className="grid gap-4 rounded-lg border border-line p-4">
          <h3 className="font-semibold">{name}</h3>
          {(["sm", "md", "lg"] as const).map((size) => (
            <div key={size} className="flex items-start gap-5">
              <code className="text-fg-muted">{size}</code>
              {[false, true].map((detail) => {
                const title = detail ? "同步设置" : "同步 Sync";
                const id = [name, size, title].join(" ");
                const control = {
                  Checkbox: <Checkbox size={size} defaultChecked />,
                  Radio: <Radio size={size} defaultChecked />,
                  RadioGroupItem: <RadioGroupItem size={size} value="sync" />,
                  Switch: <Switch size={size} defaultChecked />,
                }[name];
                const label = (
                  <label className={detail ? "inline-flex items-start gap-2" : undefined}>
                    {detail ? <span className="grid h-lh shrink-0 place-items-center">{control}</span> : control}
                    <span>
                      <strong className="block font-normal">{title}</strong>
                      {detail && <span className="block text-md text-fg-muted">自动保存更改</span>}
                    </span>
                  </label>
                );
                return name === "RadioGroupItem" ? (
                  <RadioGroup key={id} aria-label={id} defaultValue="sync">{label}</RadioGroup>
                ) : (
                  <div key={id}>{label}</div>
                );
              })}
            </div>
          ))}
        </section>
      ))}
    </article>
  );
}

function center(element: Element) {
  const rect = element.getBoundingClientRect();
  return rect.top + rect.height / 2;
}

export const Alignment: StoryObj = {
  render: AlignmentExamples,
  play: async ({ canvas }) => {
    for (const heading of canvas.getAllByRole("heading")) {
      const section = within(heading.parentElement!);
      const role = heading.textContent === "Checkbox" ? "checkbox" : heading.textContent === "Switch" ? "switch" : "radio";
      for (const title of ["同步 Sync", "同步设置"]) {
        const controls = section.getAllByRole(role, { name: new RegExp(title) });
        await expect(controls).toHaveLength(3);
        for (const control of controls) {
          const text = within(control.closest("label")!).getByText(title);
          await expect(Math.abs(center(control) - center(text))).toBeLessThanOrEqual(1);
          if (control.firstElementChild) {
            await expect(center(control.firstElementChild)).toBe(center(control));
          }
        }
      }
    }
  },
};
export const AlignmentDark: StoryObj = { ...Alignment, globals: { theme: "dark" } };
