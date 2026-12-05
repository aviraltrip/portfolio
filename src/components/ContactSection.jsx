import { useRef, useState } from "react";
import { ArrowRight, Check, Copy, Mail, MapPin } from "lucide-react";
import emailjs from "@emailjs/browser";
import { useToast } from "@/hooks/use-toast";
import { useCopyEmail } from "@/hooks/useCopyEmail";

export const ContactSection = () => {
  const { toast } = useToast();
  const { copied, copyEmail, email } = useCopyEmail();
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

      <p className="text-[0.9375rem] leading-relaxed text-[var(--ink-2)] max-w-[65ch] mb-6">
        Have a project in mind or want to collaborate? Reach out directly or send a message below.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="row">
          <div className="tile">
            <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="text-xs text-[var(--ink-3)]">Email</div>
            <div className="flex items-center gap-2">
              <a href={`mailto:${email}`} className="inline-link text-sm truncate">
                {email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="text-[var(--ink-3)] hover:text-[var(--ink)] cursor-pointer"
              >
                {copied ? (
                  <Check size={14} style={{ color: "var(--success)" }} />
                ) : (
                  <Copy size={14} />
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="tile">
            <MapPin size={16} strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div>
            <div className="text-xs text-[var(--ink-3)]">Location</div>
            <div className="text-sm text-[var(--ink)]">New Delhi, India</div>
          </div>
        </div>
      </div>

      <form
        ref={form}
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="user_name" className="block text-xs text-[var(--ink-3)] mb-1.5">
              Name
            </label>
            <input
              type="text"
              id="user_name"
              name="name"
              required
              placeholder="Your name"
              className="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-3)] focus:border-[var(--line-strong)] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="user_email" className="block text-xs text-[var(--ink-3)] mb-1.5">
              Email
            </label>
            <input
              type="email"
              id="user_email"
              name="email"
              required
              placeholder="you@example.com"
              className="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-3)] focus:border-[var(--line-strong)] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-xs text-[var(--ink-3)] mb-1.5">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            placeholder="Write your message..."
            className="w-full resize-none rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-3)] focus:border-[var(--line-strong)] focus:outline-none"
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
