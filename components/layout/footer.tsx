import Link from "next/link";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50/50 dark:border-neutral-800 dark:bg-neutral-900/20">
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex flex-col items-center sm:items-start">
            <Link href="/" className="text-xl font-bold tracking-tighter">
              Dev<span className="text-neutral-500">Fristiant</span>.
            </Link>
            <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400 text-center sm:text-left max-w-xs">
              Membangun digital experience yang luar biasa melalui website dan aplikasi mobile.
            </p>
          </div>

          <div className="flex items-center gap-5">
            <a href="#" className="text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors" aria-label="Github">
              <Github className="h-5 w-5" />
            </a>
            <a href="#" className="text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="#" className="text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors" aria-label="Twitter">
              <Twitter className="h-5 w-5" />
            </a>
            <a href="#" className="text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors" aria-label="Email">
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-neutral-200 pt-8 dark:border-neutral-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            © {new Date().getFullYear()} Fristiant Nova. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-neutral-500 dark:text-neutral-400">
            <Link href="#" className="hover:text-neutral-900 dark:hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-neutral-900 dark:hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
