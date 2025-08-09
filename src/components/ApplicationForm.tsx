import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { format } from "date-fns";
import { CalendarIcon, ChevronDown } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Checkbox } from "./ui/checkbox";

interface ApplicationFormProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onSubmit?: (data: ApplicationData) => void;
  initialData?: ApplicationData;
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

const emailTemplates = [
  {
    id: "template1",
    name: "Application Follow-up",
    content:
      "Dear [Contact Name],\n\nI hope this email finds you well. I wanted to follow up on my application for the [Position] role at [Company] that I submitted on [Date Applied].\n\nI remain very interested in the opportunity and would appreciate any update you can provide regarding the status of my application.\n\nThank you for your time and consideration.\n\nBest regards,\n[Your Name]",
  },
  {
    id: "template2",
    name: "Interview Thank You",
    content:
      "Dear [Contact Name],\n\nThank you for taking the time to interview me for the [Position] position at [Company]. I enjoyed our conversation and learning more about the role and the company.\n\nAfter our discussion, I am even more excited about the opportunity to join your team and contribute to [specific project or company goal discussed].\n\nPlease let me know if you need any additional information from me. I look forward to hearing from you about the next steps.\n\nBest regards,\n[Your Name]",
  },
  {
    id: "template3",
    name: "General Check-in",
    content:
      "Dear [Contact Name],\n\nI hope you are doing well. I am reaching out to check on the status of the [Position] role at [Company] that I applied for on [Date Applied].\n\nI remain very interested in the position and would appreciate any updates you can provide.\n\nThank you for your consideration.\n\nBest regards,\n[Your Name]",
  },
];

const ApplicationForm: React.FC<ApplicationFormProps> = ({
  open = true,
  onOpenChange = () => {},
  onSubmit = () => {},
  initialData,
}) => {
  const [formData, setFormData] = useState<ApplicationData>(
    initialData || {
      company: "",
      position: "",
      dateApplied: new Date(),
      contactName: "",
      contactEmail: "",
      status: "Applied",
      notes: "",
      followUp: false,
      followUpDate: undefined,
      followUpTemplate: "",
    },
  );

  const [selectedTemplate, setSelectedTemplate] = useState(emailTemplates[0]);
  const [customTemplate, setCustomTemplate] = useState("");

  const handleChange = (field: keyof ApplicationData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalData = {
      ...formData,
      followUpTemplate: formData.followUp
        ? customTemplate || selectedTemplate.content
        : undefined,
    };
    onSubmit(finalData);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <DialogTitle>
            {initialData ? "Edit Application" : "Add New Application"}
          </DialogTitle>
          <DialogDescription>
            {initialData
              ? "Update your job application details below."
              : "Fill in the details of your job application."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="company">Company</Label>
              <Input
                id="company"
                value={formData.company}
                onChange={(e) => handleChange("company", e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="position">Position</Label>
              <Input
                id="position"
                value={formData.position}
                onChange={(e) => handleChange("position", e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Date Applied</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.dateApplied ? (
                      format(formData.dateApplied, "PPP")
                    ) : (
                      <span>Pick a date</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={formData.dateApplied}
                    onSelect={(date) => handleChange("dateApplied", date)}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value) => handleChange("status", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Applied">Applied</SelectItem>
                  <SelectItem value="Interview">Interview</SelectItem>
                  <SelectItem value="Offer">Offer</SelectItem>
                  <SelectItem value="Rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="contactName">Contact Name</Label>
              <Input
                id="contactName"
                value={formData.contactName}
                onChange={(e) => handleChange("contactName", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contactEmail">Contact Email</Label>
              <Input
                id="contactEmail"
                type="email"
                value={formData.contactEmail}
                onChange={(e) => handleChange("contactEmail", e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
              className="min-h-[100px]"
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="followUp"
                checked={formData.followUp}
                onCheckedChange={(checked) => handleChange("followUp", checked)}
              />
              <Label htmlFor="followUp">Schedule Follow-up Email</Label>
            </div>

            {formData.followUp && (
              <div className="space-y-4 pl-6">
                <div className="space-y-2">
                  <Label>Follow-up Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {formData.followUpDate ? (
                          format(formData.followUpDate, "PPP")
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={formData.followUpDate}
                        onSelect={(date) => handleChange("followUpDate", date)}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>Email Template</Label>
                  <Tabs defaultValue="template" className="w-full">
                    <TabsList className="grid grid-cols-2">
                      <TabsTrigger value="template">Use Template</TabsTrigger>
                      <TabsTrigger value="custom">Custom Email</TabsTrigger>
                    </TabsList>
                    <TabsContent value="template" className="space-y-4">
                      <Select
                        onValueChange={(value) => {
                          const template = emailTemplates.find(
                            (t) => t.id === value,
                          );
                          if (template) setSelectedTemplate(template);
                        }}
                        defaultValue={emailTemplates[0].id}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select template" />
                        </SelectTrigger>
                        <SelectContent>
                          {emailTemplates.map((template) => (
                            <SelectItem key={template.id} value={template.id}>
                              {template.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      <div className="border rounded-md p-3 bg-gray-50">
                        <pre className="whitespace-pre-wrap text-sm">
                          {selectedTemplate.content}
                        </pre>
                      </div>
                    </TabsContent>
                    <TabsContent value="custom">
                      <Textarea
                        value={customTemplate}
                        onChange={(e) => setCustomTemplate(e.target.value)}
                        className="min-h-[200px]"
                        placeholder="Write your custom follow-up email here..."
                      />
                    </TabsContent>
                  </Tabs>
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">{initialData ? "Update" : "Save"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ApplicationForm;
