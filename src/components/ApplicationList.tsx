import React, { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter } from "lucide-react";
import ApplicationCard from "./ApplicationCard";

interface Application {
  id: string;
  company: string;
  position: string;
  dateApplied: string;
  status: "Applied" | "Interview" | "Offer" | "Rejected";
  logo?: string;
  contactName?: string;
  contactEmail?: string;
  notes?: string;
  followUpDate?: string;
}

interface ApplicationListProps {
  applications?: Application[];
  onEditApplication?: (id: string) => void;
  onDeleteApplication?: (id: string) => void;
  onStatusChange?: (id: string, status: Application["status"]) => void;
  onScheduleFollowUp?: (id: string) => void;
}

const ApplicationList = ({
  applications = defaultApplications,
  onEditApplication = () => {},
  onDeleteApplication = () => {},
  onStatusChange = () => {},
  onScheduleFollowUp = () => {},
}: ApplicationListProps) => {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredApplications = applications.filter((app) => {
    // Filter by status tab
    if (activeTab !== "all" && app.status.toLowerCase() !== activeTab) {
      return false;
    }

    // Filter by search query
    if (
      searchQuery &&
      !(
        app.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.position.toLowerCase().includes(searchQuery.toLowerCase())
      )
    ) {
      return false;
    }

    return true;
  });

  const statusCounts = {
    all: applications.length,
    applied: applications.filter((app) => app.status === "Applied").length,
    interview: applications.filter((app) => app.status === "Interview").length,
    offer: applications.filter((app) => app.status === "Offer").length,
    rejected: applications.filter((app) => app.status === "Rejected").length,
  };

  return (
    <div className="w-full bg-background">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search companies or positions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            Sort by: Recent
          </Button>
        </div>
      </div>

      {filteredApplications.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredApplications.map((application) => (
            <ApplicationCard
              key={application.id}
              id={application.id}
              company={application.company}
              position={application.position}
              dateApplied={application.dateApplied}
              status={application.status}
              logo={application.logo}
              contactName={application.contactName}
              contactEmail={application.contactEmail}
              onEdit={() => onEditApplication(application.id)}
              onScheduleFollowUp={() => onScheduleFollowUp(application.id)}
              onChangeStatus={(id, status) =>
                onStatusChange(id, status as Application["status"])
              }
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="rounded-full bg-muted p-6 mb-4">
            <Search className="h-10 w-10 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium mb-2">No applications found</h3>
          <p className="text-muted-foreground mb-6">
            {searchQuery
              ? "Try adjusting your search or filters"
              : "Add your first job application to get started"}
          </p>
          <Button>Add Application</Button>
        </div>
      )}
    </div>
  );
};

// Default applications for demonstration
const defaultApplications: Application[] = [
  {
    id: "1",
    company: "Tech Solutions Inc.",
    position: "Frontend Developer",
    dateApplied: "2023-06-15",
    status: "Applied",
    logo: "https://api.dicebear.com/7.x/avataaars/svg?seed=TechSolutions",
    contactName: "Sarah Johnson",
    contactEmail: "sarah@techsolutions.com",
    notes:
      "Applied through company website. Position requires React experience.",
  },
  {
    id: "2",
    company: "Digital Innovations",
    position: "UX Designer",
    dateApplied: "2023-06-10",
    status: "Interview",
    logo: "https://api.dicebear.com/7.x/avataaars/svg?seed=DigitalInnovations",
    followUpDate: "2023-06-25",
  },
  {
    id: "3",
    company: "Global Software",
    position: "Full Stack Engineer",
    dateApplied: "2023-06-05",
    status: "Rejected",
    logo: "https://api.dicebear.com/7.x/avataaars/svg?seed=GlobalSoftware",
  },
  {
    id: "4",
    company: "Startup Ventures",
    position: "Product Manager",
    dateApplied: "2023-06-01",
    status: "Offer",
    logo: "https://api.dicebear.com/7.x/avataaars/svg?seed=StartupVentures",
    contactName: "Michael Chen",
    contactEmail: "michael@startupventures.com",
  },
  {
    id: "5",
    company: "Creative Media",
    position: "UI Developer",
    dateApplied: "2023-05-28",
    status: "Applied",
    logo: "https://api.dicebear.com/7.x/avataaars/svg?seed=CreativeMedia",
  },
  {
    id: "6",
    company: "Enterprise Solutions",
    position: "Backend Developer",
    dateApplied: "2023-05-25",
    status: "Interview",
    logo: "https://api.dicebear.com/7.x/avataaars/svg?seed=EnterpriseSolutions",
    followUpDate: "2023-06-20",
  },
];

export default ApplicationList;
