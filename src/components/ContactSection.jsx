import {
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useCopyEmail } from "@/hooks/useCopyEmail";
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import gsap from "gsap";
import { useGsapContext } from "@/hooks/useGsapAnimation";

const FloatingInput = ({ id, name, label, type = "text", required }) => {
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  return (
    <div className="relative">
      <input
        type={type}
        id={id}
        name={name}
        required={required}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          setFocused(false);
          setHasValue(e.target.value.length > 0);
        }}
        className={cn(
          "peer w-full px-4 pt-5 pb-2 rounded-xl border bg-background/60 backdrop-blur-sm",
          "focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-200",
          "text-sm placeholder-transparent",
          focused ? "border-primary/60" : "border-input"
        )}
        placeholder={label}
      />
      <label
        htmlFor={id}
        className={cn(
          "absolute left-4 transition-all duration-200 pointer-events-none",
          focused || hasValue
            ? "top-1.5 text-[10px] text-primary font-medium"
            : "top-3.5 text-sm text-muted-foreground"
        )}
      >
        {label}
      </label>
    </div>
  );
};

const FloatingTextarea = ({ id, name, label, rows = 4, required }) => {
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  return (
    <div className="relative">
      <textarea
        id={id}
        name={name}
        required={required}
        rows={rows}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          setFocused(false);
          setHasValue(e.target.value.length > 0);
        }}
        className={cn(
          "peer w-full px-4 pt-5 pb-2 rounded-xl border bg-background/60 backdrop-blur-sm",
          "focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-200",
          "text-sm placeholder-transparent resize-none",
          focused ? "border-primary/60" : "border-input"
        )}
        placeholder={label}
      />
      <label
        htmlFor={id}
        className={cn(
          "absolute left-4 transition-all duration-200 pointer-events-none",
          focused || hasValue
            ? "top-1.5 text-[10px] text-primary font-medium"
            : "top-3.5 text-sm text-muted-foreground"
        )}
      >
        {label}
      </label>
    </div>
  );
};

export const ContactSection = () => {
  const { toast } = useToast();
  const { copied, copyEmail, email } = useCopyEmail();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useRef();

  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);

  useGsapContext(
    ({ prefersReducedMotion }) => {
      if (prefersReducedMotion) return;

      if (headingRef.current) {
        gsap.fromTo(
          Array.from(headingRef.current.children),
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 92%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      if (leftColRef.current) {
        gsap.fromTo(
          leftColRef.current,
          { x: -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: leftColRef.current,
              start: "top 92%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      if (rightColRef.current) {
        gsap.fromTo(
          rightColRef.current,
          { x: 30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: rightColRef.current,
              start: "top 92%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    },
    sectionRef,
    []
  );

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
          title: "Message sent! 🎉",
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
    <section
      id="contact"
      ref={sectionRef}
      className="scroll-mt-20 pt-12 pb-12 px-4 relative overflow-hidden"
    >
      <div className="container mx-auto max-w-3xl relative z-10">
        <div ref={headingRef}>
          <h2 className="section-heading text-center md:text-left">
            Get In <span className="text-gradient">Touch</span>
          </h2>

          <p className="text-center md:text-left text-muted-foreground mb-8 max-w-2xl mx-auto md:mx-0 pl-1">
            Have a project in mind or want to collaborate? I'm always open to
            discussing new opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            ref={leftColRef}
            className="glass-card p-5 space-y-4 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-lg font-semibold mb-4">
                Contact Information
              </h3>

              <div className="space-y-4">
                <div className="flex items-center gap-3 group">
                  <div className="p-2.5 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300 shrink-0">
                    <Mail className="h-4 w-4 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide mb-0.5">Email</p>
                    <div className="flex items-center gap-2">
                      <a
                        href={`mailto:${email}`}
                        className="text-sm font-medium hover:text-primary transition-colors duration-200 truncate"
                      >
                        {email}
                      </a>
                      <button
                        type="button"
                        onClick={copyEmail}
                        aria-label="Copy email address"
                        className="p-1.5 rounded-md border border-border/50 bg-background/50 text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors duration-200 shrink-0 cursor-pointer"
                      >
                        {copied ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 group">
                  <div className="p-2.5 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300 shrink-0">
                    <MapPin className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide mb-0.5">Location</p>
                    <span className="text-sm font-medium">
                      New Delhi, India
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            ref={rightColRef}
            className="glass-card p-5"
          >
            <h3 className="text-lg font-semibold mb-4">
              Send a <span className="text-primary">Message</span>
            </h3>

            <form ref={form} onSubmit={handleSubmit} className="space-y-3.5">
              <FloatingInput id="user_name" name="name" label="Your Name" required />
              <FloatingInput id="user_email" name="email" label="Your Email" type="email" required />
              <FloatingTextarea id="message" name="message" label="Your Message" rows={4} required />

              <button
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  "cosmic-button w-full py-2.5 rounded-xl flex items-center justify-center gap-2 text-sm",
                  isSubmitting && "opacity-60 cursor-not-allowed"
                )}
              >
                {isSubmitting ? (
                  <>
                    <span className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={14} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
