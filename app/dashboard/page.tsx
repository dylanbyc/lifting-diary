"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  const [date, setDate] = useState<Date>();

  // Initialize with current date after mount
  useEffect(() => {
    setDate(new Date());
  }, []);

  // Mock workout data for UI display
  const mockWorkouts = [
    {
      id: 1,
      name: "Morning Push Day",
      exercises: ["Bench Press", "Overhead Press", "Tricep Dips"],
      duration: "45 min",
      completedAt: "08:30 AM",
    },
    {
      id: 2,
      name: "Evening Cardio",
      exercises: ["Treadmill", "Cycling"],
      duration: "30 min",
      completedAt: "06:00 PM",
    },
  ];

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <h1 className="text-3xl font-bold mb-8">Workout Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-8">
        {/* Date Picker Section */}
        <div className="flex flex-col gap-4">
          <Card className="w-fit">
            <CardHeader>
              <CardTitle className="text-lg">Select Date</CardTitle>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md"
              />
            </CardContent>
          </Card>
        </div>

        {/* Workouts Section */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">
            Workouts for {date ? format(date, "do MMM yyyy") : "selected date"}
          </h2>

          {mockWorkouts.length > 0 ? (
            <div className="space-y-4">
              {mockWorkouts.map((workout) => (
                <Card key={workout.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{workout.name}</CardTitle>
                      <span className="text-sm text-muted-foreground">
                        {workout.completedAt}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">
                          Exercises
                        </p>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {workout.exercises.map((exercise, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary"
                            >
                              {exercise}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Duration: {workout.duration}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="pt-6">
                <p className="text-center text-muted-foreground">
                  No workouts logged for this date
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
