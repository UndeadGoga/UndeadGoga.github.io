import type { ReactNode } from "react";

type PendingActionProps = {
  children: ReactNode;
  detail: string;
};

export function PendingAction({ children, detail }: PendingActionProps) {
  return (
    <span className="pending-action" role="status" title={detail}>
      {children}
    </span>
  );
}
