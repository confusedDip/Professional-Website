"use client";

export default function ContactForm() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const subject = String(form.get("subject") ?? "").trim();
    const body = String(form.get("body") ?? "").trim();
    const params = new URLSearchParams({ subject, body });

    window.location.href = `mailto:snath8@asu.edu?${params.toString()}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Subject
        <input name="subject" type="text" placeholder="Research collaboration" required />
      </label>
      <label>
        Body
        <textarea name="body" rows={6} placeholder="Your message" required />
      </label>
      <button type="submit">Compose email</button>
    </form>
  );
}
