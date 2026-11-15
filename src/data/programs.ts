export type Program = {
  id: string;
  title: string;
  description: string;
  channelUrl: string;
  confirmationSubject: string;
  confirmationMessage: string;
  flyerUrl: string;
  featured: boolean;
  registrationEnabled: boolean;
  registrationStart: string;
  registrationEnd: string;
  createdAt: string;
  updatedAt: string;
};

export const initialProgram: Program = {
  id: "before-you-graduate-2026",
  title: "Before You Graduate",
  description: "A free six-day online class for students, recent graduates and anyone preparing for life beyond the classroom. 16-21 November 2026, 8:00 PM daily.",
  channelUrl: "https://whatsapp.com/channel/0029VbDI1HBE50UnFHixDY0v",
  confirmationSubject: "You're registered for Before You Graduate",
  confirmationMessage: "Thank you for registering! Join us from 16 to 21 November 2026 at 8:00 PM Nigeria time each day. Bring a notebook and come ready to learn.",
  flyerUrl: "/images/before-you-graduate.jpg",
  featured: true,
  registrationEnabled: true,
  registrationStart: "2026-11-15",
  registrationEnd: "2026-11-21",
  createdAt: "2026-11-15T00:00:00.000Z",
  updatedAt: "2026-11-15T00:00:00.000Z"
};

export function registrationIsOpen(program: Pick<Program, "registrationEnabled" | "registrationStart" | "registrationEnd">, now = new Date()) {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
  return program.registrationEnabled === true && (!program.registrationStart || today >= program.registrationStart) && (!program.registrationEnd || today <= program.registrationEnd);
}
