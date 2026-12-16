import { track } from "@vercel/analytics";

export type OutboundClickTarget =
  | "contact"
  | "footer_source"
  | "project_demo"
  | "project_source"
  | "resume";

export function trackOutboundClick(
  target: OutboundClickTarget,
  properties?: Record<string, string>
) {
  track("Outbound Click", {
    target,
    ...properties
  });
}
