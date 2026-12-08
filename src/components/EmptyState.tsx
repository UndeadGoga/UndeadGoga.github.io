import { Inbox } from "lucide-react";

type EmptyStateProps = {
  label: string;
  detail: string;
};

export function EmptyState({ label, detail }: EmptyStateProps) {
  return (
    <div className="empty-state" role="status">
      <Inbox size={22} aria-hidden="true" />
      <strong>{label}</strong>
      <p>{detail}</p>
    </div>
  );
}
