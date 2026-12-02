"use client";

import { Button } from "@/components/ui/Button";

import { Eye, EyeOff } from "lucide-react";

type AuthPasswordToggleProps = {
  show: boolean;
  hideLabel: string;
  showLabel: string;
  onToggle: () => void;
};

export function AuthPasswordToggle({
  show,
  hideLabel,
  showLabel,
  onToggle,
}: AuthPasswordToggleProps) {
  return (
    <Button variant="unstyled"
      type="button"
      className="toggle-password"
      data-btn-motion="off"
      tabIndex={-1}
      aria-label={show ? hideLabel : showLabel}
      onClick={onToggle}
    >
      {show ? (
        <EyeOff className="size-4" aria-hidden />
      ) : (
        <Eye className="size-4" aria-hidden />
      )}
    </Button>
  );
}
