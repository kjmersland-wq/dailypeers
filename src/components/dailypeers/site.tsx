import { useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { polarCheckoutUrl } from "@/lib/polar";
import {
  ArrowRight,
  Heart,
  Phone,
  Users,
  Menu,
  X,
  Check,
  ShieldCheck,
  Clock,
  Leaf,
  CalendarDays,
  Footprints,
  Brain,
  Smile,
  UserPlus,
  Quote,
  Play,
  Contrast,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { plans, annualPrice, priceIdFor, type Currency } from "@/lib/dailypeers";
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
          </nav>
          <div className="header-actions">
            <Button variant="ghost" asChild className="login-link">
              <Link to="/login">Log in</Link>
            </Button>
            <Button asChild>
              <Link to="/signup">
                Get started <ArrowRight />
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
      <main>{children}</main>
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
              <Link to="/login">Log in</Link>
              <Link to="/dashboard">Your dashboard</Link>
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
            <ShieldCheck size={13} /> Payments securely processed by Polar.sh (Merchant of Record)
          </span>
          <Button variant="ghost" size="sm" aria-pressed={contrast} onClick={onContrast}>
            <Contrast />
            {contrast ? "Standard contrast" : "Increase contrast"}
          </Button>
          <span className="flex items-center gap-2">
            <Heart size={13} /> Built around people, not technology.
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
      <h2>Your brighter day can start with a simple hello.</h2>
      <p>Whether it’s for you or someone you love, we’d be delighted to help you take the first step.</p>
      <Button variant="secondary" size="lg" asChild>
        <Link to="/signup">
          Start your 14-day free trial <ArrowRight />
        </Link>
      </Button>
      <div className="trial-note">
        <ShieldCheck /> Simple subscriptions via Polar.sh. Cancel anytime.
      </div>
    </section>
  );
}
const steps = [
  {
    icon: Users,
    title: "Meet your people",
    text: "We match you with 1–3 local peers who share your interests. Familiar faces, not a new stranger every day.",
  },
  {
    icon: Phone,
    title: "Answer the phone",
    text: "Choose a time that suits you. We call you and your peers automatically. Just pick up and say hello.",
  },
  {
    icon: Heart,
    title: "Let friendship grow",
    text: "A few minutes of conversation. A shared laugh. Maybe a walk together. Small moments that make a big difference.",
  },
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
          You can’t always be there.
          <br />A familiar voice can.
        </h2>
        <p>
          Give your parent something to look forward to each day — a real conversation with someone
          who understands their world.
        </p>
        <Checks
          items={[
            "Set things up together, in a few simple steps",
            "Pay for their subscription, with love",
            "Stay connected without taking over",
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
  {
    icon: Users,
    title: "Familiar, local peers",
    text: "A small circle of 1–3 people nearby. The same voices, so conversations can become friendships.",
  },
  {
    icon: Phone,
    title: "Calls that come to you",
    text: "A short daily phone call at an agreed time. No downloads, passwords or technology to learn.",
  },
  {
    icon: Smile,
    title: "Gentle wellbeing check-ins",
    text: "With Plus, make space to talk about sleep, mood and movement. Everyday encouragement, not medical monitoring.",
  },
  {
    icon: Footprints,
    title: "More little adventures",
    text: "Easy walks, Tai Chi, healthy meals and brain training — suggestions for things you can enjoy together.",
  },
  {
    icon: CalendarDays,
    title: "Something to look forward to",
    text: "With Plus, discover local events and outings, with simple details about where to go and what to expect.",
  },
  {
    icon: UserPlus,
    title: "Family, in the loop",
    text: "Let a family member help with setup and payment. Plus brings family members into your circle.",
  },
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
              {(() => {
                const url = polarCheckoutUrl(plan.name, annual, currency as Currency);
                return url ? (
                  <a href={url}>
                    Start your free trial <ArrowRight />
                  </a>
                ) : (
                  <Link to="/contact">
                    Start your free trial <ArrowRight />
                  </Link>
                );
              })()}
            </Button>
          </article>
        ))}
      </div>
      <p className="pricing-fineprint">
        14 days to try it. No pressure. A family member can pay for you.
        <br />
        Your free trial and subscription billing are handled securely by Polar.sh (Merchant of
        Record). Cancel anytime.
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
  ["1–3 fixed local peers", true, true],
  ["Automatic daily phone calls", true, true],
  ["Your preferred call time", true, true],
  ["Peer profiles and pictures", true, true],
  ["Family payment option", true, true],
  ["Gentle wellbeing check-ins", false, true],
  ["Shared activity suggestions", false, true],
  ["Local events and outings", false, true],
  ["Walking guides", false, true],
  ["Add family members", false, true],
];
export function Comparison() {
  return (
    <div className="comparison">
      <table>
        <caption className="sr-only">Compare Basis and Plus</caption>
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
        [
          "Do I need a smartphone or an app?",
          "No. DailyPeers is designed around ordinary phone calls. You only need a phone that can receive a call, and a little time to talk.",
        ],
        [
          "Will I speak to the same people?",
          "Yes. Your circle is made up of 1–3 fixed local peers, so you can get to know each other rather than start over every day.",
        ],
        [
          "Can I set this up for my parent?",
          "Absolutely. Families can help with setup, choose a subscription and pay on behalf of their parent. Always involve your parent and make sure they want to take part.",
        ],
        [
          "How does the free trial work?",
          "The planned subscription includes 14 days to try DailyPeers. This website is currently a preview: no payment is taken and no calls are activated.",
        ],
        [
          "How does annual billing work?",
          "Pay for ten months and enjoy twelve: Basis is €190 / $190 per year and Plus is €290 / $290 per year. Annual plans are billed once per year.",
        ],
        [
          "Is DailyPeers a medical or emergency service?",
          "No. DailyPeers is for companionship and gentle everyday encouragement. It is not a medical service, emergency response system or substitute for professional care.",
        ],
      ].map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
export function Home() {
  return (
    <Site>
      <section className="hero">
        <img
          className="hero-image"
          src={images.phone}
          alt="A smiling silver-haired woman enjoying a phone conversation at home"
          fetchPriority="high"
        />
        <div className="container hero-content">
          <div className="eyebrow">
            <Leaf />
            Real people. Real conversations.
          </div>
          <h1>DailyPeers</h1>
          <p className="hero-title">
            A little connection.
            <br />
            <em>A brighter every day.</em>
          </p>
          <p className="hero-description">
            Daily conversations with local peers.
            <br />
            The system calls you. All you do is answer.
            <br />
            Because no one should feel alone.
          </p>
          <div className="hero-buttons">
            <Button size="lg" variant="hero" asChild>
              <Link to="/signup">
                Find your daily connection <ArrowRight />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/how-it-works">
                <Play size={15} /> See how it works
              </Link>
            </Button>
          </div>
          <div className="trial-note">
            <ShieldCheck />
            14-day free trial <span>·</span> No app needed <span>·</span> Cancel anytime
          </div>
        </div>
        <div className="call-note">
          <div className="call-note-icon">
            <Phone size={20} />
          </div>
          <div>
            <strong>A familiar voice, right on time.</strong>
            <span>A small call. A meaningful connection.</span>
          </div>
        </div>
      </section>
      <section className="benefit-strip" aria-label="DailyPeers benefits">
        <div className="container benefit-inner">
          {[
            { icon: Users, text: "1–3 familiar local peers" },
            { icon: Phone, text: "Automatic daily calls" },
            { icon: Clock, text: "At a time that suits you" },
            { icon: Heart, text: "No app. Just answer." },
          ].map((b) => (
            <div className="benefit-item" key={b.text}>
              <b.icon strokeWidth={1.6} />
              {b.text}
            </div>
          ))}
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <Heading
            eyebrow="Just between us"
            title="Does any of this sound familiar?"
            description="No right or wrong answers. Just a moment to think about what would make your days a little brighter."
          />
          <div className="quote-grid">
            {[
              "Do the days sometimes feel a little quieter than you’d like?",
              "Would it be nice to share the small things — the weather, the news, a good memory?",
              "What would it mean to know someone friendly will call, every day?",
            ].map((q) => (
              <div className="quote" key={q}>
                <Smile size={22} />
                <blockquote>{q}</blockquote>
              </div>
            ))}
          </div>
          <p className="pricing-fineprint">
            If you nodded even once, you’re in good company. That’s exactly why we’re here.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Heading
            eyebrow="Simple by design"
            title="Good company. Without the complications."
            description="A familiar voice can change the whole day. We make finding one easy."
          />
          <Steps />
          <div className="section-link">
            <Button variant="link" asChild>
              <Link to="/how-it-works">
                A closer look at how it works <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <FamilyBlock />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Heading
            eyebrow="The little things that matter"
            title="Connection that goes beyond hello."
            description="Thoughtfully designed to make everyday life a little richer."
          />
          <FeatureGrid />
        </div>
      </section>
      <section className="section section-sage">
        <div className="container">
          <Heading
            eyebrow="Everyday possibilities"
            title="The moments we’re here for."
            description="A glimpse of what a little daily connection can mean. Illustrative stories, not customer testimonials."
          />
          <div className="quote-grid">
            {[
              {
                quote: "“It’s lovely to have someone to tell the little things to.”",
                name: "A conversation to look forward to",
              },
              {
                quote: "“We started with a phone call. Now we have a favourite walking route.”",
                name: "A friendship close to home",
              },
              {
                quote: "“Knowing Mum has someone to talk to would mean the world.”",
                name: "Peace of mind for a family",
              },
            ].map((q) => (
              <div className="quote" key={q.name}>
                <Quote size={22} />
                <blockquote>{q.quote}</blockquote>
                <p>{q.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Heading
            eyebrow="A small investment in belonging"
            title="Simple plans. Meaningful connection."
            description="Choose what feels right. Every plan starts with a 14-day free trial."
          />
          <Pricing preview />
        </div>
      </section>
      <CTA />
    </Site>
  );
}
