"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface EditorialButtonProps {
  name: string;
  isBeam?: boolean;
  containerClass?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

export function EditorialButton({
  name,
  isBeam = false,
  containerClass,
  onClick,
  type = "button",
}: EditorialButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={cn("group editorial-btn", containerClass)}
    >
      {isBeam && (
        <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
          <span className="bg-terminal-green absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
          <span className="bg-terminal-green relative inline-flex h-2.5 w-2.5 rounded-full" />
        </span>
      )}
      <span>{name}</span>
      <span className="classic-arrow-swap" aria-hidden="true">
        <ArrowUpRight className="size-3.5" strokeWidth={2} />
        <ArrowUpRight className="size-3.5" strokeWidth={2} />
      </span>
    </button>
  );
}

export interface EditorialAlertProps {
  type: "success" | "danger";
  text: string;
}

export function EditorialAlert({ type, text }: EditorialAlertProps) {
  const isDanger = type === "danger";
  return (
    <div className="fixed right-5 bottom-5 z-50 flex items-center justify-center">
      <div
        role="alert"
        className={cn(
          "border-editorial-muted bg-editorial-surface text-editorial-text-800 flex items-center rounded-md border p-4 leading-none shadow-2xl lg:inline-flex lg:rounded-full",
          isDanger ? "border-os-danger/60" : "border-editorial-accent-bright/60"
        )}
      >
        <p
          className={cn(
            "text-editorial-text mr-3 flex rounded-full px-2.5 py-1 text-xs font-semibold uppercase",
            isDanger ? "bg-os-danger" : "bg-editorial-accent"
          )}
        >
          {isDanger ? "Failed" : "Success"}
        </p>
        <p className="mr-2 text-left text-sm">{text}</p>
      </div>
    </div>
  );
}
