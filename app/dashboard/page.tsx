import { format, startOfDay } from "date-fns";
import { getWorkoutsByDate } from "@/data/workouts";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import DateSelector from "./components/DateSelector";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ date?: string }>;
}) {
  // Check authentication first
  const { userId } = await auth();

  if (!userId) {
    // Redirect to home page if not authenticated
    redirect("/");
  }

  // Parse date from URL or use current date
  const params = await searchParams;
  let selectedDate: Date;

  if (params.date) {
    // Parse date string as local date (YYYY-MM-DD)
    const [year, month, day] = params.date.split('-').map(Number);
    selectedDate = startOfDay(new Date(year, month - 1, day));
  } else {
    selectedDate = startOfDay(new Date());
  }

  // Fetch workouts for the selected date
  const workouts = await getWorkoutsByDate(selectedDate);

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
              <DateSelector selectedDate={selectedDate} />
            </CardContent>
          </Card>
        </div>

        {/* Workouts Section */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">
            Workouts for {format(selectedDate, "do MMM yyyy")}
          </h2>

          {workouts.length > 0 ? (
            <div className="space-y-4">
              {workouts.map((workout) => {
                const duration = workout.completedAt
                  ? Math.round(
                      (workout.completedAt.getTime() -
                        workout.startedAt.getTime()) /
                        60000
                    )
                  : null;

                return (
                  <Card key={workout.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">
                          {workout.name}
                        </CardTitle>
                        <span className="text-sm text-muted-foreground">
                          {format(workout.startedAt, "hh:mm a")}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {workout.exercises.length > 0 && (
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
                        )}
                        {duration && (
                          <div>
                            <p className="text-sm text-muted-foreground">
                              Duration: {duration} min
                            </p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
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
