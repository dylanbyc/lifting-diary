# Data Fetching Standards

## ⚠️ CRITICAL: Server-Side Data Fetching ONLY

**ALL data fetching in this application MUST be done via Server Components.**

### Allowed Data Fetching Method

✅ **Server Components ONLY**
- Fetch data directly in Server Components
- Use async/await in component functions
- Data is fetched on the server before rendering

### Prohibited Data Fetching Methods

❌ **NEVER use the following:**
- Route Handlers (API routes) for data fetching
- Client Components with useEffect/useState for data fetching
- Client-side fetch calls
- Any other client-side data fetching approach

### Why Server Components Only?

1. **Security**: Data access is controlled server-side where authentication can be verified
2. **Performance**: No client-side waterfalls or loading states
3. **Simplicity**: Direct database access without API layer overhead
4. **Type Safety**: End-to-end TypeScript from database to UI

## Database Query Guidelines

### Helper Functions in `/data` Directory

**ALL database queries MUST:**
1. Be defined as helper functions in the `/data` directory
2. Use Drizzle ORM (NEVER raw SQL)
3. Include user authentication checks
4. Return only data belonging to the authenticated user

### Example Structure

```typescript
// /data/workouts.ts
import { db } from '@/db';
import { workouts } from '@/db/schema';
import { eq, and } from 'drizzle-orm';
import { auth } from '@/lib/auth'; // or your auth solution

export async function getWorkoutsByUserId() {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error('Unauthorized');
  }

  return db
    .select()
    .from(workouts)
    .where(eq(workouts.userId, session.user.id));
}
```

### Using in Server Components

```typescript
// app/dashboard/page.tsx
import { getWorkoutsByUserId } from '@/data/workouts';

export default async function DashboardPage() {
  const workouts = await getWorkoutsByUserId();

  return (
    <div>
      {workouts.map(workout => (
        <div key={workout.id}>{workout.name}</div>
      ))}
    </div>
  );
}
```

## 🔒 Security Requirements

### User Data Isolation

**CRITICAL**: A logged-in user MUST ONLY access their own data.

Every data helper function MUST:
1. ✅ Verify user authentication (session/token)
2. ✅ Filter queries by authenticated user ID
3. ✅ Use Drizzle's `where()` clause with user ID check
4. ✅ Throw error if no authenticated user

### Data Helper Function Checklist

Before creating any data helper function, ensure:

- [ ] Function is in `/data` directory
- [ ] Uses Drizzle ORM (no raw SQL)
- [ ] Checks for authenticated user
- [ ] Filters ALL queries by `userId`
- [ ] Returns only data belonging to the authenticated user
- [ ] Throws error for unauthenticated requests

### Example: Secure Data Access Pattern

```typescript
// ✅ CORRECT: Secure data access
export async function getUserWorkouts() {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error('Unauthorized');
  }

  return db
    .select()
    .from(workouts)
    .where(eq(workouts.userId, session.user.id)); // ✅ User-scoped query
}

// ❌ WRONG: No user authentication
export async function getAllWorkouts() {
  return db.select().from(workouts); // ❌ Exposes all users' data
}

// ❌ WRONG: Using raw SQL
export async function getUserWorkouts(userId: string) {
  return db.execute(sql`SELECT * FROM workouts WHERE user_id = ${userId}`); // ❌ Raw SQL
}
```

## Mutation Handling

### Server Actions for Mutations

For create/update/delete operations:
1. Use Next.js Server Actions
2. Place Server Actions in `/actions` directory
3. Follow same security rules as data helpers
4. Validate user ownership before mutations

```typescript
// /actions/workouts.ts
'use server';

import { db } from '@/db';
import { workouts } from '@/db/schema';
import { eq, and } from 'drizzle-orm';
import { auth } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function deleteWorkout(workoutId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error('Unauthorized');
  }

  // ✅ Verify ownership before deletion
  const result = await db
    .delete(workouts)
    .where(
      and(
        eq(workouts.id, workoutId),
        eq(workouts.userId, session.user.id) // ✅ User-scoped mutation
      )
    );

  revalidatePath('/dashboard');
  return result;
}
```

## Timezone and Timestamp Handling

### Database Timestamps

**ALL timestamp columns MUST use timezone-aware types:**

```typescript
// ✅ CORRECT: Timezone-aware timestamp
timestamp("created_at", { withTimezone: true, mode: 'date' }).defaultNow().notNull()

// ❌ WRONG: Timezone-naive timestamp
timestamp("created_at").defaultNow().notNull()
```

### Drizzle ORM Timestamp Configuration

- **`withTimezone: true`** - Creates PostgreSQL `timestamptz` type (stores in UTC)
- **`mode: 'date'`** - Returns JavaScript Date objects (compatible with date-fns)

### Server-Side Timezone Rules

1. **Storage:** All timestamps stored in UTC (via `timestamptz`)
2. **Queries:** Use UTC boundaries for date-range queries
3. **Display:** Date objects automatically format in user's local timezone

### Date Query Pattern

When querying by calendar date:

```typescript
// Convert calendar date to UTC boundaries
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

// Query with UTC boundaries
const results = await db
  .select()
  .from(table)
  .where(
    and(
      gte(table.timestamp, dayStartUTC),
      lt(table.timestamp, dayEndUTC)
    )
  );
```

### Display Formatting

Use date-fns format functions - they automatically convert UTC to local timezone:

```typescript
import { format } from 'date-fns';

// Displays in user's local timezone
const displayTime = format(workout.startedAt, 'hh:mm a');
const displayDate = format(workout.startedAt, 'MMM do, yyyy');
```

### Environment Configuration

Set Node.js timezone to UTC for consistency:

```bash
# .env.local
TZ=UTC
```

## Summary

### The Golden Rules

1. **Server Components ONLY** for all data fetching
2. **Drizzle ORM ONLY** for all database queries (no raw SQL)
3. **User-scoped queries** - ALWAYS filter by authenticated user ID
4. **Helper functions** in `/data` directory for all queries
5. **Server Actions** in `/actions` directory for all mutations
6. **Verify authentication** in every data access function
7. **Timezone-aware timestamps** - ALWAYS use `timestamptz` in schema

**Violating these rules creates security vulnerabilities and WILL be rejected.**
