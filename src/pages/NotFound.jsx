import { ArrowLeft } from "lucide-react";

export const NotFound = () => {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-[var(--bg)] text-[var(--ink)]">
      <section className="max-w-md text-center space-y-5">
        <h1 className="text-5xl font-bold tracking-tight">404</h1>
        <p className="text-base text-[var(--ink-2)]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <a href="/" className="cta-pill">
          <ArrowLeft size={14} />
          <span>Back to home</span>
        </a>
      </section>
    </main>
  );
};
