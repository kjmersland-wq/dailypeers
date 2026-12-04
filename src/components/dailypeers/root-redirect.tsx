import { useEffect } from "react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { routeTargets } from "@/lib/i18n/routes";
import { detectLocale, type PublicPage } from "@/lib/i18n/locales";
export function RootRedirect({ page = "" }: { page?: PublicPage }) {
  const navigate = useNavigate();
  const search = useRouterState({ select: s => s.location.search });
  useEffect(() => {
    let choice: string | null = null;
    try { choice = localStorage.getItem("dp-language"); } catch { /* browser detection remains available */ }
    const locale = detectLocale(choice, navigator.language);
    void navigate({ to: routeTargets[page], params: { locale }, search, replace: true });
  }, [navigate, page, search]);
  return <p className="container py-12">DailyPeers · English / Norsk / Polski</p>;
}
