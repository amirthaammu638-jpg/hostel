import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, AlertCircle } from "lucide-react";

interface StatusBadgeProps {
  status: "Pending" | "In Progress" | "Resolved";
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const variants = {
    Pending: {
      variant: "destructive" as const,
      icon: AlertCircle,
      text: "Pending",
    },
    "In Progress": {
      variant: "default" as const,
      icon: Clock,
      text: "In Progress",
    },
    Resolved: {
      variant: "default" as const,
      icon: CheckCircle,
      text: "Resolved",
    },
  };

  const { variant, icon: Icon, text } = variants[status];
  const isResolved = status === "Resolved";
  const isInProgress = status === "In Progress";

  return (
    <Badge
      variant={variant}
      className={`flex items-center gap-1.5 ${
        isResolved
          ? "bg-success text-success-foreground hover:bg-success/90"
          : isInProgress
          ? "bg-warning text-warning-foreground hover:bg-warning/90"
          : ""
      }`}
    >
      <Icon className="h-3.5 w-3.5" />
      {text}
    </Badge>
  );
};
