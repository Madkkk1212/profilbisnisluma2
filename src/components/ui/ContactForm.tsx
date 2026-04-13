"use client";

import { FormEvent, useState } from "react";

type ContactFormProps = {
  whatsappNumber: string;
};

export function ContactForm({ whatsappNumber }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const text = [
      "Halo Luma, saya ingin bertanya.",
      "",
      `Nama: ${name || "-"}`,
      `Email: ${email || "-"}`,
      `Perusahaan / Brand: ${company || "-"}`,
      `Kebutuhan: ${message || "-"}`,
    ].join("\n");

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nama"
        value={name}
        onChange={(event) => setName(event.target.value)}
        className="rounded-[1rem] border border-[var(--line)] bg-white px-4 py-3 outline-none"
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="rounded-[1rem] border border-[var(--line)] bg-white px-4 py-3 outline-none"
      />
      <input
        type="text"
        placeholder="Perusahaan / Brand"
        value={company}
        onChange={(event) => setCompany(event.target.value)}
        className="rounded-[1rem] border border-[var(--line)] bg-white px-4 py-3 outline-none"
      />
      <textarea
        placeholder="Ceritakan kebutuhan utama Anda"
        rows={5}
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        className="rounded-[1rem] border border-[var(--line)] bg-white px-4 py-3 outline-none"
      />
      <button
        type="submit"
        className="rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand-strong)]"
      >
        Kirim ke WhatsApp
      </button>
    </form>
  );
}
