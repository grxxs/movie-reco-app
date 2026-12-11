"use client";

import "./globals.css";
import { MdError } from "react-icons/md";

export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html>
      <body className="bg-page text-main flex min-h-dvh flex-col items-center justify-center gap-4">
        <div className="flex flex-col items-center justify-center">
          <div className="flex flex-row items-center gap-2 font-bold text-4xl">
            <p>ERROR</p>
            <MdError />
          </div>
          <p className="font-medium text-4xl">Nastąpił nieoczekiwany błąd</p>
          <p className="text-muted mt-2">
            Aplikacja chwilowo nie działa. Spróbuj ponownie za chwilę.
          </p>
        </div>
        <button
          type="button"
          onClick={() => retry()}
          className="py-2 px-4 text-sm font-bold rounded bg-accent-fill hover:bg-accent-fill-hover text-white transition-colors duration-200 ease-in-out cursor-pointer"
        >
          Spróbuj ponownie
        </button>
      </body>
    </html>
  );
}
