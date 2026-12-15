"use client";

import "./globals.css";
import PageMessage from "@/app/components/ui/page-message";
import Button from "@/app/components/ui/button";

export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="pl">
      <body className="flex min-h-dvh flex-col justify-center bg-page font-sans text-main">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
          <p className="text-2xl font-bold">Watchly</p>
        </div>
        <PageMessage
          kicker="Coś poszło nie tak"
          warning
          title="Aplikacja chwilowo nie działa"
          text="Spróbuj ponownie za chwilę"
        >
          <div className="flex flex-row flex-wrap gap-2 mt-5">
            <Button type="button" onClick={() => retry()}>
              Spróbuj ponownie
            </Button>
          </div>
        </PageMessage>
      </body>
    </html>
  );
}
