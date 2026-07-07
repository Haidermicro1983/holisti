import { google } from "googleapis";

export const createCalendarEvent = async ({
  userEmail,
  labName,
  date,
  time,
}) => {
  const auth = new google.auth.JWT(
    process.env.GOOGLE_CLIENT_EMAIL,
    null,
    process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
    ["https://www.googleapis.com/auth/calendar"]
  );

  const calendar = google.calendar({ version: "v3", auth });

  const startDateTime = new Date(`${date}T${time}`);

  const event = {
    summary: `Lab Appointment - ${labName}`,
    description: "Holisti Lab Booking",
    start: {
      dateTime: startDateTime.toISOString(),
      timeZone: "America/New_York",
    },
    end: {
      dateTime: new Date(startDateTime.getTime() + 30 * 60000).toISOString(),
      timeZone: "America/New_York",
    },
    attendees: [{ email: userEmail }],
  };

  return await calendar.events.insert({
    calendarId: "primary",
    requestBody: event,
  });
};