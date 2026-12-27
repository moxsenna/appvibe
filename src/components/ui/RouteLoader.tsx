import { useContext } from "react";
import { Container } from "@/components/ui/Container";
import { LangContext } from "@/i18n/LangContext";

export function RouteLoader() {
  const lang = useContext(LangContext)?.lang ?? "id";

  return (
    <div
      className="py-16 sm:py-20 lg:py-28"
      role="status"
      aria-live="polite"
      aria-label={lang === "id" ? "Memuat halaman" : "Loading page"}
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <div
            className="mx-auto h-1.5 w-32 animate-pulse rounded-full bg-av-signal"
            aria-hidden
          />
          <p className="mt-6 text-sm font-medium text-av-muted">
            {lang === "id" ? "Memuat halaman..." : "Loading page..."}
          </p>
        </div>
      </Container>
    </div>
  );
}
