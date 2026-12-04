import { Site, Intro, FAQ } from "./site";
import { ContactForm } from "./legal";
import { OperatorDetails } from "./operator-details";
import { useLanguage } from "./language";
import { legalConfig } from "@/lib/operator";
export function SupportPage() {
  const { m } = useLanguage();
  return <Site><Intro eyebrow="DailyPeers" title={m("support")} description={m("supportIntro")} /><section className="section"><div className="container"><FAQ /></div></section><section className="section section-soft"><div className="container contact-layout"><div><h2 className="editorial-title">{m("contact")}</h2><p className="my-6">{m("safeMessage")}</p><p className="mb-6"><a className="support-mail" href={`mailto:${legalConfig.SUPPORT_EMAIL}`}>{legalConfig.SUPPORT_EMAIL}</a></p><ContactForm /></div><div className="legal-body"><OperatorDetails /><p>{m("paddleSupport")} <a href={legalConfig.PADDLE_BUYER_SUPPORT}>paddle.net</a>.</p></div></div></section></Site>;
}
