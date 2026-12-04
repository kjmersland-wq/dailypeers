import { useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowRight,
  Heart,
  Phone,
  Users,
  Menu,
  X,
  Check,
  ShieldCheck,
  Leaf,
  CalendarDays,
  Footprints,
  Smile,
  UserPlus,
  Contrast,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { plans, annualPrice } from "@/lib/dailypeers";
import phoneAsset from "@/assets/phone.asset.json";
import walkAsset from "@/assets/walk.asset.json";
export const images = { phone: phoneAsset.url, walk: walkAsset.url };
const navigation = [
  { to: "/how-it-works", label: "How it works" },
  { to: "/features", label: "Features" },
  { to: "/pricing", label: "Pricing" },
  { to: "/for-families", label: "For families" },
  { to: "/about", label: "Our story" },
] as const;
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="DailyPeers home">
      <img src="/favicon.svg" alt="" />
      DailyPeers
    </Link>
  );
}
export function Site({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [contrast, setContrast] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className={contrast ? "high-contrast" : ""}>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav aria-label="Main navigation" className={`nav-links ${open ? "mobile-open" : ""}`}>
            {navigation.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className={`nav-link ${pathname === n.to ? "active" : ""}`}
              >
                {n.label}
              </Link>
            ))}
            <Link to="/login" className="nav-link lg:hidden" onClick={() => setOpen(false)}>Log in</Link>
          </nav>
          <div className="header-actions">
            <Button variant="ghost" asChild className="login-link">
              <Link to="/login">Log in</Link>
            </Button>
            <Button asChild>
              <Link to="/signup">
                Create account <ArrowRight />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="menu-toggle"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </header>
      <main>
        <div className="border-b border-border bg-secondary text-secondary-foreground">
          <div className="container flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3 text-sm">
            <p><strong>Free early access</strong> · Digital tools are available. Paid subscriptions and peer calling are not active.</p>
            <Button variant="link" size="sm" asChild>
              <Link to="/how-it-works">What’s available <ArrowRight /></Link>
            </Button>
          </div>
        </div>
        {children}
      </main>
      <Footer contrast={contrast} onContrast={() => setContrast(!contrast)} />
    </div>
  );
}
function Footer({ contrast, onContrast }: { contrast: boolean; onContrast: () => void }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>
              A familiar voice. A brighter day.
              <br />
              Real connection, made simple.
            </p>
          </div>
          <div>
            <h3>Discover DailyPeers</h3>
            <div className="footer-links">
              <Link to="/how-it-works">How it works</Link>
              <Link to="/features">Features</Link>
              <Link to="/pricing">Pricing</Link>
            </div>
          </div>
          <div>
            <h3>Made for people</h3>
            <div className="footer-links">
              <Link to="/for-families">For families</Link>
              <Link to="/about">Our story</Link>
              <Link to="/signup">Get started</Link>
            </div>
          </div>
          <div>
            <h3>Your DailyPeers</h3>
            <div className="footer-links">
              <Link to="/">My day</Link>
              <Link to="/login">Log in</Link>
              <Link to="/dashboard">Family dashboard preview</Link>
              <a href="mailto:support@dailypeers.com">support@dailypeers.com</a>
              <span>English · International</span>
            </div>
          </div>
        </div>
        <nav className="legal-links" aria-label="Legal">
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
          <Link to="/refund">Refund Policy</Link>
          <Link to="/legal">Legal / Impressum</Link>
        </nav>
        <div className="footer-bottom">
          <span>© 2026 DailyPeers. A little connection, every day.</span>
          <span className="flex items-center gap-2">
            <ShieldCheck size={13} /> Free early access · No payments collected
          </span>
          <Button variant="ghost" size="sm" aria-pressed={contrast} onClick={onContrast}>
            <Contrast />
            {contrast ? "Standard contrast" : "Increase contrast"}
          </Button>
          <span className="flex items-center gap-2">
            <Heart size={13} /> Simple digital tools. People first.
          </span>
        </div>
      </div>
    </footer>
  );
}
export function Intro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <div className="eyebrow">
          <Leaf />
          {eyebrow}
        </div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
