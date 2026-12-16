"use client";

import type { ComponentPropsWithoutRef } from "react";
import { trackOutboundClick, type OutboundClickTarget } from "@/lib/analytics";

type OutboundLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
  event: OutboundClickTarget;
  properties?: Record<string, string>;
};

export function OutboundLink({ href, event, properties, children, ...props }: OutboundLinkProps) {
  return (
    <a
      {...props}
      href={href}
      onClick={() => trackOutboundClick(event, { url: href, ...properties })}
    >
      {children}
    </a>
  );
}
