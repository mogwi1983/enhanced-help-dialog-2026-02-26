/**
 * Database client for tasks.
 * Replace this implementation with your actual database (Prisma, Drizzle, etc.)
 *
 * Expected schema for tasks table:
 * - id: string (primary key)
 * - title: string
 * - needs_help: boolean
 * - help_note: text (detailed help request)
 */

export async function updateTask(id, data) {
  // TODO: Replace with your database client
  // Example with Prisma: return prisma.task.update({ where: { id }, data })
  // Example with Drizzle: return db.update(tasks).set(data).where(eq(tasks.id, id)).returning()
  return {
    id,
    ...data,
    updated_at: new Date().toISOString(),
  };
}
