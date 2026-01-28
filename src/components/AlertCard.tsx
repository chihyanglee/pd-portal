import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle, AlertCircle, Info } from "lucide-react";

type AlertType = "warning" | "error" | "info";

interface AlertCardProps {
  type: AlertType;
  title: string;
  children: React.ReactNode;
}

const icons: Record<AlertType, React.ReactNode> = {
  warning: <AlertTriangle className="h-4 w-4" />,
  error: <AlertCircle className="h-4 w-4" />,
  info: <Info className="h-4 w-4" />,
};

const variants: Record<AlertType, "default" | "destructive"> = {
  warning: "default",
  error: "destructive",
  info: "default",
};

export function AlertCard({ type, title, children }: AlertCardProps) {
  return (
    <Alert variant={variants[type]}>
      {icons[type]}
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  );
}
