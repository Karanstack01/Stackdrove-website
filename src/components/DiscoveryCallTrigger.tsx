"use client";

import { useDiscoveryCall } from "@/components/DiscoveryCallProvider";

interface DiscoveryCallTriggerProps {
  children: React.ReactNode;
  className?: string;
  defaultService?: string;
  sourceLabel?: string;
  onBeforeOpen?: () => void;
}

export function DiscoveryCallTrigger({
  children,
  className = "",
  defaultService,
  sourceLabel,
  onBeforeOpen,
}: DiscoveryCallTriggerProps) {
  const { openDiscoveryModal } = useDiscoveryCall();

  return (
    <button
      type="button"
      onClick={() => {
        onBeforeOpen?.();
        openDiscoveryModal(defaultService, sourceLabel);
      }}
      className={className}
    >
      {children}
    </button>
  );
}
