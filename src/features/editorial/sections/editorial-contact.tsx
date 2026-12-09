"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { EditorialAlert } from "@/features/editorial/components/editorial-ui";

interface AlertState {
  show: boolean;
  text: string;
  type: "success" | "danger";
}

export function EditorialContact() {
  const mountedAtRef = useRef<number>(0);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState<AlertState>({
    show: false,
    text: "",
    type: "success",
  });
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    website: "", // anti-spam honeypot
  });

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: "Editorial Portfolio Inquiry",
          message: form.message,
          website: form.website,
          elapsedMs:
            mountedAtRef.current > 0 ? Date.now() - mountedAtRef.current : 5000,
        }),
      });

      const payload = (await response.json()) as {
        error?: { message?: string };
      };

      if (!response.ok) {
        setAlert({
          show: true,
          text: payload.error?.message ?? "Unable to send your message.",
          type: "danger",
        });
        return;
      }

      setAlert({
        show: true,
        text: "Thank you for your message — I will get back to you shortly.",
        type: "success",
      });
      setForm({ name: "", email: "", message: "", website: "" });
    } catch {
      setAlert({
        show: true,
        text: "Network error — please try again shortly.",
        type: "danger",
      });
    } finally {
      setLoading(false);
      window.setTimeout(() => {
        setAlert((prev) => ({ ...prev, show: false }));
      }, 4000);
    }
  };

  return (
    <section className="editorial-c-space my-20" id="contact">
      {alert.show && <EditorialAlert type={alert.type} text={alert.text} />}

      <div className="relative flex min-h-screen flex-col items-center justify-center py-12">
        <div className="pointer-events-none absolute inset-0 hidden min-h-screen sm:block">
          <Image
            src="/editorial/assets/terminal.png"
            alt=""
            fill
            sizes="100vw"
            className="object-fill"
          />
        </div>

        <div className="relative z-10 mt-12 w-full max-w-xl px-5 sm:px-10">
          <h3 className="editorial-head-text">Let&apos;s talk</h3>
          <p className="text-editorial-text-600 mt-3 text-lg">
            Whether you&apos;re looking to build a new website, improve your
            existing platform, or bring a unique project to life, I&apos;m here
            to help.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-12 flex flex-col space-y-7"
          >
            {/* Hidden anti-spam honeypot */}
            <input
              type="text"
              name="website"
              value={form.website}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <label className="flex flex-col space-y-3">
              <span className="editorial-field-label">Full Name</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                minLength={2}
                className="editorial-field-input"
                placeholder="ex., John Doe"
              />
            </label>

            <label className="flex flex-col space-y-3">
              <span className="editorial-field-label">Email address</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="editorial-field-input"
                placeholder="ex., johndoe@gmail.com"
              />
            </label>

            <label className="flex flex-col space-y-3">
              <span className="editorial-field-label">Your message</span>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                minLength={10}
                rows={5}
                className="editorial-field-input"
                placeholder="Share your thoughts or inquiries..."
              />
            </label>

            <button
              className="editorial-field-btn"
              type="submit"
              disabled={loading}
            >
              <span>{loading ? "Sending..." : "Send Message"}</span>
              <Image
                src="/editorial/assets/arrow-up.png"
                alt=""
                width={10}
                height={10}
                className="h-2.5 w-2.5 object-contain brightness-0 invert"
              />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
