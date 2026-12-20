import { useRef, useState, type ComponentProps, type ReactNode } from "react";
import { Upload, Paperclip, X } from "lucide-react";
import { Icon } from "../icon/icon";
import { IconButton } from "../icon-button/icon-button";
import { cn } from "../../lib/cn";
import { focusRing } from "../../lib/focus";
export type FileDropzoneProps = {
  label: string;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  onFiles: (files: File[]) => void;
  className?: string;
};
export function FileDropzone({
  label,
  accept,
  multiple = false,
  disabled = false,
  onFiles,
  className,
}: FileDropzoneProps) {
  const input = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  function receive(list: FileList | null) {
    if (disabled || !list) return;
    const rules = accept
      ?.toLowerCase()
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const files = Array.from(list).filter(
      (f) =>
        !rules?.length ||
        rules.some((r) =>
          r.startsWith(".")
            ? f.name.toLowerCase().endsWith(r)
            : r.endsWith("/*")
              ? f.type.startsWith(r.slice(0, -1))
              : f.type === r,
        ),
    );
    if (files.length) onFiles(multiple ? files : files.slice(0, 1));
  }
  return (
    <>
      <input
        hidden
        ref={input}
        type="file"
        aria-label={label}
        disabled={disabled}
        multiple={multiple}
        accept={accept}
        onChange={(e) => {
          receive(e.currentTarget.files);
          e.currentTarget.value = "";
        }}
      />
      <button
        type="button"
        data-slot="file-dropzone"
        disabled={disabled}
        onClick={() => input.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(!disabled);
        }}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDrag(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          receive(e.dataTransfer.files);
        }}
        className={cn(
          "flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-line p-5 text-md disabled:opacity-50 enabled:hover:bg-selected",
          focusRing,
          drag && !disabled && "border-accent bg-accent-soft enabled:hover:bg-accent-soft",
          className,
        )}
      >
        <Icon icon={Upload} />
        {label}
      </button>
    </>
  );
}
export type AttachmentListProps = ComponentProps<"ul">;
export function AttachmentList({ className, ...props }: AttachmentListProps) {
  return <ul {...props} data-slot="attachment-list" className={cn("grid w-full min-w-0 gap-2", className)} />;
}
export type AttachmentItemProps = {
  name: string;
  meta?: ReactNode;
  status?: ReactNode;
  className?: string;
} & ({ onRemove: () => void; removeLabel: string } | { onRemove?: never; removeLabel?: never });
export function AttachmentItem({
  name,
  meta,
  status,
  onRemove,
  removeLabel,
  className,
}: AttachmentItemProps) {
  return (
    <li
      data-slot="attachment-item"
      className={cn("flex min-w-0 items-center gap-2 rounded-lg bg-surface p-2 text-sm", className)}
    >
      <Icon icon={Paperclip} />
      <span className="min-w-0 flex-1">
        <span className="block truncate" title={name}>
          {name}
        </span>
        <span className="text-fg-muted">{meta}</span>
      </span>
      {status}
      {onRemove && (
        <IconButton size="sm" label={removeLabel} onClick={onRemove}>
          <Icon icon={X} />
        </IconButton>
      )}
    </li>
  );
}
