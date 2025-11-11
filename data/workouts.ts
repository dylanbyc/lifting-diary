import { db } from '@/db';
import { workouts, workoutExercises, userExercises } from '@/db/schema';
import { eq, and, gte, lt } from 'drizzle-orm';
import { auth } from '@clerk/nextjs/server';
import { startOfDay, addDays } from 'date-fns';

/**
 * Fetches workouts for the authenticated user on a specific date
 * Returns workouts with their associated exercises
 *
 * @param date - The date to fetch workouts for
 * @throws Error if user is not authenticated
 */
export async function getWorkoutsByDate(date: Date) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error('Unauthorized');
  }

  // Create UTC date boundaries for the selected calendar day
  // This ensures consistent timezone handling with timestamptz columns
  const dayStartUTC = new Date(Date.UTC(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    0, 0, 0, 0
  ));

  const dayEndUTC = new Date(Date.UTC(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    23, 59, 59, 999
  ));

  // Fetch workouts for the user on the specified date
  const userWorkouts = await db
    .select()
    .from(workouts)
    .where(
      and(
        eq(workouts.userId, userId),
        gte(workouts.startedAt, dayStartUTC),
        lt(workouts.startedAt, dayEndUTC)
      )
    )
    .orderBy(workouts.startedAt);

  // For each workout, fetch the associated exercises
  const workoutsWithExercises = await Promise.all(
    userWorkouts.map(async (workout) => {
      const exercises = await db
        .select({
          id: workoutExercises.id,
          exerciseName: userExercises.name,
          order: workoutExercises.order,
        })
        .from(workoutExercises)
        .innerJoin(
          userExercises,
          eq(workoutExercises.exerciseId, userExercises.id)
        )
        .where(
          and(
            eq(workoutExercises.workoutId, workout.id),
            eq(userExercises.userId, userId)
          )
        )
        .orderBy(workoutExercises.order);

      return {
        ...workout,
        exercises: exercises.map((e) => e.exerciseName),
      };
    })
  );

  return workoutsWithExercises;
}
