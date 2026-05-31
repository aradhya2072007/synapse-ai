"use client";

import type { LucideProps } from "lucide-react";
import dynamicIconImports from "lucide-react/dynamicIconImports";
import dynamic from "next/dynamic";
import { memo } from "react";

// Map PascalCase / camelCase icon names to lucide's kebab-case keys.
// e.g. "FileCode2" → "file-code-2", "BarChart3" → "bar-chart-3"
function toKebabCase(str: string): string {
  return str
    // Insert hyphen before uppercase letters that follow lowercase letters
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    // Insert hyphen between letters and numbers
    .replace(/([a-zA-Z])(\d)/g, "$1-$2")
    .toLowerCase();
}

type IconImports = typeof dynamicIconImports;
type IconKey = keyof IconImports;

// Cache dynamic components to avoid re-importing on each render
const iconCache = new Map<string, React.ComponentType<LucideProps>>();

interface DynamicIconProps extends LucideProps {
  name: string;
}

export const DynamicIcon = memo(function DynamicIcon({
  name,
  ...props
}: DynamicIconProps) {
  const key = toKebabCase(name) as IconKey;
  const resolvedKey: IconKey = key in dynamicIconImports ? key : "circle";

  if (!iconCache.has(resolvedKey)) {
    const importer = dynamicIconImports[resolvedKey];
    iconCache.set(
      resolvedKey,
      dynamic(importer as Parameters<typeof dynamic>[0]) as React.ComponentType<LucideProps>
    );
  }

  const Icon = iconCache.get(resolvedKey)!;
  return <Icon {...props} />;
});
