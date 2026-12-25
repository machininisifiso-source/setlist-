import type { MovementPose } from "@/lib/types";

export default function CoachAvatar({ pose = "rest", size = 128 }: { pose?: MovementPose | "idle"; size?: number }) {
  return (
    <svg data-pose={pose} className="coach" width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="22" r="12" className="coach-head" />
      <rect x="52" y="36" width="16" height="34" rx="7" className="coach-torso" />
      <rect x="32" y="38" width="8" height="30" rx="4" className="coach-arm coach-arm-l" />
      <rect x="80" y="38" width="8" height="30" rx="4" className="coach-arm coach-arm-r" />
      <rect x="48" y="68" width="8" height="34" rx="4" className="coach-leg coach-leg-l" />
      <rect x="64" y="68" width="8" height="34" rx="4" className="coach-leg coach-leg-r" />
    </svg>
  );
}
