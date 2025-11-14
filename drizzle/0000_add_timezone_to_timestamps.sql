-- Migration: Add timezone awareness to all timestamp columns
-- This migration converts existing timestamp columns to timestamp with time zone
-- PostgreSQL will interpret existing values as being in the server's timezone

-- User Exercises Table
ALTER TABLE "user_exercises" ALTER COLUMN "created_at" SET DATA TYPE timestamp with time zone;
ALTER TABLE "user_exercises" ALTER COLUMN "updated_at" SET DATA TYPE timestamp with time zone;

-- Workouts Table
ALTER TABLE "workouts" ALTER COLUMN "started_at" SET DATA TYPE timestamp with time zone;
ALTER TABLE "workouts" ALTER COLUMN "completed_at" SET DATA TYPE timestamp with time zone;
ALTER TABLE "workouts" ALTER COLUMN "created_at" SET DATA TYPE timestamp with time zone;
ALTER TABLE "workouts" ALTER COLUMN "updated_at" SET DATA TYPE timestamp with time zone;

-- Workout Exercises Table
ALTER TABLE "workout_exercises" ALTER COLUMN "created_at" SET DATA TYPE timestamp with time zone;

-- Sets Table
ALTER TABLE "sets" ALTER COLUMN "created_at" SET DATA TYPE timestamp with time zone;
