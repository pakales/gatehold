import type { Metadata } from "next";
import { GateholdDashboard } from "./GateholdDashboard";

export const metadata: Metadata = {
  // A layout's title template does not apply to a page in the same route
  // segment, so the full title is spelled out to keep the rendered title
  // unchanged.
  title: {
    absolute: "Gatehold — Local clearance for parallel coding agents — GATEHOLD",
  },
  description:
    "Two keys to start. Verified cleanup to release. Prevent overlapping work before cooperative coding agents share one machine.",
};

export default function Home() {
  return <GateholdDashboard />;
}
