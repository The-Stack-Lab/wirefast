"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import PromptInput from "@/components/prompt-input";

export default function NewProject() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate(prompt: string) {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Generation failed");
      }

      const data = await res.json();
      router.push(`/p/${data.slug}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">
          New wireframe
        </h1>
        <p className="mt-2 text-sm text-stone-500">
          Describe the screen, flow, or layout you want to wireframe.
        </p>
      </div>
      <PromptInput
        onSubmit={handleGenerate}
        loading={loading}
        placeholder="e.g. A dashboard with a sidebar nav, header with search, main content area with a data table, and a detail panel that slides in from the right"
      />
      {error && (
        <div className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}
    </div>
  );
}
