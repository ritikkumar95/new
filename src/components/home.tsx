import React, { useState } from "react";
import { Plus, Bell, User } from "lucide-react";
import { Button } from "./ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import ApplicationList from "./ApplicationList";
import ApplicationForm from "./ApplicationForm";
import ProgressTracker from "./ProgressTracker";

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

interface ApplicationData {
  id?: string;
  company: string;
  position: string;
  dateApplied: Date;
  contactName: string;
  contactEmail: string;
  status: "Applied" | "Interview" | "Offer" | "Rejected";
  notes: string;
  followUp: boolean;
  followUpDate?: Date;
  followUpTemplate?: string;
}

const Home = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [applications, setApplications] = useState<Application[]>([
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
  ]);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "interview",
      company: "Acme Inc",
      date: "2023-06-15",
      time: "14:00",
    },
    { id: 2, type: "followup", company: "Tech Solutions", date: "2023-06-16" },
  ]);

  const applicationStats = {
    applied: applications.filter((app) => app.status === "Applied").length,
    interview: applications.filter((app) => app.status === "Interview").length,
    offer: applications.filter((app) => app.status === "Offer").length,
    rejected: applications.filter((app) => app.status === "Rejected").length,
  };

  const handleAddApplication = () => {
    setIsFormOpen(true);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
  };

  const handleFormSubmit = (data: ApplicationData) => {
    const newApplication: Application = {
      id: Date.now().toString(),
      company: data.company,
      position: data.position,
      dateApplied: data.dateApplied.toISOString().split("T")[0],
      status: data.status,
      contactName: data.contactName,
      contactEmail: data.contactEmail,
      notes: data.notes,
      followUpDate: data.followUpDate
        ? data.followUpDate.toISOString().split("T")[0]
        : undefined,
      logo: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.company}`,
    };

    setApplications((prev) => [...prev, newApplication]);
    setIsFormOpen(false);
  };

  const handleEditApplication = (id: string) => {
    // TODO: Implement edit functionality
    console.log("Edit application:", id);
  };

  const handleDeleteApplication = (id: string) => {
    setApplications((prev) => prev.filter((app) => app.id !== id));
  };

  const handleStatusChange = (id: string, status: Application["status"]) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status } : app)),
    );
  };

  const handleScheduleFollowUp = (id: string) => {
    // TODO: Implement follow-up scheduling
    console.log("Schedule follow-up for:", id);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <h1 className="text-xl font-bold">Job Application Tracker</h1>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              {notifications.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                  {notifications.length}
                </span>
              )}
            </Button>
            <Avatar>
              <AvatarImage
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=user123"
                alt="User"
              />
              <AvatarFallback>US</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <main className="container py-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4 mb-6">
          <Card className="p-4 flex flex-col items-center justify-center bg-blue-50">
            <p className="text-sm font-medium text-muted-foreground">Applied</p>
            <h2 className="text-3xl font-bold">{applicationStats.applied}</h2>
          </Card>
          <Card className="p-4 flex flex-col items-center justify-center bg-purple-50">
            <p className="text-sm font-medium text-muted-foreground">
              Interviews
            </p>
            <h2 className="text-3xl font-bold">{applicationStats.interview}</h2>
          </Card>
          <Card className="p-4 flex flex-col items-center justify-center bg-green-50">
            <p className="text-sm font-medium text-muted-foreground">Offers</p>
            <h2 className="text-3xl font-bold">{applicationStats.offer}</h2>
          </Card>
          <Card className="p-4 flex flex-col items-center justify-center bg-red-50">
            <p className="text-sm font-medium text-muted-foreground">
              Rejected
            </p>
            <h2 className="text-3xl font-bold">{applicationStats.rejected}</h2>
          </Card>
        </div>

        {/* Progress Tracker */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Application Progress</h2>
          <ProgressTracker stats={applicationStats} />
        </section>

        {/* Application List with Tabs */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Applications</h2>
            <Button onClick={handleAddApplication}>
              <Plus className="mr-2 h-4 w-4" /> Add Application
            </Button>
          </div>

          <Tabs
            defaultValue="all"
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="mb-4">
              <TabsTrigger value="all">
                All
                <Badge variant="secondary" className="ml-2">
                  {applicationStats.applied +
                    applicationStats.interview +
                    applicationStats.offer +
                    applicationStats.rejected}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="applied">
                Applied
                <Badge variant="secondary" className="ml-2">
                  {applicationStats.applied}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="interview">
                Interview
                <Badge variant="secondary" className="ml-2">
                  {applicationStats.interview}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="offer">
                Offer
                <Badge variant="secondary" className="ml-2">
                  {applicationStats.offer}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="rejected">
                Rejected
                <Badge variant="secondary" className="ml-2">
                  {applicationStats.rejected}
                </Badge>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-0">
              <ApplicationList
                applications={applications}
                onEditApplication={handleEditApplication}
                onDeleteApplication={handleDeleteApplication}
                onStatusChange={handleStatusChange}
                onScheduleFollowUp={handleScheduleFollowUp}
              />
            </TabsContent>
            <TabsContent value="applied" className="mt-0">
              <ApplicationList
                applications={applications.filter(
                  (app) => app.status === "Applied",
                )}
                onEditApplication={handleEditApplication}
                onDeleteApplication={handleDeleteApplication}
                onStatusChange={handleStatusChange}
                onScheduleFollowUp={handleScheduleFollowUp}
              />
            </TabsContent>
            <TabsContent value="interview" className="mt-0">
              <ApplicationList
                applications={applications.filter(
                  (app) => app.status === "Interview",
                )}
                onEditApplication={handleEditApplication}
                onDeleteApplication={handleDeleteApplication}
                onStatusChange={handleStatusChange}
                onScheduleFollowUp={handleScheduleFollowUp}
              />
            </TabsContent>
            <TabsContent value="offer" className="mt-0">
              <ApplicationList
                applications={applications.filter(
                  (app) => app.status === "Offer",
                )}
                onEditApplication={handleEditApplication}
                onDeleteApplication={handleDeleteApplication}
                onStatusChange={handleStatusChange}
                onScheduleFollowUp={handleScheduleFollowUp}
              />
            </TabsContent>
            <TabsContent value="rejected" className="mt-0">
              <ApplicationList
                applications={applications.filter(
                  (app) => app.status === "Rejected",
                )}
                onEditApplication={handleEditApplication}
                onDeleteApplication={handleDeleteApplication}
                onStatusChange={handleStatusChange}
                onScheduleFollowUp={handleScheduleFollowUp}
              />
            </TabsContent>
          </Tabs>
        </section>
      </main>

      {/* Application Form Modal */}
      <ApplicationForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSubmit={handleFormSubmit}
      />
    </div>
  );
};

export default Home;