export function Heading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
export function CTA() {
  return (
    <section className="cta-band">
      <h2>A little space for a brighter day.</h2>
      <p>A daily plan, a thought to keep, something small to look forward to. All at your own pace.</p>
      <Button variant="secondary" size="lg" asChild>
        <Link to="/">
          Open DailyPeers <ArrowRight />
        </Link>
      </Button>
      <div className="trial-note">
        <ShieldCheck /> Free early access. No account or payment required for the daily tools.
      </div>
    </section>
  );
}
const steps = [
  { icon: CalendarDays, title: "Make a little plan", text: "Choose your date and add the little things you would like to do. Tick them off at your own pace." },
  { icon: Smile, title: "Find a little inspiration", text: "Explore gentle ideas for movement, connection, time at home and reflection. Add an idea to your day." },
  { icon: Heart, title: "Keep a thought", text: "Write a memory or a few lines about your day. Your journal and routines stay in this browser, under your control." },
];
export function Steps() {
  return (
    <div className="steps-grid">
      {steps.map((s, i) => (
        <div className="step" key={s.title}>
          <div className="step-icon">
            <s.icon size={27} strokeWidth={1.5} />
          </div>
          <span className="step-number">{i + 1}</span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </div>
      ))}
    </div>
  );
}
export function Checks({ items }: { items: string[] }) {
  return (
    <ul className="check-list">
      {items.map((item) => (
        <li key={item}>
          <Check />
          {item}
        </li>
      ))}
    </ul>
  );
}
export function FamilyBlock() {
  return (
    <div className="editorial-grid">
      <img
        className="editorial-image"
        src={images.walk}
        alt="Two older friends enjoying a sunny walk in their local park"
        loading="lazy"
      />
      <div className="editorial-copy">
        <div className="eyebrow">
          <Heart />
          For the people you love
        </div>
        <h2 className="editorial-title">
          A little helping hand.
          <br />Room for their own rhythm.
        </h2>
        <p>
          Sit down together to make a small plan, find an activity or keep a favourite memory. Their choices and privacy come first.
        </p>
        <Checks
          items={[
            "Explore the daily tools together",
            "Choose activities that feel comfortable",
            "No automatic sharing of personal notes",
          ]}
        />
        <Button variant="outline" asChild>
          <Link to="/for-families">
            Discover DailyPeers for families <ArrowRight />
          </Link>
        </Button>
      </div>
    </div>
  );
}
const features = [
  { icon: CalendarDays, title: "A day at your pace", text: "Add personal moments, choose a date and mark things complete. Your planner saves on this device." },
  { icon: Heart, title: "A journal of your own", text: "Keep a memory or thought and revisit earlier entries. Notes are not automatically shared with anyone." },
  { icon: Footprints, title: "A little inspiration", text: "A library of everyday activity ideas, from fresh air and favourite songs to a hello to someone you know." },
  { icon: Smile, title: "Familiar routines", text: "Keep the small things you like to repeat and add them to a chosen day." },
  { icon: ShieldCheck, title: "Your notes, your control", text: "Export or restore a local backup, or delete your notes. Current tools do not sync to your account." },
  { icon: UserPlus, title: "Family tools, planned", text: "Family sharing and multi-device sync are future Plus features. They are not available in early access." },
];
export function FeatureGrid() {
  return (
    <div className="feature-grid">
      {features.map((f) => (
        <article className="feature-item" key={f.title}>
          <f.icon size={28} strokeWidth={1.5} />
          <h3>{f.title}</h3>
          <p>{f.text}</p>
        </article>
      ))}
    </div>
  );
}
export function Pricing({ preview = false }: { preview?: boolean }) {
  const [annual, setAnnual] = useState(false);
  const [currency, setCurrency] = useState("EUR");
  const symbol = currency === "EUR" ? "€" : "$";
  return (
    <>
      <div className="pricing-controls">
        <div className="segmented" aria-label="Billing period">
          <Button
            variant="ghost"
            className={!annual ? "selected" : ""}
            aria-pressed={!annual}
            onClick={() => setAnnual(false)}
          >
            Monthly
          </Button>
          <Button
            variant="ghost"
            className={annual ? "selected" : ""}
            aria-pressed={annual}
            onClick={() => setAnnual(true)}
          >
            Yearly
          </Button>
        </div>
        <span className="discount-label">2 months free with yearly</span>
        <select
          className="currency-select"
          aria-label="Currency"
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
        >
          <option value="EUR">EUR €</option>
          <option value="USD">USD $</option>
        </select>
      </div>
      <div className="pricing-grid">
        {plans.map((plan, i) => (
          <article className={`price-card ${i === 1 ? "featured" : ""}`} key={plan.name}>
            {i === 1 && <span className="plan-label">A little more connection</span>}
            <h3>{plan.name}</h3>
            <p className="price-description">{plan.description}</p>
            <p className="text-sm text-muted-foreground mt-2">Planned paid plan · Free early access today</p>
            <div className="price">
              {symbol}
              {annual ? annualPrice(plan.monthly) : plan.monthly}
              <small> / {annual ? "year" : "month"}</small>
            </div>
            <p className="billing-note">
              {annual
                ? `Equivalent to ${symbol}${(annualPrice(plan.monthly) / 12).toFixed(2)} per month · billed yearly`
                : "Billed monthly. Cancel anytime."}
            </p>
            <Checks items={plan.features} />
            <Button variant={i === 1 ? "default" : "outline"} className="w-full" asChild>
              <Link to="/contact">
                Ask about {plan.name} <ArrowRight />
              </Link>
            </Button>
          </article>
        ))}
      </div>
      <p className="pricing-fineprint">
        Planned terms: 14 days free for first-time subscribers, then automatic monthly or yearly renewal. Cancel before the trial ends to avoid a charge.
        <br />
        Paid subscriptions are not available. The daily planner, journal, routines and activity library are free during early access. Plus sharing and sync are not yet available.
      </p>
      {preview && (
        <div className="section-link">
          <Button variant="link" asChild>
            <Link to="/pricing">
              Explore plans and frequently asked questions <ArrowRight />
            </Link>
          </Button>
        </div>
      )}
    </>
  );
}
const comparison: [string, boolean, boolean][] = [
  ["Daily planner", true, true],
  ["Personal journal", true, true],
  ["Activity library", true, true],
  ["Daily routines", true, true],
  ["Local backup and restore", true, true],
  ["Family sharing (not yet available)", false, true],
  ["Multi-device sync (not yet available)", false, true],
  ["Shared planning (not yet available)", false, true],
];
export function Comparison() {
  return (
    <div className="comparison">
      <table>
        <caption className="sr-only">Compare planned Basis and Plus digital subscriptions</caption>
        <thead>
          <tr>
            <th scope="col">Feature</th>
            <th scope="col">Basis</th>
            <th scope="col">Plus</th>
          </tr>
        </thead>
        <tbody>
          {comparison.map(([f, b, p]) => (
            <tr key={f}>
              <th scope="row">{f}</th>
              {[b, p].map((v, i) => (
                <td key={i}>
                  {v ? <Check aria-label="Included" /> : <span aria-label="Not included">—</span>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export function FAQ() {
  return (
    <div className="faq">
      {[
        ["What can I use today?", "The daily planner, journal, activity library, routines and local backup tools work now, free of charge. You can also create an account and contact support. No payment is required."],
        ["Where are my notes saved?", "Your plans, journal and routines stay in this browser on this device. They are not synced to your account or shared with family. Export a backup to keep a separate copy; clearing browser data may remove your saved notes."],
        ["Can my family see my journal?", "Not automatically. You decide what to share. Family sharing and account sync are future features, not available today."],
        ["Can I subscribe or start a trial now?", "Not yet. Paid plans are proposed for launch. First-time subscribers are intended to receive 14 days free, with the total price and first billing date shown before purchase. No trial starts when you use the free tools or create an account."],
        ["What are the planned annual prices?", "Basis is €190 / $190 yearly and Plus is €290 / $290 yearly: twelve months for the price of ten. At launch, paid plans will renew automatically unless cancelled. Applicable taxes will be shown before purchase."],
        ["Does DailyPeers connect phone calls?", "Not today. The original idea of automatic conversations with local peers remains a separate future concept. It is not provided by these digital tools and is not included in the proposed Basis or Plus digital subscriptions."],
        ["Is this medical advice or a care service?", "No. DailyPeers offers everyday planning, reflection and activity ideas. It does not provide medical advice, monitoring, therapy or emergency assistance. Choose activities that are safe for you and seek professional advice when needed."],
      ].map(([q, a]) => (
        <details key={q}><summary>{q}</summary><p>{a}</p></details>
      ))}
    </div>
  );
}
