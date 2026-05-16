"use client";

import emailjs from "@emailjs/browser";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import SectionHeader from "./SectionHeader";
import { personalInfo } from "@/data/siteContent";
import { isFilled } from "@/lib/utils";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const [errorMessage, setErrorMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      setErrorMessage(
        "EmailJS environment variables are missing. Check .env.local and restart npm run dev."
      );
      return;
    }

    try {
      setStatus("sending");
      setErrorMessage("");

      const result = await emailjs.sendForm(serviceId, templateId, form, {
        publicKey,
      });

      console.log("EmailJS result:", result);

      if (result.status === 200) {
        form.reset();
        setStatus("sent");
        return;
      }

      setStatus("error");
      setErrorMessage(`EmailJS returned status ${result.status}. Check EmailJS dashboard.`);
    } catch (error) {
      console.error("EmailJS send failed:", error);
      setStatus("error");
      setErrorMessage(
        "EmailJS failed to send. Check the browser console and EmailJS dashboard for details."
      );
    }
  }

  const inputClass =
    "mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/10";

  const labelClass = "block text-sm font-bold text-slate-300";

  return (
    <section id="contact" className="section-padding py-24">
      <div className="max-page grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <SectionHeader
            eyebrow="Contact"
            title="Let’s Connect!"
            subtitle="I’m always open to discussing software engineering opportunities, technical projects, collaborations or anything related to embedded systems, AI and modern software development."
          />

          <div className="flex flex-wrap gap-3">
            {isFilled(personalInfo.email) && (
              <a
                href={`mailto:${personalInfo.email}`}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-200"
                aria-label="Email"
              >
                <Mail />
              </a>
            )}

            {isFilled(personalInfo.linkedin) && (
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-white/10 bg-white/5 p-4 text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-200"
                aria-label="LinkedIn"
              >
                <Linkedin />
              </a>
            )}

            {isFilled(personalInfo.github) && (
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-white/10 bg-white/5 p-4 text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-200"
                aria-label="GitHub"
              >
                <Github />
              </a>
            )}
          </div>
        </div>

        <form onSubmit={onSubmit} className="glass rounded-3xl p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className={labelClass}>First name</span>
              <input name="first_name" required className={inputClass} />
            </label>

            <label className="block">
              <span className={labelClass}>Last name</span>
              <input name="last_name" className={inputClass} />
            </label>

            <label className="block sm:col-span-2">
              <span className={labelClass}>Email</span>
              <input
                name="reply_to"
                type="email"
                required
                className={inputClass}
              />
            </label>

            <label className="block sm:col-span-2">
              <span className={labelClass}>Topic</span>
              <select
                name="topic"
                defaultValue="General enquiry"
                className="mt-2 w-full appearance-none rounded-2xl border border-white/10 bg-slate-800 px-4 py-4 text-slate-100 outline-none transition focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/10"
              >
                <option value="General enquiry">
                  General enquiry
                </option>
                <option value="Project collaboration">
                  Project collaboration
                </option>
                <option value="Recruitment / opportunity">
                  Recruitment / opportunity
                </option>
                <option value="Other">Other</option>
              </select>
            </label>

            <label className="block sm:col-span-2">
              <span className={labelClass}>Message</span>
              <textarea
                name="message"
                required
                rows={6}
                className={`${inputClass} resize-none`}
              />
            </label>
          </div>

          <button
            disabled={status === "sending"}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-cyan-300 px-6 py-4 font-black text-ink shadow-glow transition hover:-translate-y-1 disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : "Send message"}
            <Send size={18} />
          </button>

          {status === "sent" && (
            <p className="mt-4 text-sm font-bold text-emerald-300">
              Message sent successfully.
            </p>
          )}

          {status === "error" && (
            <p className="mt-4 text-sm font-bold text-red-300">
              {errorMessage}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}