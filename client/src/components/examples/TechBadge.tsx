import { TechBadge } from "../TechBadge";

export default function TechBadgeExample() {
  return (
    <div className="p-8 flex flex-wrap gap-2">
      <TechBadge tech="React" />
      <TechBadge tech="TypeScript" />
      <TechBadge tech="Node.js" />
      <TechBadge tech="Python" />
      <TechBadge tech="Docker" />
      <TechBadge tech="AWS" />
    </div>
  );
}
