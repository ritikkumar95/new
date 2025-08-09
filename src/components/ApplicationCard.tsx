import React from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Calendar, Edit, Mail, MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ApplicationCardProps {
  id?: string;
  company?: string;
  position?: string;
  dateApplied?: string;
  status?: "Applied" | "Interview" | "Offer" | "Rejected";
  logo?: string;
  contactName?: string;
  contactEmail?: string;
  onEdit?: (id: string) => void;
  onScheduleFollowUp?: (id: string) => void;
  onChangeStatus?: (id: string, status: string) => void;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "Applied":
      return "bg-blue-100 text-blue-800 hover:bg-blue-200";
    case "Interview":
      return "bg-purple-100 text-purple-800 hover:bg-purple-200";
    case "Offer":
      return "bg-green-100 text-green-800 hover:bg-green-200";
    case "Rejected":
      return "bg-red-100 text-red-800 hover:bg-red-200";
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-200";
  }
};

const ApplicationCard: React.FC<ApplicationCardProps> = ({
  id = "1",
  company = "Example Company",
  position = "Software Developer",
  dateApplied = "2023-06-15",
  status = "Applied",
  logo = "",
  contactName = "John Doe",
  contactEmail = "john.doe@example.com",
  onEdit = () => {},
  onScheduleFollowUp = () => {},
  onChangeStatus = () => {},
}) => {
  // Format the date to be more readable
  const formattedDate = new Date(dateApplied).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  // Get company initials for avatar fallback
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  };

  return (
    <Card className="w-full max-w-[280px] h-[220px] overflow-hidden bg-white">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Avatar className="h-8 w-8">
              <AvatarImage
                src={
                  logo ||
                  `https://api.dicebear.com/7.x/initials/svg?seed=${company}`
                }
                alt={company}
              />
              <AvatarFallback>{getInitials(company)}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-medium text-sm truncate max-w-[160px]">
                {company}
              </h3>
              <p className="text-xs text-muted-foreground truncate max-w-[160px]">
                {position}
              </p>
            </div>
          </div>
          <Badge className={getStatusColor(status)}>{status}</Badge>
        </div>
      </CardHeader>
      <CardContent className="pb-2">
        <div className="flex items-center text-xs text-muted-foreground mb-2">
          <Calendar className="h-3 w-3 mr-1" />
          <span>Applied: {formattedDate}</span>
        </div>

        {contactName && (
          <div className="text-xs mb-1">
            <span className="font-medium">Contact:</span> {contactName}
          </div>
        )}

        {contactEmail && (
          <div className="text-xs truncate">
            <span className="font-medium">Email:</span> {contactEmail}
          </div>
        )}
      </CardContent>
      <CardFooter className="pt-2">
        <div className="flex justify-between w-full">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="sm" onClick={() => onEdit(id)}>
                  <Edit className="h-3 w-3 mr-1" /> Edit
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Edit application details</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onScheduleFollowUp(id)}
                >
                  <Mail className="h-3 w-3 mr-1" /> Follow Up
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Schedule a follow-up email</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <DropdownMenu>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Change application status</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onChangeStatus(id, "Applied")}>
                Mark as Applied
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onChangeStatus(id, "Interview")}>
                Mark as Interview
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onChangeStatus(id, "Offer")}>
                Mark as Offer
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onChangeStatus(id, "Rejected")}>
                Mark as Rejected
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardFooter>
    </Card>
  );
};

export default ApplicationCard;
