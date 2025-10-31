import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "./StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, AlertCircle } from "lucide-react";
import { format } from "date-fns";

interface ComplaintCardProps {
  complaint: {
    id: string;
    title: string;
    description: string;
    category: string;
    urgency: string;
    status: "pending" | "in_progress" | "resolved";
    location?: string;
    created_at: string;
    admin_response?: string;
  };
  onClick?: () => void;
}

export const ComplaintCard = ({ complaint, onClick }: ComplaintCardProps) => {
  const urgencyColors: Record<string, string> = {
    low: "bg-muted text-muted-foreground",
    medium: "bg-warning/20 text-warning-foreground border-warning",
    high: "bg-destructive/20 text-destructive-foreground border-destructive",
  };

  return (
    <Card 
      className="transition-all hover:shadow-lg cursor-pointer animate-fade-in" 
      onClick={onClick}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <CardTitle className="text-lg">{complaint.title}</CardTitle>
            <CardDescription className="mt-1 flex items-center gap-2 text-sm">
              <Calendar className="h-3 w-3" />
              {format(new Date(complaint.created_at), "PPP")}
            </CardDescription>
          </div>
          <StatusBadge status={complaint.status} />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-2">{complaint.description}</p>
        
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="capitalize">
            {complaint.category.replace("_", " ")}
          </Badge>
          <Badge className={urgencyColors[complaint.urgency]}>
            <AlertCircle className="mr-1 h-3 w-3" />
            {complaint.urgency.charAt(0).toUpperCase() + complaint.urgency.slice(1)} Priority
          </Badge>
        </div>

        {complaint.location && (
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-3 w-3" />
            {complaint.location}
          </div>
        )}

        {complaint.admin_response && (
          <div className="mt-3 rounded-lg bg-muted p-3">
            <p className="text-xs font-semibold text-muted-foreground mb-1">Admin Response</p>
            <p className="text-sm">{complaint.admin_response}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
