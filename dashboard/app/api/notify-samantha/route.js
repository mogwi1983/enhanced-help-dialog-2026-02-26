import { NextResponse } from 'next/server';

/**
 * Sends a real-time notification to Samantha (AI assistant) via Telegram
 * when a user requests help with a task.
 *
 * Environment variables required:
 * - TELEGRAM_BOT_TOKEN: Bot token from @BotFather
 * - TELEGRAM_CHAT_ID: Chat ID where Samantha receives notifications
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const { taskTitle, helpNote, taskId } = body;

    if (!taskTitle) {
      return NextResponse.json(
        { error: 'Task title is required' },
        { status: 400 }
      );
    }

    const telegramToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!telegramToken || !chatId) {
      console.warn(
        'Telegram notification skipped: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID not configured'
      );
      return NextResponse.json({
        success: true,
        skipped: true,
        message: 'Telegram not configured - notification skipped',
      });
    }

    const dashboardUrl =
      process.env.DASHBOARD_URL || 'https://jamesrodriguez.dev/dashboard';
    const taskLink = taskId
      ? `${dashboardUrl}?task=${taskId}`
      : dashboardUrl;

    const timestamp = new Date().toLocaleString('en-US', {
      timeZone: 'America/Chicago',
      dateStyle: 'short',
      timeStyle: 'short',
    });

    const message = [
      '🚨 HELP REQUESTED',
      '',
      `Task: "${taskTitle}"`,
      helpNote ? `Request: "${helpNote}"` : 'Request: (no details provided)',
      '',
      `Link: ${taskLink}`,
      `Time: ${timestamp} CST`,
    ].join('\n');

    const response = await fetch(
      `https://api.telegram.org/bot${telegramToken}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          disable_web_page_preview: true,
        }),
      }
    );

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      console.error('Telegram API error:', errData);
      return NextResponse.json(
        { error: 'Failed to send Telegram notification', details: errData },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Notify Samantha error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
