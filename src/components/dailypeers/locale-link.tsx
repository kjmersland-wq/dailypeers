import { Link as RouterLink } from "@tanstack/react-router";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { useLanguage } from "./language";
import { routeTargets } from "@/lib/i18n/routes";
import { equivalentPage } from "@/lib/i18n/locales";
/** Keeps existing shared blocks on typed locale routes without duplicating them. */
export function Link({ to, children, search, target, ...props }: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { to: string; children?: ReactNode; search?: { redirect?: string | undefined; plan?: "basis" | "plus"; period?: "monthly" | "yearly"; currency?: "EUR" | "USD"; recover?: boolean } }) {
  const { locale } = useLanguage();
  if (to === "/dashboard") return <RouterLink to={to} {...(target ? { target } : {})} {...props}>{children}</RouterLink>;
  const page = equivalentPage(to);
  return <RouterLink to={routeTargets[page]} params={{ locale }} search={search ?? {}} {...(target ? { target } : {})} {...props}>{children}</RouterLink>;
}
