import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, PieChart, Activity } from "lucide-react";

interface ApplicationStats {
  applied: number;
  interview: number;
  offer: number;
  rejected: number;
}

interface ProgressTrackerProps {
  stats?: ApplicationStats;
  responseRate?: number;
  interviewRate?: number;
  offerRate?: number;
  weeklyActivity?: number[];
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({
  stats = {
    applied: 25,
    interview: 10,
    offer: 2,
    rejected: 8,
  },
  responseRate = 72,
  interviewRate = 40,
  offerRate = 20,
  weeklyActivity = [5, 8, 12, 7, 10, 6, 4],
}) => {
  const total = stats.applied + stats.interview + stats.offer + stats.rejected;

  // Calculate percentages for the pipeline visualization
  const appliedPercent = Math.round((stats.applied / total) * 100) || 0;
  const interviewPercent = Math.round((stats.interview / total) * 100) || 0;
  const offerPercent = Math.round((stats.offer / total) * 100) || 0;
  const rejectedPercent = Math.round((stats.rejected / total) * 100) || 0;

  return (
    <Card className="w-full bg-white">
      <CardHeader>
        <CardTitle className="text-xl font-semibold">
          Application Progress
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="pipeline">
          <TabsList className="mb-4">
            <TabsTrigger value="pipeline" className="flex items-center gap-2">
              <BarChart className="h-4 w-4" />
              Pipeline
            </TabsTrigger>
            <TabsTrigger value="rates" className="flex items-center gap-2">
              <PieChart className="h-4 w-4" />
              Success Rates
            </TabsTrigger>
            <TabsTrigger value="activity" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Activity
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pipeline" className="space-y-4">
            <div className="grid grid-cols-4 gap-4 text-center mb-2">
              <div>
                <span className="text-2xl font-bold">{stats.applied}</span>
                <p className="text-sm text-muted-foreground">Applied</p>
              </div>
              <div>
                <span className="text-2xl font-bold">{stats.interview}</span>
                <p className="text-sm text-muted-foreground">Interviews</p>
              </div>
              <div>
                <span className="text-2xl font-bold">{stats.offer}</span>
                <p className="text-sm text-muted-foreground">Offers</p>
              </div>
              <div>
                <span className="text-2xl font-bold">{stats.rejected}</span>
                <p className="text-sm text-muted-foreground">Rejected</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Applied</span>
                <span>{appliedPercent}%</span>
              </div>
              <Progress value={appliedPercent} className="h-2 bg-blue-100" />

              <div className="flex justify-between text-sm">
                <span>Interview</span>
                <span>{interviewPercent}%</span>
              </div>
              <Progress
                value={interviewPercent}
                className="h-2 bg-purple-100"
              />

              <div className="flex justify-between text-sm">
                <span>Offer</span>
                <span>{offerPercent}%</span>
              </div>
              <Progress value={offerPercent} className="h-2 bg-green-100" />

              <div className="flex justify-between text-sm">
                <span>Rejected</span>
                <span>{rejectedPercent}%</span>
              </div>
              <Progress value={rejectedPercent} className="h-2 bg-red-100" />
            </div>
          </TabsContent>

          <TabsContent value="rates" className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center justify-center p-4 border rounded-lg">
                <div className="relative w-20 h-20 flex items-center justify-center">
                  <svg className="w-20 h-20 transform -rotate-90">
                    <circle
                      cx="40"
                      cy="40"
                      r="36"
                      fill="transparent"
                      stroke="#e2e8f0"
                      strokeWidth="8"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="36"
                      fill="transparent"
                      stroke="#3b82f6"
                      strokeWidth="8"
                      strokeDasharray={`${(2 * Math.PI * 36 * responseRate) / 100} ${(2 * Math.PI * 36 * (100 - responseRate)) / 100}`}
                    />
                  </svg>
                  <span className="absolute text-lg font-bold">
                    {responseRate}%
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium">Response Rate</p>
              </div>

              <div className="flex flex-col items-center justify-center p-4 border rounded-lg">
                <div className="relative w-20 h-20 flex items-center justify-center">
                  <svg className="w-20 h-20 transform -rotate-90">
                    <circle
                      cx="40"
                      cy="40"
                      r="36"
                      fill="transparent"
                      stroke="#e2e8f0"
                      strokeWidth="8"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="36"
                      fill="transparent"
                      stroke="#8b5cf6"
                      strokeWidth="8"
                      strokeDasharray={`${(2 * Math.PI * 36 * interviewRate) / 100} ${(2 * Math.PI * 36 * (100 - interviewRate)) / 100}`}
                    />
                  </svg>
                  <span className="absolute text-lg font-bold">
                    {interviewRate}%
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium">Interview Rate</p>
              </div>

              <div className="flex flex-col items-center justify-center p-4 border rounded-lg">
                <div className="relative w-20 h-20 flex items-center justify-center">
                  <svg className="w-20 h-20 transform -rotate-90">
                    <circle
                      cx="40"
                      cy="40"
                      r="36"
                      fill="transparent"
                      stroke="#e2e8f0"
                      strokeWidth="8"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="36"
                      fill="transparent"
                      stroke="#10b981"
                      strokeWidth="8"
                      strokeDasharray={`${(2 * Math.PI * 36 * offerRate) / 100} ${(2 * Math.PI * 36 * (100 - offerRate)) / 100}`}
                    />
                  </svg>
                  <span className="absolute text-lg font-bold">
                    {offerRate}%
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium">Offer Rate</p>
              </div>
            </div>

            <div className="p-4 border rounded-lg">
              <h3 className="text-sm font-medium mb-2">Application Insights</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center">
                  <span className="w-3 h-3 rounded-full bg-blue-500 mr-2"></span>
                  <span>You've applied to {total} jobs in total</span>
                </li>
                <li className="flex items-center">
                  <span className="w-3 h-3 rounded-full bg-purple-500 mr-2"></span>
                  <span>
                    {stats.interview} applications led to interviews (
                    {interviewRate}%)
                  </span>
                </li>
                <li className="flex items-center">
                  <span className="w-3 h-3 rounded-full bg-green-500 mr-2"></span>
                  <span>
                    {stats.offer} interviews resulted in offers ({offerRate}%)
                  </span>
                </li>
              </ul>
            </div>
          </TabsContent>

          <TabsContent value="activity" className="space-y-4">
            <div className="p-4 border rounded-lg">
              <h3 className="text-sm font-medium mb-4">
                Weekly Application Activity
              </h3>
              <div className="flex items-end h-40 gap-2">
                {weeklyActivity.map((count, index) => {
                  const height = (count / Math.max(...weeklyActivity)) * 100;
                  return (
                    <div
                      key={index}
                      className="flex flex-col items-center flex-1"
                    >
                      <div
                        className="w-full bg-blue-500 rounded-t-sm"
                        style={{ height: `${height}%` }}
                      ></div>
                      <span className="text-xs mt-1">
                        {["M", "T", "W", "T", "F", "S", "S"][index]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg">
                <h3 className="text-sm font-medium mb-2">Most Active Day</h3>
                <p className="text-2xl font-bold">Wednesday</p>
                <p className="text-sm text-muted-foreground">12 applications</p>
              </div>
              <div className="p-4 border rounded-lg">
                <h3 className="text-sm font-medium mb-2">Average Per Week</h3>
                <p className="text-2xl font-bold">
                  {Math.round(
                    weeklyActivity.reduce((sum, count) => sum + count, 0) /
                      weeklyActivity.length,
                  )}
                </p>
                <p className="text-sm text-muted-foreground">applications</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default ProgressTracker;
