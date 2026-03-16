"use client";

import { useState } from "react";
import { H1, H2, H3, P } from "@/components/ui/typography";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, MessageSquare, MapPin, Send } from "lucide-react";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulasi pengiriman data
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      // Reset form di sini pada implementasi aslinya
    }, 1500);
  };

  return (
    <div className="container mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-16">
        <H1 className="mb-4">Hubungi Saya</H1>
        <P className="text-lg">
          Tertarik untuk berkolaborasi atau memiliki proyek yang ingin didiskusikan?
          Jangan ragu untuk mengirimkan pesan!
        </P>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        <div className="md:col-span-1 space-y-6">
          <Card className="flex flex-col gap-4">
            <div className="p-3 bg-neutral-100 dark:bg-neutral-800 rounded-lg w-fit">
              <Mail className="h-6 w-6 text-neutral-900 dark:text-white" />
            </div>
            <div>
              <H3 className="text-lg mb-1">Email</H3>
              <a href="mailto:fristiant.nova@gmail.com" className="text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors">
                fristiant.nova@gmail.com
              </a>
            </div>
          </Card>

          <Card className="flex flex-col gap-4">
            <div className="p-3 bg-neutral-100 dark:bg-neutral-800 rounded-lg w-fit">
              <MapPin className="h-6 w-6 text-neutral-900 dark:text-white" />
            </div>
            <div>
              <H3 className="text-lg mb-1">Lokasi</H3>
              <P className="mt-0 text-neutral-500">Indragiri Hulu, Riau</P>
              <P className="mt-1 text-sm text-neutral-400 font-medium">Remote available</P>
            </div>
          </Card>

          <Card className="flex flex-col gap-4 bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 border-none">
            <div className="p-3 bg-white/10 dark:bg-black/10 rounded-lg w-fit">
              <MessageSquare className="h-6 w-6" />
            </div>
            <div>
              <H3 className="text-lg mb-2">Konsultasi Gratis</H3>
              <P className="mt-0 text-neutral-300 dark:text-neutral-600 text-sm mb-4">
                Saya menyediakan slot 30 menit diskusi gratis untuk membicarakan ide Anda.
              </P>
              <Button variant="secondary" size="sm" className="w-full text-black dark:text-white dark:bg-neutral-900 dark:hover:bg-neutral-800">
                Jadwalkan Panggilan
              </Button>
            </div>
          </Card>
        </div>

        <div className="md:col-span-2">
          <Card className="p-8">
            <H2 className="text-2xl border-none mb-6">Kirim Pesan Langsung</H2>

            {submitted ? (
              <div className="p-6 bg-green-50 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-xl border border-green-200 dark:border-green-800 text-center space-y-4">
                <div className="mx-auto w-12 h-12 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center mb-4">
                  <Send className="h-6 w-6" />
                </div>
                <H3>Pesan Terkirim!</H3>
                <P className="mt-0 text-center">
                  Terima kasih telah menghubungi saya. Saya akan membalas pesan Anda dalam 1-2 hari kerja.
                </P>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => setSubmitted(false)}
                >
                  Kirim Pesan Lainnya
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">Nama Lengkap</label>
                    <input
                      type="text"
                      id="name"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 focus:bg-white focus:ring-2 focus:ring-neutral-900 focus:border-transparent outline-none transition-all dark:bg-neutral-900 dark:border-neutral-800 dark:focus:bg-neutral-950 dark:focus:ring-white"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">Email</label>
                    <input
                      type="email"
                      id="email"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 focus:bg-white focus:ring-2 focus:ring-neutral-900 focus:border-transparent outline-none transition-all dark:bg-neutral-900 dark:border-neutral-800 dark:focus:bg-neutral-950 dark:focus:ring-white"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium">Subjek</label>
                  <input
                    type="text"
                    id="subject"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 focus:bg-white focus:ring-2 focus:ring-neutral-900 focus:border-transparent outline-none transition-all dark:bg-neutral-900 dark:border-neutral-800 dark:focus:bg-neutral-950 dark:focus:ring-white"
                    placeholder="Peluang Kerja Sama / Proyek Baru"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">Pesan</label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 focus:bg-white focus:ring-2 focus:ring-neutral-900 focus:border-transparent outline-none transition-all dark:bg-neutral-900 dark:border-neutral-800 dark:focus:bg-neutral-950 dark:focus:ring-white resize-none"
                    placeholder="Ceritakan detail ide atau pertanyaan Anda di sini..."
                  ></textarea>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full rounded-xl"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Mengirim..." : "Kirim Pesan"} <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
