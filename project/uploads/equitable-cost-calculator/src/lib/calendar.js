import { google } from 'googleapis';

let calendarClient = null;

function getCalendarClient() {
  if (calendarClient) return calendarClient;

  if (!process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY) {
    throw new Error('Google Calendar credentials are not configured');
  }

  const auth = new google.auth.JWT({
    email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    scopes: ['https://www.googleapis.com/auth/calendar'],
  });

  calendarClient = google.calendar({ version: 'v3', auth });
  return calendarClient;
}

/**
 * Schedule a consultation/walkthrough.
 * Used by legislators, journalists, and nonprofits to book time.
 */
export async function scheduleConsultation({
  name, email, organization, audienceType, requestedTime, notes,
}) {
  const calendar = getCalendarClient();
  const calendarId = process.env.GOOGLE_CALENDAR_ID || 'primary';

  const start = new Date(requestedTime);
  const end = new Date(start.getTime() + 30 * 60 * 1000);

  const summaryPrefix =
    audienceType === 'legislator' ? '🏛️ Policy Briefing' :
    audienceType === 'journalist' ? '📰 Journalist Walkthrough' :
    audienceType === 'nonprofit' ? '🤝 Nonprofit Demo' :
    '📊 Consultation';

  const event = {
    summary: `${summaryPrefix} — ${organization || name}`,
    description: [
      `Audience: ${audienceType}`,
      `Name: ${name}`,
      `Email: ${email}`,
      organization ? `Organization: ${organization}` : null,
      '',
      'Requested topic / notes:',
      notes || '(none provided)',
      '',
      '— Booked via The Equitable Cost Calculator',
    ].filter(Boolean).join('\n'),
    start: { dateTime: start.toISOString(), timeZone: 'America/Los_Angeles' },
    end: { dateTime: end.toISOString(), timeZone: 'America/Los_Angeles' },
    attendees: email ? [{ email }] : [],
    conferenceData: {
      createRequest: {
        requestId: `ecc-${Date.now()}`,
        conferenceSolutionKey: { type: 'hangoutsMeet' },
      },
    },
    reminders: {
      useDefault: false,
      overrides: [
        { method: 'email', minutes: 24 * 60 },
        { method: 'popup', minutes: 15 },
      ],
    },
  };

  const response = await calendar.events.insert({
    calendarId,
    requestBody: event,
    conferenceDataVersion: 1,
    sendUpdates: 'all',
  });

  return {
    eventId: response.data.id,
    eventUrl: response.data.htmlLink,
    meetUrl: response.data.hangoutLink || null,
    start: response.data.start.dateTime,
    end: response.data.end.dateTime,
  };
}

/**
 * Get the next 10 available 30-min slots on weekdays, 9am–5pm PT.
 */
export async function getAvailableSlots() {
  const slots = [];
  const now = new Date();
  let cursor = new Date(now);
  cursor.setHours(cursor.getHours() + 24);

  while (slots.length < 10) {
    const day = cursor.getDay();
    const hour = cursor.getHours();

    if (day !== 0 && day !== 6 && hour >= 9 && hour < 17) {
      slots.push(new Date(cursor));
    }

    cursor.setMinutes(cursor.getMinutes() + 30);
    if (cursor.getHours() >= 17) {
      cursor.setDate(cursor.getDate() + 1);
      cursor.setHours(9, 0, 0, 0);
    }
  }

  return slots.map((d) => ({ iso: d.toISOString(), label: d.toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles' }) }));
}
