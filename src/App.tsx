import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Clipboard,
  Code2,
  Download,
  ExternalLink,
  GitFork,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader } from "./components/ui/card";
import { Separator } from "./components/ui/separator";
import { portfolioData } from "./data/portfolio";
import { buttonVariants } from "./lib/button-variants";
import { cn } from "./lib/utils";

const navLinks = ["Projects", "Stack", "About", "Contact"];

function App() {
  const [copied, setCopied] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<
    { type: "success" | "error"; message: string } | null
  >(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
      window.alert("Clipboard access failed. Please copy the email manually.");
    }
  };

  const submitContactForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    setIsSubmitting(true);
    setFormStatus(null);

    try {
      if (!accessKey) {
        throw new Error("Web3Forms access key is not configured.");
      }

      formData.append("access_key", accessKey);
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data: { success?: boolean; message?: string } =
        await response.json();

      if (!response.ok || data.success !== true) {
        throw new Error(data.message || "Unable to send your message.");
      }

      form.reset();
      setFormStatus({
        type: "success",
        message: "Your message was sent successfully.",
      });
    } catch {
      setFormStatus({
        type: "error",
        message:
          "Unable to send your message. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen text-zinc-300">
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a
            href="#top"
            className="text-sm font-semibold tracking-tight text-white"
          >
            <span className="text-emerald-400">&lt;</span>
            {portfolioData.handle}
            <span className="text-emerald-400">/&gt;</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="order-3 flex w-full items-center justify-center gap-5 border-t border-zinc-800/70 pt-3 sm:order-none sm:w-auto sm:border-0 sm:pt-0"
          >
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-100 sm:text-sm"
              >
                {link}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={portfolioData.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Youssef's GitHub profile"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "hidden sm:inline-flex",
              )}
            >
              <GitFork className="size-4" />
            </a>
            <Button
              variant="outline"
              size="sm"
              onClick={copyEmail}
              aria-label="Copy Youssef's email address"
            >
              {copied ? (
                <Check className="size-4" />
              ) : (
                <Clipboard className="size-4" />
              )}
              <span className="hidden sm:inline">
                {copied ? "Copied!" : "Copy Email"}
              </span>
            </Button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1.12fr_0.88fr] lg:gap-20 lg:py-36">
          <div>
            <Badge className="mb-7 border-emerald-500/20 bg-emerald-500/5 text-emerald-300">
              <span className="mr-2 size-2 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
              Available for Frontend / Full-Stack Roles
            </Badge>
            <h1 className="text-balance text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Youssef Ashraf
            </h1>
            <p className="mt-5 max-w-2xl text-xl leading-relaxed text-zinc-300 sm:text-2xl">
              Full-Stack Developer building scalable web apps with React,
              TypeScript & Supabase.
            </p>
            <p className="mt-4 max-w-xl leading-7 text-zinc-500">
              Focused on clean architecture (Feature-Sliced Design), Row Level
              Security, and shipping production-grade MVPs.
            </p>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-400">
              <a
                href={`mailto:${portfolioData.email}`}
                className="flex items-center gap-2 transition-colors hover:text-emerald-400"
              >
                <Mail className="size-4 text-emerald-400" />
                {portfolioData.email}
              </a>
              <a
                href={`tel:+20${portfolioData.phone.slice(1)}`}
                className="flex items-center gap-2 transition-colors hover:text-emerald-400"
              >
                <Phone className="size-4 text-emerald-400" />
                {portfolioData.phone}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className={buttonVariants({ variant: "default" })}
              >
                View Projects
                <ArrowUpRight className="size-4" />
              </a>
              <a
                href="#contact"
                className={buttonVariants({ variant: "outline" })}
              >
                Contact Me
              </a>
              <a
                href={portfolioData.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({ variant: "outline" })}
              >
                <Download className="size-4" />
                Download CV
              </a>
            </div>

            <div className="mt-7 flex items-center gap-2">
              <a
                href={portfolioData.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className={buttonVariants({ variant: "ghost", size: "icon" })}
              >
                <GitFork className="size-5" />
              </a>
              <a
                href={portfolioData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className={buttonVariants({ variant: "ghost", size: "icon" })}
              >
                <BriefcaseBusiness className="size-5" />
              </a>
              <a
                href={portfolioData.socials.codewars}
                target="_blank"
                rel="noreferrer"
                aria-label="Codewars profile"
                className={buttonVariants({ variant: "ghost", size: "icon" })}
              >
                <Code2 className="size-5" />
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-8 rounded-full bg-emerald-400/10 blur-3xl" />
            <div className="relative aspect-square rounded-[2rem] border border-zinc-800 bg-gradient-to-br from-zinc-800 via-zinc-950 to-zinc-950 p-2 shadow-2xl shadow-black/60">
              <div className="relative h-full overflow-hidden rounded-[1.65rem] bg-zinc-900">
                {imageFailed ? (
                  <div
                    role="img"
                    aria-label="Youssef Ashraf initials"
                    className="flex h-full items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-950 text-7xl font-semibold text-zinc-500"
                  >
                    YA
                  </div>
                ) : (
                  <>
                    {/* Replace public/profile.jpg with your actual photo */}
                    <img
                      src="/profile.jpg"
                      alt="Youssef Ashraf"
                      className="h-full w-full object-cover"
                      onError={() => setImageFailed(true)}
                    />
                  </>
                )}
              </div>
            </div>
            <div className="absolute -bottom-4 -left-2 rounded-xl border border-zinc-800 bg-zinc-950/90 px-4 py-3 shadow-xl backdrop-blur">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <MapPin className="size-4 text-emerald-400" />
                Cairo, Egypt
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="border-t border-zinc-800/70">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <div className="mb-10">
              <p className="text-sm font-medium text-emerald-400">
                Selected work
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Featured Projects
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {portfolioData.projects.map((project) => (
                <Card
                  key={project.title}
                  className="group overflow-hidden transition-colors hover:border-zinc-700"
                >
                  {"image" in project && "liveUrl" in project && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title} project`}
                    >
                      <img
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        loading="lazy"
                        className="aspect-video w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </a>
                  )}
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-xl font-semibold text-zinc-100">
                        {project.title}
                      </h3>
                      <ExternalLink className="mt-1 size-4 shrink-0 text-zinc-600 transition-colors group-hover:text-emerald-400" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="min-h-20 text-sm leading-6 text-zinc-500">
                      {project.summary}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <Badge key={tech}>{tech}</Badge>
                      ))}
                    </div>
                    <Separator className="my-6" />
                    <div className="flex flex-wrap gap-3">
                      {"liveUrl" in project && (
                        <a
                          href={project.liveUrl}
                          className={buttonVariants({
                            variant: "outline",
                            size: "sm",
                          })}
                        >
                          Live Demo
                          <ArrowUpRight className="size-4" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        className={buttonVariants({
                          variant: "ghost",
                          size: "sm",
                        })}
                      >
                        <GitFork className="size-4" />
                        GitHub
                      </a>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="stack" className="border-t border-zinc-800/70">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <div className="mb-10">
              <p className="text-sm font-medium text-emerald-400">
                Capabilities
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Tech Stack & Skills
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {portfolioData.skills.map((group) => (
                <Card key={group.title}>
                  <CardHeader>
                    <h3 className="font-semibold text-zinc-100">
                      {group.title}
                    </h3>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <Badge key={skill}>{skill}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="border-t border-zinc-800/70">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <Card className="relative overflow-hidden">
              <div className="absolute right-0 top-0 size-52 rounded-full bg-emerald-400/5 blur-3xl" />
              <CardHeader className="relative p-7 sm:p-10">
                <p className="text-sm font-medium text-emerald-400">About me</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">
                  Building with intent.
                </h2>
                <div className="mt-6 max-w-3xl space-y-3 text-base leading-7 text-zinc-400">
                  <p>{portfolioData.about}</p>
                </div>
              </CardHeader>
            </Card>
          </div>
        </section>

        <section id="contact" className="border-t border-zinc-800/70">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div>
                <p className="text-sm font-medium text-emerald-400">Contact</p>
                <h2 className="mt-2 text-4xl font-semibold tracking-tight text-white">
                  Let's work together
                </h2>
                <p className="mt-4 max-w-md leading-7 text-zinc-500">
                  Have a project in mind or a role that fits? Send a note and
                  I’ll get back to you.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button
                    variant="outline"
                    onClick={copyEmail}
                    aria-label="Copy Youssef's email address"
                  >
                    {copied ? (
                      <Check className="size-4" />
                    ) : (
                      <Mail className="size-4" />
                    )}
                    {copied ? "Copied!" : portfolioData.email}
                  </Button>
                  <a
                    href={`tel:+20${portfolioData.phone.slice(1)}`}
                    className={buttonVariants({ variant: "outline" })}
                    aria-label={`Call Youssef at ${portfolioData.phone}`}
                  >
                    <Phone className="size-4" />
                    {portfolioData.phone}
                  </a>
                </div>
              </div>

              <form
                onSubmit={submitContactForm}
                className="grid gap-4 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 sm:p-7"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm text-zinc-400">
                    Name
                    <input
                      required
                      name="name"
                      autoComplete="name"
                      className="h-11 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 text-zinc-100 outline-none transition-colors placeholder:text-zinc-600 focus:border-emerald-400/60"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="grid gap-2 text-sm text-zinc-400">
                    Email
                    <input
                      required
                      name="email"
                      type="email"
                      autoComplete="email"
                      className="h-11 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 text-zinc-100 outline-none transition-colors placeholder:text-zinc-600 focus:border-emerald-400/60"
                      placeholder="you@example.com"
                    />
                  </label>
                </div>
                <label className="grid gap-2 text-sm text-zinc-400">
                  Message
                  <textarea
                    required
                    name="message"
                    rows={5}
                    className="resize-y rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-3 text-zinc-100 outline-none transition-colors placeholder:text-zinc-600 focus:border-emerald-400/60"
                    placeholder="Tell me about your project..."
                  />
                </label>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-1 w-full sm:w-auto"
                >
                  <Send className="size-4" />
                  {isSubmitting ? "Sending..." : "Submit"}
                </Button>
                {formStatus && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={
                      formStatus.type === "success"
                        ? "text-sm text-emerald-400"
                        : "text-sm text-red-400"
                    }
                  >
                    {formStatus.message}
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-800/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-7 text-sm text-zinc-600 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© 2026 Youssef Ashraf (LogWithJo).</p>
          <p>Built with React, TypeScript & Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
