import { NextResponse } from 'next/server';
import { updateTask } from '@/lib/db';

/**
 * Tasks API - supports PATCH for updating tasks (e.g., help requests).
 *
 * For the help dialog flow, we expect:
 * - id: task ID
 * - needs_help: boolean
 * - help_note: string (detailed help request text)
 */
export async function PATCH(request) {
  try {
    const body = await request.json();
    const { id, needs_help, help_note } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'Task ID is required' },
        { status: 400 }
      );
    }

    const updated = await updateTask(id, {
      ...(needs_help !== undefined && { needs_help }),
      ...(help_note !== undefined && { help_note }),
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Tasks PATCH error:', error);
    return NextResponse.json(
      { error: 'Failed to update task' },
      { status: 500 }
    );
  }
}
