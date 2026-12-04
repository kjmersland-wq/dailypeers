import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Heart, Phone, Users, Menu, X, Check, ShieldCheck, Leaf, CalendarDays, Footprints, Smile, UserPlus, Contrast } from "lucide-react";
import { Button } from "@/components/ui/button";
import { plans, annualPrice } from "@/lib/dailypeers";
import { legalConfig } from "@/lib/operator";
import { useLanguage } from "./language";
import phoneAsset from "@/assets/phone.asset.json";
import walkAsset from "@/assets/walk.asset.json";
export const images = { phone: phoneAsset.url, walk: walkAsset.url };
const navigation = [
  { to: "/how-it-works", en: "How it works", nb: "Slik fungerer det" },
  { to: "/features", en: "Features", nb: "Dette får du" },
  { to: "/pricing", en: "Pricing", nb: "Priser" },
  { to: "/for-families", en: "For families", nb: "For familien" },
  { to: "/about", en: "Our story", nb: "Om oss" },
] as const;
export function Brand() {
  return <Link to="/" className="brand" aria-label="DailyPeers home"><img src="/favicon.svg" alt="" />DailyPeers</Link>;
}
export function Site({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [contrast, setContrast] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const pathname = useRouterState({ select: s => s.location.pathname });
  useEffect(() => { try { setContrast(localStorage.getItem("dp-contrast") === "high"); } catch { /* optional */ } }, []);
  const toggleContrast = () => { const next = !contrast; setContrast(next); try { localStorage.setItem("dp-contrast", next ? "high" : "standard"); } catch { /* optional */ } };
  return <div className={contrast ? "high-contrast" : ""}>
    <a className="skip-link" href="#main-content">{t("Skip to main content", "Hopp til hovedinnhold")}</a>
    <header className="site-header"><div className="container header-inner">
      <Brand />
      <nav id="main-navigation" aria-label={t("Main navigation", "Hovedmeny")} className={`nav-links ${open ? "mobile-open" : ""}`}>
        {navigation.map(n => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className={`nav-link ${pathname === n.to ? "active" : ""}`}>{t(n.en, n.nb)}</Link>)}
        <Link to="/login" className="nav-link" onClick={() => setOpen(false)}>{t("Log in", "Logg inn")}</Link>
      </nav>
      <div className="header-actions">
        <Button asChild className="header-start"><Link to="/signup">{t("Get started", "Kom i gang")} <ArrowRight /></Link></Button>
        <Button variant="ghost" size="icon" className="menu-toggle" aria-controls="main-navigation" aria-expanded={open} aria-label={t(open ? "Close menu" : "Open menu", open ? "Lukk meny" : "Åpne meny")} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
      </div>
      <div className="accessibility-controls">
        <div className="segmented" role="group" aria-label="Language / Språk">
          <Button variant="ghost" aria-pressed={language === "en"} className={language === "en" ? "selected" : ""} onClick={() => setLanguage("en")}>English</Button>
          <Button variant="ghost" aria-pressed={language === "nb"} className={language === "nb" ? "selected" : ""} onClick={() => setLanguage("nb")}>Norsk</Button>
        </div>
        <Button variant="outline" className={contrast ? "contrast-selected" : ""} aria-pressed={contrast} onClick={toggleContrast}><Contrast />{t(contrast ? "High contrast on" : "Increase contrast", contrast ? "Høy kontrast på" : "Øk kontrasten")}</Button>
      </div>
    </div></header>
    <main id="main-content" tabIndex={-1}>{children}</main><Footer />
  </div>;
}
function Footer() {
  const { t } = useLanguage();
  return <footer className="footer"><div className="container">
    <div className="footer-grid">
      <div className="footer-brand"><Brand /><p>{t("A familiar voice. A brighter day. Real connection, made simple.", "En kjent stemme. En lysere dag. Ekte kontakt, på en enkel måte.")}</p></div>
      <div><h3>{t("Discover DailyPeers", "Bli kjent med DailyPeers")}</h3><div className="footer-links">{navigation.slice(0, 3).map(n => <Link key={n.to} to={n.to}>{t(n.en, n.nb)}</Link>)}</div></div>
      <div><h3>{t("Made for people", "Mennesker først")}</h3><div className="footer-links"><Link to="/for-families">{t("For families", "For familien")}</Link><Link to="/about">{t("Our story", "Om oss")}</Link><Link to="/signup">{t("Get started", "Kom i gang")}</Link></div></div>
      <div><h3>{t("Here for you", "Her for deg")}</h3><div className="footer-links"><Link to="/login">{t("Log in", "Logg inn")}</Link><Link to="/dashboard">{t("Family dashboard", "Familieoversikt")}</Link><Link to="/my-day">{t("My daily tools", "Mine daglige verktøy")}</Link><a href={`mailto:${legalConfig.SUPPORT_EMAIL}`}>{legalConfig.SUPPORT_EMAIL}</a></div></div>
    </div>
    <nav className="legal-links" aria-label={t("Legal and support", "Vilkår og hjelp")}>
      <Link to="/contact">{t("Contact", "Kontakt")}</Link><Link to="/privacy">{t("Privacy Policy", "Personvern")}</Link><Link to="/terms">{t("Terms of Service", "Bruksvilkår")}</Link><Link to="/refund">{t("Refund Policy", "Angrerett og refusjon")}</Link><Link to="/legal">{t("Legal / Impressum", "Juridisk informasjon / Impressum")}</Link>
    </nav>
    <div className="footer-bottom"><p>© 2026 DailyPeers · {legalConfig.LEGAL_DISPLAY_NAME} · {legalConfig.CITY}, {legalConfig.COUNTRY}</p><p><ShieldCheck aria-hidden="true" /> {t("Payments are securely processed by Paddle.com, the Merchant of Record. Cancel anytime.", "Betaling behandles sikkert av Paddle.com, som er juridisk selger. Du kan si opp når som helst.")}</p></div>
    <p className="availability-note">{t("Paddle checkout is not yet available. No payment or trial starts on this site until approval and service setup are complete.", "Paddle-betaling er ikke tilgjengelig ennå. Ingen betaling eller prøveperiode starter her før godkjenning og tjenesten er på plass.")}</p>
  </div></footer>;
}
export function Intro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <section className="page-intro"><div className="container"><div className="eyebrow"><Leaf />{eyebrow}</div><h1>{title}</h1><p>{description}</p></div></section>;
}
export function Heading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="section-heading"><div className="eyebrow">{eyebrow}</div><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}
export function Availability() {
  const { t } = useLanguage();
  return <p className="availability-note">{t("We are preparing DailyPeers for launch. Peer matching, automatic calls and Paddle checkout are not activated yet. You can create an account now; no payment is taken and no trial begins.", "Vi forbereder lanseringen av DailyPeers. Vennematching, automatiske samtaler og Paddle-betaling er ikke aktivert ennå. Du kan opprette en konto nå. Ingen betaling tas, og ingen prøveperiode starter.")}</p>;
}
export function CTA() {
  const { t } = useLanguage();
  return <section className="cta-band"><h2>{t("A familiar voice. A little more to look forward to.", "En kjent stemme. Litt mer å glede seg til.")}</h2><p>{t("A daily conversation, at a time that feels right for you. No app needed.", "En daglig samtale, når det passer for deg. Du trenger ingen app.")}</p><Button variant="secondary" size="lg" asChild><Link to="/signup">{t("Start your 14-day free trial", "Prøv gratis i 14 dager")} <ArrowRight /></Link></Button><p className="trial-note">{t("14 days free at launch. Cancel anytime. Checkout is not available yet.", "14 dager gratis ved lansering. Si opp når som helst. Betaling er ikke tilgjengelig ennå.")}</p></section>;
}
export function Steps() {
  const { t } = useLanguage();
  const steps = [
    { icon: UserPlus, title: t("Tell us a little about you", "Fortell litt om deg selv"), text: t("Choose your area and a comfortable call time. Family can help, with your agreement.", "Velg området ditt og et tidspunkt som passer. Familien kan hjelpe, hvis du ønsker det.") },
    { icon: Users, title: t("Meet your familiar circle", "Bli kjent med en liten vennekrets"), text: t("The software matches you with 1–3 consenting local peers. Familiar people, not a new crowd every day.", "Programvaren finner 1–3 lokale samtalevenner som også ønsker kontakt. Kjente mennesker, ikke en ny gruppe hver dag.") },
    { icon: Phone, title: t("Simply answer the phone", "Bare svar på telefonen"), text: t("DailyPeers schedules and places the daily group call at the agreed time. No app to download.", "DailyPeers planlegger og ringer den daglige gruppesamtalen til avtalt tid. Du trenger ikke laste ned en app.") },
  ];
  return <div className="steps-grid">{steps.map((s, i) => <div className="step" key={s.title}><div className="step-icon"><s.icon size={32} strokeWidth={2.5} /></div><span className="step-number">{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></div>)}</div>;
}
export function Checks({ items }: { items: string[] }) { return <ul className="check-list">{items.map(item => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul>; }
export function WarmImage({ walk = false }: { walk?: boolean }) {
  const { t } = useLanguage();
  return <img className="editorial-image" src={walk ? images.walk : images.phone} loading="lazy" width="1200" height="800" alt={walk ? t("Two older friends walking together in a sunny park", "To eldre venner går sammen i en solfylt park") : t("An older adult enjoying a phone conversation at home", "En eldre person koser seg med en telefonsamtale hjemme")} />;
}
export function FamilyBlock() {
  const { t } = useLanguage();
  return <div className="editorial-grid"><WarmImage walk /><div className="editorial-copy"><div className="eyebrow"><Heart />{t("For the people you love", "For dem du er glad i")}</div><h2 className="editorial-title">{t("A helping hand. Their own rhythm.", "En hjelpende hånd. Deres egen rytme.")}</h2><p>{t("Help your loved one choose a call time and set up their account. They decide whether to join, and what they want to share.", "Hjelp den du er glad i med å velge samtaletid og opprette en konto. De bestemmer selv om de vil delta, og hva de vil dele.")}</p><Checks items={[t("Family can help with setup and payment", "Familien kan hjelpe med oppsett og betaling"), t("No app needed for the person answering", "Den som svarer, trenger ingen app"), t("Optional check-ins only with consent", "Frivillige innsjekkinger, bare med samtykke")]} /><Button variant="outline" asChild><Link to="/for-families">{t("DailyPeers for families", "DailyPeers for familien")} <ArrowRight /></Link></Button></div></div>;
}
export function FeatureGrid() {
  const { t } = useLanguage();
  const features = [
    [Phone, "A daily phone call", "En daglig telefonsamtale", "The software places your group call at the time you choose.", "Programvaren ringer gruppen til tidspunktet du velger."],
    [Users, "1–3 familiar peers", "1–3 kjente samtalevenner", "A small local circle, matched for everyday companionship. Peers never receive your phone number.", "En liten lokal vennekrets for hyggelige hverdagssamtaler. Andre deltakere får aldri telefonnummeret ditt."],
    [Smile, "No app needed", "Ingen app nødvendig", "Use your usual phone. When it rings, just answer.", "Bruk din vanlige telefon. Når den ringer, er det bare å svare."],
    [UserPlus, "Family support", "Hjelp fra familien", "Family can help with setup, payment and the dashboard, with your agreement.", "Familien kan hjelpe med oppsett, betaling og oversikt, hvis du ønsker det."],
    [Heart, "Optional wellbeing check-ins", "Frivillige innsjekkinger", "On Plus, share how your day feels only if you consent. This is not health monitoring.", "Med Plus kan du fortelle hvordan dagen føles, hvis du samtykker. Dette er ikke helseovervåking."],
    [Footprints, "A little inspiration", "Litt inspirasjon", "Plus offers optional activity ideas. Any meeting is member-chosen, not organised or supervised by DailyPeers.", "Plus gir frivillige aktivitetsideer. Deltakerne velger selv eventuelle møter. DailyPeers arrangerer eller fører ikke tilsyn."],
  ] as const;
  return <div className="feature-grid">{features.map(([Icon, en, nb, desc, descNb]) => <article className="feature-item" key={en}><Icon size={36} strokeWidth={2.5} aria-hidden="true" /><h3>{t(en, nb)}</h3><p>{t(desc, descNb)}</p></article>)}</div>;
}
export function ServiceClarity() {
  const { t } = useLanguage();
  return <section className="section section-soft"><div className="container"><Heading eyebrow={t("Clear from the start", "Tydelig fra starten")} title={t("Companionship, without confusion.", "Hyggelig kontakt, uten misforståelser.")} /><Checks items={[
    t("Not a dating or romantic matching service.", "Ikke en datingtjeneste eller romantisk matching."),
    t("Not a medical, health-monitoring or emergency service. In an emergency, call your local emergency number (112 in the EU).", "Ikke en medisinsk tjeneste, helseovervåking eller nødhjelp. Ved en nødsituasjon: ring ditt lokale nødnummer (112 i EU)."),
    t("Calls go only to consenting members, at their agreed time. No unsolicited sales calls or telemarketing.", "Vi ringer bare deltakere som har samtykket, til avtalt tid. Ingen uønskede salgssamtaler eller telefonsalg."),
    t("In-person meetups are optional and member-chosen. DailyPeers does not organise, supervise, ticket or take payment for them. Not a marketplace or booking service.", "Fysiske møter er frivillige og velges av deltakerne. DailyPeers arrangerer ikke, fører ikke tilsyn og selger ikke billetter. Dette er ingen markedsplass eller bestillingstjeneste."),
  ]} /></div></section>;
}
const featureTranslations: Record<string, string> = { "Automatic daily group call": "Automatisk daglig gruppesamtale", "1–3 familiar local peers": "1–3 kjente lokale samtalevenner", "Your chosen call time": "Tidspunktet du velger", "No app needed": "Ingen app nødvendig", "Family setup and dashboard": "Familieoppsett og oversikt", "Everything in Basis": "Alt i Basis", "Optional wellbeing check-ins with consent": "Frivillige innsjekkinger med samtykke", "Activity and outing ideas": "Ideer til aktiviteter og utflukter", "Suggestions only — no bookings": "Bare forslag – ingen bestillinger" };
export function Pricing({ preview = false }: { preview?: boolean }) {
  const { t } = useLanguage();
  const [annual, setAnnual] = useState(false); const [currency, setCurrency] = useState("EUR"); const symbol = currency === "EUR" ? "€" : "$";
  return <><div className="pricing-controls"><div className="segmented" role="group" aria-label={t("Billing period", "Betalingsperiode")}><Button variant="ghost" className={!annual ? "selected" : ""} aria-pressed={!annual} onClick={() => setAnnual(false)}>{t("Monthly", "Månedlig")}</Button><Button variant="ghost" className={annual ? "selected" : ""} aria-pressed={annual} onClick={() => setAnnual(true)}>{t("Yearly", "Årlig")}</Button></div><span>{t("2 months free with yearly", "2 måneder gratis med årsbetaling")}</span><select className="currency-select" aria-label={t("Currency", "Valuta")} value={currency} onChange={e => setCurrency(e.target.value)}><option value="EUR">EUR €</option><option value="USD">USD $</option></select></div>
    <div className="pricing-grid">{plans.map((plan, i) => <article className={`price-card ${i === 1 ? "featured" : ""}`} key={plan.name}><h3>{plan.name}</h3><p>{t(plan.description, i === 0 ? "En kjent stemme, hver dag." : "Flere måter å holde kontakten på.")}</p><div className="price">{symbol}{annual ? annualPrice(plan.monthly) : plan.monthly}<small> / {annual ? t("year", "år") : t("month", "måned")}</small></div><p className="billing-note">{t("14 days free, then renews until cancelled.", "14 dager gratis, deretter fornyes abonnementet til du sier opp.")}</p><Checks items={plan.features.map(f => t(f, featureTranslations[f] ?? f))} /><Button variant={i === 1 ? "default" : "outline"} className="w-full" asChild><Link to="/signup" search={{ plan: plan.name === "Plus" ? "plus" : "basis", period: annual ? "yearly" : "monthly", currency: currency === "USD" ? "USD" : "EUR" }}>{t("Start your 14-day free trial", "Prøv gratis i 14 dager")} <ArrowRight /></Link></Button></article>)}</div>
    <p className="pricing-fineprint">{t("Payment details are requested at Paddle checkout. After 14 days, your subscription starts unless you cancel. Applicable taxes may be added at checkout. Payments are securely processed by Paddle.com, the Merchant of Record. Cancel anytime.", "Du oppgir betalingsinformasjon hos Paddle. Etter 14 dager starter abonnementet hvis du ikke sier opp. Gjeldende avgifter kan legges til ved betaling. Paddle.com er juridisk selger og behandler betalingen sikkert. Si opp når som helst.")}</p><Availability />{preview && <div className="section-link"><Button variant="link" asChild><Link to="/pricing">{t("Compare plans", "Sammenlign abonnementene")} <ArrowRight /></Link></Button></div>}</>;
}
export function Comparison() {
  const { t } = useLanguage();
  const rows = [[t("Daily calls and familiar peers", "Daglige samtaler og kjente venner"), true, true], [t("No app needed", "Ingen app nødvendig"), true, true], [t("Family setup and dashboard", "Familieoppsett og oversikt"), true, true], [t("Optional wellbeing check-ins", "Frivillige innsjekkinger"), false, true], [t("Activity ideas (not bookings)", "Aktivitetsideer (ikke bestillinger)"), false, true]] as const;
  return <div className="comparison"><table><caption>{t("Basis and Plus at a glance", "Basis og Plus på et øyeblikk")}</caption><thead><tr><th scope="col">{t("Feature", "Innhold")}</th><th scope="col">Basis</th><th scope="col">Plus</th></tr></thead><tbody>{rows.map(([f, b, p]) => <tr key={f}><th scope="row">{f}</th>{[b, p].map((v, i) => <td key={i}>{v ? <Check aria-label={t("Included", "Inkludert")} /> : <span aria-label={t("Not included", "Ikke inkludert")}>—</span>}</td>)}</tr>)}</tbody></table></div>;
}
export function FAQ() {
  const { t } = useLanguage();
  const items = [
    ["How does the free trial work?", "Hvordan fungerer prøveperioden?", "At launch, first-time subscribers get 14 days free. You provide payment details at Paddle checkout. Then the named monthly or yearly subscription starts unless you cancel. Cancel before the trial ends to avoid a charge. Paddle processes payments. Checkout is not yet activated here, so creating an account now does not start a trial.", "Ved lansering får nye abonnenter 14 dager gratis. Du oppgir betalingsinformasjon hos Paddle. Deretter starter abonnementet du har valgt, med mindre du sier opp. Si opp før prøveperioden er over for å unngå betaling. Paddle behandler betalingen. Betaling er ikke aktivert her ennå, så en ny konto starter ikke en prøveperiode."],
    ["Do I need an app?", "Trenger jeg en app?", "No. The person joining the calls only needs to answer their usual phone. Family can help with the website, setup and payment.", "Nei. Den som deltar i samtalene, trenger bare å svare på sin vanlige telefon. Familien kan hjelpe med nettsiden, oppsett og betaling."],
    ["Who will I speak with?", "Hvem snakker jeg med?", "The software is designed to match you with 1–3 familiar local peers who have also agreed to join. We do not promise availability in any particular city.", "Programvaren er laget for å finne 1–3 kjente lokale samtalevenner som også har sagt ja til å delta. Vi lover ikke tilgjengelighet i en bestemt by."],
    ["Can family help?", "Kan familien hjelpe?", "Yes, with the member’s agreement. Family may set up, purchase and manage the subscription. Sharing wellbeing answers always requires the member’s consent.", "Ja, hvis deltakeren ønsker det. Familien kan opprette, kjøpe og administrere abonnementet. Deling av svar om hvordan dagen føles, krever alltid samtykke."],
    ["Are calls recorded?", "Blir samtaler tatt opp?", "No. Calls are not recorded, and peers never receive your phone number.", "Nei. Samtaler tas ikke opp, og andre deltakere får aldri telefonnummeret ditt."],
    ["Can I cancel?", "Kan jeg si opp?", "Yes. Cancel anytime through the Paddle portal when available, a receipt link, our support email or contact form, or paddle.net. Cancellation stops the next renewal. Paid access continues until the current period ends; a refund ends access.", "Ja. Si opp når som helst via Paddle-portalen når den er tilgjengelig, lenken i kvitteringen, e-post til kundestøtte, kontaktskjemaet eller paddle.net. Oppsigelse stopper neste fornyelse. Betalt tilgang varer ut perioden. Refusjon avslutter tilgangen."],
  ];
  return <div className="faq">{items.map(([q, qNb, a, aNb]) => <details key={q}><summary>{t(q ?? "", qNb ?? "")}</summary><p>{t(a ?? "", aNb ?? "")}</p></details>)}</div>;
}
