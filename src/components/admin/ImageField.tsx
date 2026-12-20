"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";

export function ImageField({
  label,
  urlName,
  fileName,
  defaultUrl,
  round = false,
}: {
  label: string;
  urlName: string;
  fileName: string;
  defaultUrl: string;
  round?: boolean;
}) {
  const [url, setUrl] = useState(defaultUrl);
  const [preview, setPreview] = useState(defaultUrl);
  return (
    <div>
      <span className="label">{label}</span>
      <div className="flex items-start gap-4">
        <div
          className={`grid size-20 shrink-0 place-items-center overflow-hidden border border-line bg-bg text-xs text-muted ${round ? "rounded-full" : "rounded-2xl"}`}
        >
          {preview ? <img src={preview} alt="" className="size-full object-cover" /> : "None"}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <input
            name={urlName}
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setPreview(e.target.value);
            }}
            placeholder="https://… image URL"
            className="field"
          />
          <input
            type="file"
            name={fileName}
            accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setPreview(URL.createObjectURL(f));
            }}
            className="block w-full text-sm text-muted file:mr-3 file:rounded-full file:border-0 file:bg-accent-soft file:px-4 file:py-2 file:text-sm file:font-medium file:text-accent hover:file:opacity-90"
          />
          <p className="text-xs text-muted">Paste a URL or upload an image (up to 4 MB). An upload replaces the URL.</p>
        </div>
      </div>
    </div>
  );
}
