import { Site, Intro, FAQ } from "./site";
import { ContactForm } from "./legal";
import { OperatorDetails } from "./operator-details";
import { useLanguage } from "./language";
import { images } from "@/lib/dailypeers-images";
import { legalConfig } from "@/lib/operator";
export function SupportPage() {
  const { m } = useLanguage();
  return <Site><Intro eyebrow="DailyPeers" title={m("support")} description={m("supportIntro")} /><section className="section"><div className="container support-intro-grid"><img className="support-image" src={images.family} loading="lazy" width={1200} height={912} alt={m("familyHelpAlt")} /><div><h2 className="editorial-title mb-6">{m("faqTitle")}</h2><FAQ /></div></div></section><section className="section section-soft"><div className="container contact-layout"><div><h2 className="editorial-title">{m("contact")}</h2><p className="my-6">{m("safeMessage")}</p><p className="mb-6"><a className="support-mail" href={`mailto:${legalConfig.SUPPORT_EMAIL}`}>{legalConfig.SUPPORT_EMAIL}</a></p><ContactForm /></div><div className="legal-body"><OperatorDetails /><p>{m("paddleSupport")} <a href={legalConfig.PADDLE_BUYER_SUPPORT}>paddle.net</a>.</p></div></div></section></Site>;
}
