import { createFileRoute } from "@tanstack/react-router";
import { Site, Intro } from "@/components/dailypeers/site";
import { ContactForm } from "@/components/dailypeers/legal";
import { OperatorDetails } from "@/components/dailypeers/operator-details";
import { useLanguage } from "@/components/dailypeers/language";
import { legalConfig } from "@/lib/operator";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/contact")({ head: () => pageMeta("Contact DailyPeers", "Send a personal message to DailyPeers support. Operator details and Paddle buyer support for payments and refunds."), component: Page });
function Page() {
  const { t } = useLanguage();
  return <Site><Intro eyebrow={t("We’re here for you", "Vi er her for deg")} title={t("Contact us", "Kontakt oss")} description={t("Questions or a little help getting started? Send us a message. We’ll reply personally.", "Har du spørsmål eller trenger hjelp for å komme i gang? Send en melding. Vi svarer personlig.")} /><section className="section"><div className="container contact-layout"><div><p className="mb-6">{t("Never include passwords or card details. The contact form is our reliable support channel while the email inbox is being set up.", "Ikke send passord eller kortopplysninger. Kontaktskjemaet er vår sikre kontaktvei mens e-postinnboksen settes opp.")}</p><ContactForm /></div><div className="legal-body"><OperatorDetails /><p>{t("Payment and refund questions can also be raised with Paddle at", "Spørsmål om betaling og refusjon kan også tas opp med Paddle på")} <a href={legalConfig.PADDLE_BUYER_SUPPORT}>paddle.net</a>.</p></div></div></section></Site>;
}
