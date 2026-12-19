export const dialogPanel =
  "fixed inset-x-6 top-1/2 z-dialog mx-auto flex max-w-120 dialog-height overflow-y-auto -translate-y-1/2 flex-col gap-4 rounded-2xl border border-line bg-overlay p-5 text-fg shadow-dialog outline-none";
export const floatingPanel =
  "z-dropdown overflow-y-auto rounded-xl border border-line bg-overlay text-fg shadow-overlay outline-none";

export const menuItem =
  "flex cursor-pointer select-none items-center gap-2 rounded-md px-2 py-1.5 outline-none data-highlighted:bg-selected data-disabled:pointer-events-none data-disabled:opacity-50";

export const backdrops = {
  opaque: "bg-backdrop",
  transparent: "bg-transparent",
  blur: "bg-backdrop backdrop-blur-xs",
};
export type BackdropProps = { backdrop?: keyof typeof backdrops };
