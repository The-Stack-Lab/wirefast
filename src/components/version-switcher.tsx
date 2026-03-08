"use client";

interface VersionSwitcherProps {
  versions: number[];
  current: number;
  onChange: (version: number) => void;
}

export default function VersionSwitcher({
  versions,
  current,
  onChange,
}: VersionSwitcherProps) {
  if (versions.length <= 1) return null;

  return (
    <select
      value={current}
      onChange={(e) => onChange(Number(e.target.value))}
      className="rounded-md border border-stone-200 bg-white px-2 py-1 text-xs text-stone-700 focus:outline-none focus:border-stone-400"
    >
      {versions.map((v) => (
        <option key={v} value={v}>
          v{v}
        </option>
      ))}
    </select>
  );
}
