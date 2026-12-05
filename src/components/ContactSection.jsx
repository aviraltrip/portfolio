import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import emailjs from "@emailjs/browser";
import { useToast } from "@/hooks/use-toast";

export const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const USER_ID = import.meta.env.VITE_EMAILJS_USER_ID;

    if (!SERVICE_ID || !TEMPLATE_ID || !USER_ID) {
      toast({
        title: "Configuration Error",
        description: "Email service is not properly configured. Please try again later.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, USER_ID).then(
      () => {
        toast({
          title: "Message sent",
          description: "Thank you for your message. I'll get back to you soon.",
        });
        form.current.reset();
        setIsSubmitting(false);
      },
      () => {
        toast({
          title: "Error sending message",
          description: "Something went wrong. Please try again later.",
          variant: "destructive",
        });
        setIsSubmitting(false);
      }
    );
  };

  return (
    <section id="contact" className="block">
      <h2 className="home-h">
        <span className="tilde">~/</span>contact
      </h2>

      <p className="text-[0.9375rem] leading-relaxed text-[var(--ink-2)] max-w-[65ch] mb-4">
        Have a project in mind or want to collaborate? I&apos;m open to work — reach out directly or send a message below.
      </p>

      <form
        ref={form}
        onSubmit={handleSubmit}
        className="space-y-3"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="user_name" className="block text-xs text-[var(--ink-3)] mb-1">
              Name
            </label>
            <input
              type="text"
              id="user_name"
              name="name"
              required
              placeholder="Your name"
              className="w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-3)] focus:border-[var(--line-strong)] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="user_email" className="block text-xs text-[var(--ink-3)] mb-1">
              Email
            </label>
            <input
              type="email"
              id="user_email"
              name="email"
              required
              placeholder="you@example.com"
              className="w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-3)] focus:border-[var(--line-strong)] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-xs text-[var(--ink-3)] mb-1">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={3}
            placeholder="Write your message..."
            className="block w-full resize-none rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-3)] focus:border-[var(--line-strong)] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="cta-pill cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <span>{isSubmitting ? "Sending..." : "Send message"}</span>
          <ArrowRight size={14} />
        </button>
      </form>
    </section>
  );
};
