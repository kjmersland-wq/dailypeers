import { useEffect, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Link } from "./locale-link";
import { ArrowRight, Heart, Phone, Users, Menu, X, Check, ShieldCheck, Leaf, Smile, UserPlus, Contrast, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { plans, billingCurrencies, priceFor, type Currency } from "@/lib/dailypeers";
import { legalConfig } from "@/lib/operator";
import { locales, equivalentPage } from "@/lib/i18n/locales";
import { useLanguage } from "./language";
import { images, stepImages } from "@/lib/dailypeers-images";
export { images } from "@/lib/dailypeers-images";
const navigation = [{ to: "/how-it-works", key: "how" }, { to: "/features", key: "features" }, { to: "/pricing", key: "pricing" }, { to: "/for-families", key: "family" }, { to: "/about", key: "about" }] as const;
export function Brand() { return <Link to="/" className="brand" aria-label="DailyPeers home"><img src="/favicon.svg" alt="" />DailyPeers</Link>; }
function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  return <div className="segmented language-switcher" role="group" aria-label="Language / Språk / Język">{locales.map(l => <Button key={l.code} variant="ghost" aria-pressed={language === l.lang} className={language === l.lang ? "selected" : ""} onClick={() => setLanguage(l.lang)}>{l.name}</Button>)}</div>;
}
export function Site({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false); const [contrast, setContrast] = useState(false);
  const { t, m } = useLanguage(); const pathname = useRouterState({ select: s => s.location.pathname });
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { try { setContrast(localStorage.getItem("dp-contrast") === "high"); } catch { /* optional */ } }, []);
  const toggle = () => { const next = !contrast; setContrast(next); try { localStorage.setItem("dp-contrast", next ? "high" : "standard"); } catch { /* optional */ } };
  return <div className={contrast ? "high-contrast" : ""}>
    <a className="skip-link" href="#main-content">{t("Skip to main content", "Hopp til hovedinnhold")}</a>
    <header className="site-header"><div className="container header-inner"><Brand />
      <nav id="main-navigation" aria-label={t("Main navigation", "Hovedmeny")} className={`nav-links ${open ? "mobile-open" : ""}`}>
        {navigation.map(n => <Link key={n.to} to={n.to} className={`nav-link ${equivalentPage(pathname) === n.to.slice(1) ? "active" : ""}`}>{m(n.key)}</Link>)}<Link to="/login" className="nav-link">{m("login")}</Link><div className="mobile-language"><LanguageSwitcher /></div>
      </nav>
      <div className="header-actions"><Button asChild className="header-start"><Link to="/signup">{m("signup")} <ArrowRight /></Link></Button><Button variant="ghost" size="icon" className="menu-toggle" aria-controls="main-navigation" aria-expanded={open} aria-label={t(open ? "Close menu" : "Open menu", open ? "Lukk meny" : "Åpne meny")} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button></div>
      <div className="accessibility-controls"><LanguageSwitcher /><Button variant="outline" className={contrast ? "contrast-selected" : ""} aria-pressed={contrast} onClick={toggle}><Contrast />{t(contrast ? "High contrast on" : "Increase contrast", contrast ? "Høy kontrast på" : "Øk kontrasten")}</Button><Button asChild><Link to="/support"><MessageCircle />{m("help")}</Link></Button></div>
    </div></header><Button asChild className="persistent-help"><Link to="/support"><MessageCircle />{m("help")}</Link></Button><main id="main-content" tabIndex={-1}>{children}</main><Footer />
  </div>;
}
function Footer() {
  const { m, t, locale } = useLanguage();
  return <footer className="footer"><div className="container"><div className="footer-grid"><div className="footer-brand"><Brand /><p>{m("homeTitle")}</p></div><div><h3>DailyPeers</h3><div className="footer-links">{navigation.slice(0,3).map(n => <Link key={n.to} to={n.to}>{m(n.key)}</Link>)}</div></div><div><h3>{m("family")}</h3><div className="footer-links"><Link to="/for-families">{m("family")}</Link><Link to="/about">{m("about")}</Link><Link to="/signup">{m("signup")}</Link></div></div><div><h3>{m("support")}</h3><div className="footer-links"><Link to="/support">{m("help")}</Link><Link to="/login">{m("login")}</Link><a href={`mailto:${legalConfig.SUPPORT_EMAIL}`}>{legalConfig.SUPPORT_EMAIL}</a></div></div></div>
      <nav className="legal-links" aria-label={m("legal")}>{["contact","privacy","terms","refund","legal"].map(key => <Link key={key} to={`/${key}`}>{m(key)}</Link>)}</nav><div className="footer-bottom"><p>© 2026 DailyPeers · {legalConfig.LEGAL_DISPLAY_NAME} ({locale === "pl" ? "osoba fizyczna" : t("sole trader / individual", "selvstendig næringsdrivende / privatperson")}) · {legalConfig.CITY}, {legalConfig.COUNTRY}</p><p><ShieldCheck aria-hidden="true" /> {m("paddleFooter")}</p></div>
    </div></footer>;
}
export function Intro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) { return <section className="page-intro"><div className="container"><div className="eyebrow"><Leaf />{eyebrow}</div><h1>{title}</h1><p>{description}</p></div></section>; }
export function Heading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) { return <div className="section-heading"><div className="eyebrow">{eyebrow}</div><h2>{title}</h2>{description && <p>{description}</p>}</div>; }
/** Only the actual account / purchase boundary carries the operational disclosure. */
export function Availability() { const { m } = useLanguage(); return <p className="availability-note">{m("checkoutNotice")}</p>; }
export function CTA() { const { m } = useLanguage(); return <section className="cta-band"><h2>{m("homeTitle")}</h2><p>{m("homeDescription")}</p><Button variant="secondary" size="lg" asChild><Link to="/signup">{m("start")} <ArrowRight /></Link></Button><p className="trial-note">{m("trialNote")}</p></section>; }
export function Steps() {
  const { m } = useLanguage();
  return <div className="steps-grid">{[UserPlus,Users,Phone].map((Icon,i) => <div className="step" key={i}>
    <img className="step-image" src={stepImages[i]} loading="lazy" width={1200} height={912} alt={m(`step${i+1}Alt`)} />
    <div className="step-label"><span className="step-number">{i+1}</span><Icon aria-hidden="true" /><h3>{m(`step${i+1}`)}</h3></div>
    <p>{m(`step${i+1}Body`)}</p>
  </div>)}</div>;
}
export function Checks({ items }: { items: string[] }) { return <ul className="check-list">{items.map(item => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul>; }
export function WarmImage({ family = false }: { family?: boolean }) { const { m } = useLanguage(); return <img className="editorial-image" src={family ? images.family : images.phone} loading="lazy" width={1200} height={family ? 912 : 800} alt={m(family ? "familyHelpAlt" : "phoneAlt")} />; }
export function FamilyBlock() { const { m } = useLanguage(); return <div className="editorial-grid"><WarmImage family /><div className="editorial-copy"><div className="eyebrow"><Heart />{m("family")}</div><h2 className="editorial-title">{m("familyTitle")}</h2><p>{m("familyBody")}</p><Checks items={[m("familySetup"),m("noApp"),m("wellbeing")]} /><Button variant="outline" asChild><Link to="/for-families">{m("family")} <ArrowRight /></Link></Button></div></div>; }
export function FeatureGrid() { const { m } = useLanguage(); const items = [[Phone,"featureCall","featureCallBody"],[Users,"peers","featurePeersBody"],[Smile,"noApp","noAppBody"],[UserPlus,"familySetup","familySetupBody"],[Heart,"wellbeing","wellbeingBody"],[ShieldCheck,"kindConversations","kindBody"]] as const; return <div className="feature-grid">{items.map(([Icon,key,body]) => <article className="feature-item" key={key}><Icon size={36} strokeWidth={2.5} aria-hidden="true" /><h3>{m(key)}</h3><p>{m(body)}</p></article>)}</div>; }
export function ServiceClarity() { const { m } = useLanguage(); return <section className="section section-soft"><div className="container"><Heading eyebrow="DailyPeers" title={m("clarity")} /><Checks items={[m("notDating"),m("notMedical"),m("agreedCalls"),m("notEvents")]} /></div></section>; }
export function Pricing({ preview = false }: { preview?: boolean }) {
  const { m } = useLanguage(); const [annual,setAnnual] = useState(false); const [currency,setCurrency] = useState<Currency>("EUR");
  return <><div className="pricing-controls"><div className="segmented" role="group" aria-label={m("period")}><Button variant="ghost" className={!annual ? "selected" : ""} aria-pressed={!annual} onClick={() => setAnnual(false)}>{m("monthly")}</Button><Button variant="ghost" className={annual ? "selected" : ""} aria-pressed={annual} onClick={() => setAnnual(true)}>{m("yearly")}</Button></div><span>{m("discount")}</span><label className="billing-currency-label">{m("currency")}<select className="currency-select" aria-label={m("currency")} value={currency} onChange={e => setCurrency(e.target.value === "USD" ? "USD" : "EUR")}>{billingCurrencies.map(c => <option key={c.code} value={c.code}>{c.code} {c.symbol}</option>)}</select></label></div>
    <div className="pricing-grid">{plans.map((plan,i) => { const price = priceFor(plan.name,annual,currency); return <article className={`price-card ${i===1?"featured":""}`} key={plan.name}><h3>{plan.name}</h3><p>{m(i===0?"basisDesc":"plusDesc")}</p><div className="price">{price?.symbol}{price?.amount}<small> {currency} / {m(annual?"year":"month")}</small></div><p className="billing-note">{m("renewal")}</p><Checks items={i===0?[m("featureCall"),m("peers"),m("noApp"),m("familySetup")]:[m("everything"),m("wellbeing"),m("conversationPrompts"),m("familyUpdates")]} /><Button variant={i===1?"default":"outline"} className="w-full" asChild><Link to="/signup" search={{plan:plan.name==="Plus"?"plus":"basis",period:annual?"yearly":"monthly",currency}}>{m("start")} <ArrowRight /></Link></Button></article>;})}</div><p className="pricing-fineprint">{m("tax")}</p>{preview && <div className="section-link"><Button variant="link" asChild><Link to="/pricing">{m("compare")} <ArrowRight /></Link></Button></div>}</>;
}
export function Comparison() { const { m } = useLanguage(); const rows = [["featureCall",true,true],["noApp",true,true],["familySetup",true,true],["wellbeing",false,true],["conversationPrompts",false,true]] as const; return <div className="comparison"><table><caption>{m("compare")}</caption><thead><tr><th scope="col">{m("feature")}</th><th scope="col">Basis</th><th scope="col">Plus</th></tr></thead><tbody>{rows.map(([key,b,p]) => <tr key={key}><th scope="row">{m(key)}</th>{[b,p].map((v,i) => <td key={i}>{v?<Check aria-label={m("included")} />:<span aria-label={m("notIncluded")}>—</span>}</td>)}</tr>)}</tbody></table></div>; }
export function FAQ() { const { m } = useLanguage(); const pairs = [["faqTrial","faqTrialBody"],["faqNoApp","noAppBody"],["faqFamily","familyConsent"],["faqRecord","faqRecordBody"],["faqCancel","faqCancelBody"]]; return <div className="faq">{pairs.map(([q,a]) => <details key={q}><summary>{m(q??"")}</summary><p>{m(a??"")}</p></details>)}</div>; }
