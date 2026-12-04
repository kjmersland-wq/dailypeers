import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Check, Phone, Smile, Heart, Sun, Moon, UserPlus, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Site, Availability } from "./site";
import { useLanguage } from "./language";
import { plans, annualPrice, type Currency } from "@/lib/dailypeers";
import { canProceed, paddlePortalUrl } from "@/lib/paddle";
import { legalConfig } from "@/lib/operator";
const safeRedirect = (r?: string) => (r && r.startsWith("/") && !r.startsWith("//") ? r : "/dashboard");
export function Account({ signup = false, redirect, initialPlan = "basis", initialPeriod = "monthly", initialCurrency = "EUR", recovery = false }: { signup?: boolean; redirect?: string | undefined; initialPlan?: "basis" | "plus"; initialPeriod?: "monthly" | "yearly"; initialCurrency?: Currency; recovery?: boolean }) {
  const navigate = useNavigate(); const { t } = useLanguage();
  const [message, setMessage] = useState(""); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const [accepted, setAccepted] = useState(false); const [showPassword, setShowPassword] = useState(false);
  const [plan, setPlan] = useState(initialPlan); const [period, setPeriod] = useState(initialPeriod); const [currency, setCurrency] = useState(initialCurrency);
  const target = safeRedirect(redirect); const selected = plans.find(p => p.name.toLowerCase() === plan) ?? plans[0];
  const price = selected ? (period === "yearly" ? annualPrice(selected.monthly) : selected.monthly) : 19;
  useEffect(() => {
    if (recovery) return;
    supabase.auth.getUser().then(({ data }) => { if (!data.user) return; const stored = sessionStorage.getItem("dp-after-login"); sessionStorage.removeItem("dp-after-login"); navigate({ href: safeRedirect(stored ?? target), replace: true }); });
  }, [navigate, target, recovery]);
  const google = async () => {
    if (signup && !canProceed(accepted, busy)) return;
    setError(""); setBusy(true); sessionStorage.setItem("dp-after-login", target);
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin + "/login" });
    setBusy(false);
    if (result.error) setError(t("Google sign-in didn’t work. Please try again or use your email.", "Google-innlogging virket ikke. Prøv igjen eller bruk e-post."));
    else if (!result.redirected) navigate({ href: target, replace: true });
  };
  const forgot = async (email: string) => {
    setError(""); if (!email) return setError(t("Type your email address above first.", "Skriv inn e-postadressen ovenfor først."));
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + "/login?recover=true" });
    if (resetError) return setError(t("We could not send a reset link. Please try again.", "Vi kunne ikke sende en lenke. Prøv igjen."));
    setMessage(t("If that email has an account, a reset link is on its way.", "Hvis e-postadressen har en konto, er en lenke for nytt passord på vei."));
  };
  return <Site><div className="auth-layout"><div className="eyebrow"><Heart />{t("Your daily connection", "Din daglige kontakt")}</div>
    <h1>{recovery ? t("Choose a new password.", "Velg et nytt passord.") : signup ? t("A good day starts here.", "En god dag starter her.") : t("Welcome back.", "Velkommen tilbake.")}</h1>
    <p>{signup ? t("Choose a plan and create your account. Family can help, with the member’s agreement.", "Velg et abonnement og opprett kontoen din. Familien kan hjelpe, hvis deltakeren ønsker det.") : recovery ? t("Enter a new password with at least 8 characters.", "Skriv et nytt passord med minst 8 tegn.") : t("Sign in with Google or your email address.", "Logg inn med Google eller e-postadressen din.")}</p>
    {signup && <div className="signup-plan"><div className="form-field"><label htmlFor="chosen-plan">{t("Your plan", "Ditt abonnement")}</label><select id="chosen-plan" value={plan} onChange={e => setPlan(e.target.value === "plus" ? "plus" : "basis")}><option value="basis">Basis</option><option value="plus">Plus</option></select></div><div className="form-field"><label htmlFor="chosen-period">{t("Billing period", "Betalingsperiode")}</label><select id="chosen-period" value={period} onChange={e => setPeriod(e.target.value === "yearly" ? "yearly" : "monthly")}><option value="monthly">{t("Monthly", "Månedlig")}</option><option value="yearly">{t("Yearly", "Årlig")}</option></select></div><div className="form-field"><label htmlFor="chosen-currency">{t("Currency", "Valuta")}</label><select id="chosen-currency" value={currency} onChange={e => setCurrency(e.target.value === "USD" ? "USD" : "EUR")}><option value="EUR">EUR €</option><option value="USD">USD $</option></select></div>
      <p><strong>{selected?.name} · {t("14 days free at launch", "14 dager gratis ved lansering")}</strong><br />{t("Then", "Deretter")} {currency === "EUR" ? "€" : "$"}{price} / {period === "yearly" ? t("year", "år") : t("month", "måned")}. {t("Renews until cancelled. Applicable taxes may be added at checkout. Payment details are requested by Paddle.com, the Merchant of Record. Cancel before the trial ends to avoid a charge.", "Fornyes til du sier opp. Gjeldende avgifter kan legges til ved betaling. Paddle.com er juridisk selger og ber om betalingsinformasjon. Si opp før prøveperioden er over for å unngå betaling.")}</p><Availability />
      <div className="policy-acceptance"><input id="accept-policies" type="checkbox" name="policies" form="account-form" checked={accepted} required onChange={e => setAccepted(e.target.checked)} /><label htmlFor="accept-policies">{t("I agree to the", "Jeg godtar")} <Link to="/terms">{t("Terms of Service", "bruksvilkårene")}</Link>, <Link to="/privacy">{t("Privacy Policy", "personvernerklæringen")}</Link> {t("and", "og")} <Link to="/refund">{t("Refund Policy", "vilkårene for angrerett og refusjon")}</Link>.</label></div>
    </div>}
    {!recovery && <><Button type="button" variant="outline" size="lg" className="w-full mt-6" disabled={busy || (signup && !accepted)} onClick={google}>{t("Continue with Google", "Fortsett med Google")}</Button><p className="mt-4 text-center">{t("or use your email", "eller bruk e-post")}</p></>}
    <form id="account-form" onSubmit={async e => {
      e.preventDefault(); if (signup && !canProceed(accepted, busy)) return;
      const f = new FormData(e.currentTarget); const email = String(f.get("email") ?? "").trim(); const password = String(f.get("password") ?? "");
      setError(""); setMessage(""); setBusy(true);
      try {
        if (recovery) { const { error: err } = await supabase.auth.updateUser({ password }); if (err) setError(t("We could not update your password. Request a new reset link or try again.", "Vi kunne ikke oppdatere passordet. Be om en ny lenke eller prøv igjen.")); else setMessage(t("Your password has been updated. You can now log in.", "Passordet er oppdatert. Du kan nå logge inn.")); }
        else if (signup) {
          const { data, error: err } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin + "/login", data: { full_name: String(f.get("name") ?? "").trim(), policies_accepted_at: new Date().toISOString(), policy_version: "2026-12-04", selected_plan: plan, selected_period: period, selected_currency: currency } } });
          if (err) setError(t("We couldn’t create your account. Check your details and try again. If you already have an account, log in.", "Vi kunne ikke opprette kontoen. Kontroller opplysningene og prøv igjen. Hvis du har en konto, logg inn."));
          else if (data.session) navigate({ href: target, replace: true });
          else setMessage(t("Almost there — check your inbox and confirm your email using the link. Then log in here. No payment has been taken and no trial has started.", "Nesten ferdig – sjekk innboksen og bekreft e-postadressen med lenken. Logg deretter inn her. Ingen betaling er tatt, og ingen prøveperiode har startet."));
        } else { const { error: err } = await supabase.auth.signInWithPassword({ email, password }); if (err) setError(t("That email and password don’t match. Please try again.", "E-post og passord stemmer ikke. Prøv igjen.")); else navigate({ href: target, replace: true }); }
      } catch { setError(t("We couldn’t connect. Please try again.", "Vi fikk ikke kontakt. Prøv igjen.")); } finally { setBusy(false); }
    }}>
      {signup && <div className="form-field"><label htmlFor="name">{t("Your full name", "Ditt fulle navn")}</label><input id="name" name="name" autoComplete="name" required maxLength={100} /></div>}
      {!recovery && <div className="form-field"><label htmlFor="email">{t("Email address", "E-postadresse")}</label><input id="email" name="email" type="email" autoComplete="email" required /></div>}
      <div className="form-field"><label htmlFor="password">{t("Password", "Passord")}</label><div className="password-field"><input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete={signup || recovery ? "new-password" : "current-password"} minLength={8} required aria-describedby="password-hint" /><Button type="button" variant="outline" size="icon" aria-label={showPassword ? t("Hide password", "Skjul passord") : t("Show password", "Vis passord")} aria-pressed={showPassword} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff /> : <Eye />}</Button></div><p id="password-hint">{t("At least 8 characters.", "Minst 8 tegn.")}</p>
        {!signup && !recovery && <Button type="button" variant="link" onClick={e => { const input = e.currentTarget.form?.elements.namedItem("email"); void forgot(input instanceof HTMLInputElement ? input.value.trim() : ""); }}>{t("Forgot password?", "Glemt passord?")}</Button>}
      </div>
      {error && <p className="field-error" role="alert">{error}</p>}{message && <p className="form-message" role="status">{message}</p>}
      <Button type="submit" size="lg" className="w-full" disabled={busy || (signup && !accepted)}>{busy ? t("Please wait…", "Vent litt…") : recovery ? t("Save new password", "Lagre nytt passord") : signup ? t("Create my account", "Opprett kontoen min") : t("Log in", "Logg inn")} <ArrowRight /></Button>
    </form>
    <p className="auth-links">{signup ? <>{t("Already have an account?", "Har du allerede en konto?")} <Link to="/login" search={{ redirect }}>{t("Log in", "Logg inn")}</Link></> : <>{t("New to DailyPeers?", "Ny hos DailyPeers?")} <Link to="/signup" search={{ redirect }}>{t("Get started", "Kom i gang")}</Link></>}</p>
  </div></Site>;
}
function ManageSubscription() {
  const { t } = useLanguage();
  return <section className="dashboard-panel"><h2>{t("Subscription", "Abonnement")}</h2><p>{t("No active subscription. Paddle checkout and the customer portal are not connected yet.", "Ingen aktivt abonnement. Paddle-betaling og kundeportalen er ikke koblet til ennå.")}</p>{paddlePortalUrl ? <Button asChild variant="outline"><a href={paddlePortalUrl}>{t("Manage subscription", "Administrer abonnement")}</a></Button> : <Button variant="outline" disabled>{t("Manage subscription — not available yet", "Administrer abonnement – ikke tilgjengelig ennå")}</Button>}<p>{t("For cancellation or refund help:", "For hjelp med oppsigelse eller refusjon:")} <Link to="/contact">{t("contact form", "kontaktskjema")}</Link>, <a href={`mailto:${legalConfig.SUPPORT_EMAIL}`}>{legalConfig.SUPPORT_EMAIL}</a> {t("or", "eller")} <a href={legalConfig.PADDLE_BUYER_SUPPORT}>paddle.net</a>.</p></section>;
}
export function Dashboard() {
  const [editing, setEditing] = useState(false);
  const [time, setTime] = useState("10:00");
  const [savedTime, setSavedTime] = useState("10:00");
  const [mood, setMood] = useState("");
  const [event, setEvent] = useState(false);
  const [family, setFamily] = useState(false);
  const [members, setMembers] = useState<string[]>([]);
  const [name, setName] = useState("");
  return (
    <Site>
      <div className="container dashboard">
        <div className="dashboard-title">
          <div>
            <div className="eyebrow">Family dashboard</div>
            <h1>A little closer, every day.</h1>
            <p className="text-muted-foreground mt-3">A look at Margaret’s daily circle.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => setFamily(!family)}>
              <UserPlus /> Add family member
            </Button>
            <Button asChild><Link to="/my-day">My daily tools <ArrowRight /></Link></Button>
            <SignOutButton />
          </div>
        </div>
        <div className="preview-notice">
          Your account is real; the circle, schedule, check-ins and activities below are examples. Changes last only while this page is open. No calls, invitations, trials or subscriptions are activated.
        </div>
        {family && (
          <form
            className="dashboard-panel"
            onSubmit={(e) => {
              e.preventDefault();
              if (name.trim()) {
                setMembers([...members, name.trim()]);
                setName("");
                setFamily(false);
              }
            }}
          >
            <div className="form-field">
              <label htmlFor="member">Family member’s name</label>
              <input
                id="member"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Full name"
              />
            </div>
            <Button type="submit">
              Add to sample circle <Check />
            </Button>
          </form>
        )}
        {members.length > 0 && (
          <p role="status" className="form-message">
            Sample family circle: {members.join(", ")}
          </p>
        )}
        <ManageSubscription />
        <div className="dashboard-grid">
          <div>
            <section className="dashboard-panel">
              <h2>Margaret’s familiar voices</h2>
              {[
                { name: "Elizabeth", initial: "E", detail: "Enjoys gardening & a good book" },
                { name: "George", initial: "G", detail: "Loves walking & local history" },
              ].map((p) => (
                <div className="peer-row" key={p.name}>
                  <div className="peer-avatar">{p.initial}</div>
                  <div>
                    <strong>{p.name}</strong>
                    <p>{p.detail}</p>
                  </div>
                  <span className="peer-status">Local peer</span>
                </div>
              ))}
            </section>
            <section className="dashboard-panel">
              <h2>A little wellbeing check-in</h2>
              <p className="text-muted-foreground mb-5 text-sm">
                How are you feeling today, Margaret?
              </p>
              <div className="wellbeing">
                {[
                  { text: "Feeling good", icon: Sun },
                  { text: "Doing okay", icon: Smile },
                  { text: "A quiet day", icon: Moon },
                ].map((m) => (
                  <Button
                    variant="outline"
                    className={mood === m.text ? "selected" : ""}
                    key={m.text}
                    aria-pressed={mood === m.text}
                    onClick={() => setMood(m.text)}
                  >
                    <m.icon />
                    {m.text}
                  </Button>
                ))}
              </div>
              {mood && (
                <p role="status" className="form-message">
                  Sample check-in noted: {mood.toLowerCase()}.
                </p>
              )}
            </section>
          </div>
          <div>
            <section className="dashboard-panel">
              <h2 className="flex items-center gap-2">
                <Phone size={19} /> Your daily call
              </h2>
              <p className="schedule-time">{savedTime}</p>
              <p className="text-muted-foreground text-sm mb-5">Every day · Your local time</p>
              {editing ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSavedTime(time);
                    setEditing(false);
                  }}
                >
                  <div className="form-field">
                    <label htmlFor="call-time">Preferred call time</label>
                    <input
                      id="call-time"
                      type="time"
                      required
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                    />
                  </div>
                  <Button type="submit">
                    Save sample schedule <Check />
                  </Button>
                </form>
              ) : (
                <Button variant="outline" onClick={() => setEditing(true)}>
                  Change call time
                </Button>
              )}
            </section>
            <section className="dashboard-panel">
              <h2 className="flex items-center gap-2">
                <CalendarDays size={19} /> Something to look forward to
              </h2>
              <h3 className="text-base font-medium">A gentle walk & a cup of tea</h3>
              <p className="text-muted-foreground text-sm mt-2 mb-4">
                An idea for you and your peers.
              </p>
              <Button variant="link" onClick={() => setEvent(!event)}>
                {event ? "Hide details" : "See outing details"} <ArrowRight />
              </Button>
              {event && (
                <div className="event-details">
                  <strong>Sample outing · Riverside park</strong>
                  <p className="mt-2">
                    Meet at the main park entrance at 11:00 on Saturday. Enjoy a 20-minute level
                    walk, followed by tea at a nearby café.
                  </p>
                  <p className="mt-2">
                    Example only — no event is booked. Local addresses will appear when the service
                    is connected.
                  </p>
                </div>
              )}
            </section>
            <SubscriptionPanel />
          </div>
        </div>
      </div>
    </Site>
  );
}

function SignOutButton() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  return (
    <Button
      variant="ghost"
      onClick={async () => {
        await queryClient.cancelQueries();
        queryClient.clear();
        await supabase.auth.signOut();
        navigate({ to: "/login", replace: true });
      }}
    >
      Log out
    </Button>
  );
}
function SubscriptionPanel() {
  return (
    <section className="dashboard-panel">
      <h2>Subscriptions at launch</h2>
      <p className="text-muted-foreground text-sm">
        No subscription or trial is active through this site. Basis and Plus are planned subscriptions;
        payments will be available only when the digital plans are ready and a payment provider has approved the product. Peer phone calls are not included in these plans.
      </p>
      <p className="text-muted-foreground text-sm mt-3">
        Questions? Use our <Link to="/contact" className="underline">contact form</Link>.
      </p>
      <Button variant="link" asChild>
        <Link to="/pricing">See planned subscriptions <ArrowRight /></Link>
      </Button>
    </section>
  );
}
