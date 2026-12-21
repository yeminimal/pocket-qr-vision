import { useId, useState, type DragEvent } from "react";
import { Upload } from "lucide-react";
import type { PickedFile } from "@/components/qr/FilePreviewGrid";
import { ACCEPTED_TYPES, MAX_FILES } from "@/lib/qr/validate";

interface DropzoneProps {
  onFiles: (files: File[]) => void;
  selectedFiles: PickedFile[];
  disabled?: boolean;
}

export function Dropzone({ onFiles, selectedFiles, disabled }: DropzoneProps) {
  const inputId = useId();
  const [hover, setHover] = useState(false);

  const onDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setHover(false);
    if (disabled) return;
    const files = Array.from(e.dataTransfer.files ?? []);
    if (files.length) onFiles(files);
  };

  return (
    <label
      htmlFor={inputId}
      aria-disabled={disabled}
      onDragOver={(e) => {
        e.preventDefault();
        setHover(true);
      }}
      onDragLeave={() => setHover(false)}
      onDrop={onDrop}
      className={[
        "group mx-auto flex cursor-pointer flex-col items-center justify-center gap-5",
        "min-h-[200px] w-full rounded-2xl border-2 border-dashed p-8 text-center sm:h-[300px] sm:max-w-[300px] lg:h-[400px] lg:max-w-[400px]",
        "transition-all duration-300 ease-out",
        "focus-within:ring-ring focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-background focus-within:outline-none",
        hover
          ? "border-primary bg-accent shadow-[0_0_0_4px_color-mix(in_oklab,var(--color-primary)_18%,transparent)]"
          : "border-border hover:border-input hover:bg-accent/60",
        disabled ? "pointer-events-none opacity-60" : "",
      ].join(" ")}
    >
      <input
        id={inputId}
        type="file"
        multiple
        disabled={disabled}
        aria-label={`Upload up to ${MAX_FILES} images with QR codes`}
        accept={ACCEPTED_TYPES.join(",")}
        className="sr-only"
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);
          if (files.length) onFiles(files);
          e.target.value = "";
        }}
      />
      {selectedFiles.length > 0 ? (
        <>
          <div className="flex flex-wrap justify-center gap-2">
            {selectedFiles.slice(0, MAX_FILES).map((item) => (
              <img
                key={item.id}
                src={item.previewUrl}
                alt=""
                aria-hidden="true"
                className="h-16 w-16 rounded-lg border border-border object-cover"
              />
            ))}
          </div>
          <div className="space-y-2">
            <p role="status" className="text-[15px] font-light tracking-[-0.02em] text-foreground">
              {selectedFiles.length} {selectedFiles.length === 1 ? "photo" : "photos"} selected
            </p>
            <p className="font-mono text-xs tracking-[0.02em] text-muted-foreground">
              Click or drop to add more
            </p>
          </div>
        </>
      ) : (
        <>
          <Upload className="h-6 w-6 text-muted-foreground transition-colors group-hover:text-primary" />
          <div className="space-y-2">
            <p className="text-[15px] font-light tracking-[-0.02em] text-foreground">
              Drag up to {MAX_FILES} photos or click to browse
            </p>
            <p className="font-mono text-xs tracking-[0.02em] text-muted-foreground">
              JPG, PNG, WEBP. 10MB per file.
            </p>
          </div>
        </>
      )}
    </label>
  );
}
