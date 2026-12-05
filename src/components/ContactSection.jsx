import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import emailjs from "@emailjs/browser";
import { useToast } from "@/hooks/use-toast";
import { EMAIL_ADDRESS } from "@/hooks/useCopyEmail";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateForm = (formEl) => {
  const data = new FormData(formEl);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();
  const errors = {};

  if (!name) errors.name = "Please enter your name.";
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!message) errors.message = "Please write a brief message.";

  return errors;
};

export const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [sendFailed, setSendFailed] = useState(false);
  const form = useRef();

  const clearFieldError = (field) => {
    if (!errors[field]) return;
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSendFailed(false);

    const validationErrors = validateForm(form.current);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const USER_ID = import.meta.env.VITE_EMAILJS_USER_ID;

    if (!SERVICE_ID || !TEMPLATE_ID || !USER_ID) {
      toast({
        title: "Configuration Error",
        description: "Email service is unavailable. Please email me directly below.",
        variant: "destructive",
      });
      setSendFailed(true);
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
          description: "Could not send right now. Please try the direct email link below.",
          variant: "destructive",
        });
        setSendFailed(true);
        setIsSubmitting(false);
      }
    );
  };

  const fieldClass = (hasError) =>
    `w-full rounded-lg border px-3 py-2 text-sm text-[var(--ink)] bg-[var(--surface)] placeholder:text-[var(--ink-3)] focus:border-[var(--line-strong)] ${
      hasError ? "border-[hsl(var(--destructive))]" : "border-[var(--line)]"
    }`;

  return (
    <section id="contact" className="block">
      <h2 className="home-h">
        <span className="tilde">~/</span>contact
      </h2>

      <p className="text-[0.9375rem] leading-relaxed text-[var(--ink-2)] max-w-[65ch] mb-4">
        Have a project in mind or want to collaborate? I&apos;m open to work.
      </p>

      <form ref={form} onSubmit={handleSubmit} noValidate className="space-y-3">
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
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "user_name_error" : undefined}
              onChange={() => clearFieldError("name")}
              className={fieldClass(Boolean(errors.name))}
            />
            {errors.name && (
              <p id="user_name_error" role="alert" className="mt-1 text-xs text-[hsl(var(--destructive))]">
                {errors.name}
              </p>
            )}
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
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "user_email_error" : undefined}
              onChange={() => clearFieldError("email")}
              className={fieldClass(Boolean(errors.email))}
            />
            {errors.email && (
              <p id="user_email_error" role="alert" className="mt-1 text-xs text-[hsl(var(--destructive))]">
                {errors.email}
              </p>
            )}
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
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message_error" : undefined}
            onChange={() => clearFieldError("message")}
            className={`block resize-none ${fieldClass(Boolean(errors.message))}`}
          />
          {errors.message && (
            <p id="message_error" role="alert" className="mt-1 text-xs text-[hsl(var(--destructive))]">
              {errors.message}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="cta-pill cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <span>{isSubmitting ? "Sending..." : "Send message"}</span>
            <ArrowRight size={14} />
          </button>

          {sendFailed && (
            <p role="status" className="text-xs text-[var(--ink-2)]">
              Or email me directly at{" "}
              <a href={`mailto:${EMAIL_ADDRESS}`} className="inline-link">
                {EMAIL_ADDRESS}
              </a>
              .
            </p>
          )}
        </div>
      </form>
    </section>
  );
};
