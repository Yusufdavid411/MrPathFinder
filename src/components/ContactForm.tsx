import { Send } from "lucide-react";

export function ContactForm() {
  return (
    <form
      action="https://formsubmit.co/yusufdavid411@gmail.com"
      method="POST"
      className="grid gap-4 rounded-lg border border-slate-300 bg-white p-5 shadow-sm sm:p-6"
    >
      <input type="hidden" name="_subject" value="New message from MrPathFinder website" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_next" value="https://mrpathfinder.online/#contact" />
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Name
          <input
            required
            name="name"
            autoComplete="name"
            className="h-12 rounded-md border border-slate-300 bg-white px-4 text-base text-ink outline-none transition placeholder:text-mist/70 focus:border-aqua"
            placeholder="Your name"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Email
          <input
            required
            name="email"
            type="email"
            autoComplete="email"
            className="h-12 rounded-md border border-slate-300 bg-white px-4 text-base text-ink outline-none transition placeholder:text-mist/70 focus:border-aqua"
            placeholder="you@example.com"
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-semibold text-ink">
        Subject
        <input
          required
          name="subject"
          className="h-12 rounded-md border border-slate-300 bg-white px-4 text-base text-ink outline-none transition placeholder:text-mist/70 focus:border-aqua"
          placeholder="Project, speaking invitation, collaboration..."
        />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-ink">
        Message
        <textarea
          required
          name="message"
          rows={5}
          className="resize-none rounded-md border border-slate-300 bg-white px-4 py-3 text-base text-ink outline-none transition placeholder:text-mist/70 focus:border-aqua"
          placeholder="Tell me what you are thinking about."
        />
      </label>
      <button type="submit" className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-ink px-5 text-sm font-bold text-white transition hover:bg-aqua hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua">
        <Send className="h-4 w-4" aria-hidden="true" />
        Send Message
      </button>
      <p className="text-sm leading-6 text-mist">
        This form sends messages to yusufdavid411@gmail.com.
      </p>
    </form>
  );
}
