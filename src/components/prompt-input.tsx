"use client";

import { useState } from "react";

interface PromptInputProps {
  onSubmit: (prompt: string) => void;
  loading?: boolean;
  placeholder?: string;
  buttonText?: string;
}

export default function PromptInput({
  onSubmit,
  loading = false,
  placeholder = "Describe your wireframe...",
  buttonText = "Generate",
}: PromptInputProps) {
  const [value, setValue] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (value.trim() && !loading) {
      onSubmit(value.trim());
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        disabled={loading}
        rows={4}
        className="w-full resize-none rounded-lg border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:outline-none disabled:opacity-50"
        onKeyDown={(e) => {
          if (e.key === "Enter" && e.metaKey) {
            handleSubmit(e);
          }
        }}
      />
      <div className="flex items-center justify-between">
        <span className="text-xs text-stone-400">
          {loading ? "Generating... this takes 5-15 seconds" : "Cmd+Enter to submit"}
        </span>
        <button
          type="submit"
          disabled={!value.trim() || loading}
          className="rounded-lg bg-stone-900 px-5 py-2 text-sm font-semibold text-white hover:bg-stone-800 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {loading ? "Working..." : buttonText}
        </button>
      </div>
    </form>
  );
}
