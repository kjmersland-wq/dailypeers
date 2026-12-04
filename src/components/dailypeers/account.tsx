import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Phone,
  Smile,
  Heart,
  Sun,
  Moon,
  UserPlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Site } from "./site";
const safeRedirect = (r?: string) => (r && r.startsWith("/") && !r.startsWith("//") ? r : "/dashboard");
export function Account({ signup = false, redirect }: { signup?: boolean; redirect?: string | undefined }) {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const target = safeRedirect(redirect);
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) return;
      const stored = sessionStorage.getItem("dp-after-login");
      sessionStorage.removeItem("dp-after-login");
      navigate({ href: safeRedirect(stored ?? target), replace: true });
    });
  }, [navigate, target]);
  const google = async () => {
    setError("");
    sessionStorage.setItem("dp-after-login", target);
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin + "/login" });
    if (result.error) setError("Google sign-in didn't work. Please try again or use your email.");
    else if (!result.redirected) navigate({ href: target, replace: true });
  };
  const forgot = async (email: string) => {
    setError("");
    if (!email) return setError("Type your email address above first.");
    await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + "/login" });
    setMessage("If that email has an account, a reset link is on its way.");
  };
  return (
    <Site>
      <div className="auth-layout">
        <div className="eyebrow">
          <Heart />
          Your daily connection
        </div>
        <h1>{signup ? "A good day starts here." : "Welcome back."}</h1>
        <p className="text-muted-foreground">
          {signup
            ? "Create a free account. Daily tools are available without an account; your device-local notes are not synced."
            : "Sign in to explore your DailyPeers account and sample dashboard."}
        </p>
        <Button type="button" variant="outline" size="lg" className="w-full mt-6" onClick={google}>
          Continue with Google
        </Button>
        <p className="mt-4 text-center text-sm text-muted-foreground">or use your email</p>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const email = String(f.get("email") ?? "").trim();
            const password = String(f.get("password") ?? "");
            setError("");
            setMessage("");
            setBusy(true);
            if (signup) {
              const { data, error: err } = await supabase.auth.signUp({
                email,
                password,
                options: {
                  emailRedirectTo: window.location.origin + "/login",
                  data: { full_name: String(f.get("name") ?? "").trim() },
                },
              });
              setBusy(false);
              if (err) return setError(err.message);
              if (data.session) return navigate({ href: target, replace: true });
              setMessage("Almost there — please check your inbox and click the link to confirm your email. Then log in here.");
            } else {
              const { error: err } = await supabase.auth.signInWithPassword({ email, password });
              setBusy(false);
              if (err) return setError("That email and password don't match. Please try again.");
              navigate({ href: target, replace: true });
            }
          }}
        >
          {signup && (
            <div className="form-field">
              <label htmlFor="name">Your full name</label>
              <input id="name" name="name" autoComplete="name" required maxLength={100} placeholder="Full name" />
            </div>
          )}
          <div className="form-field">
            <label htmlFor="email">Email address</label>
            <input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
          </div>
          <div className="form-field">
            <div className="flex items-center justify-between">
              <label htmlFor="password">Password</label>
              {!signup && (
                <Button
                  type="button"
                  variant="link"
                  size="sm"
                  onClick={(e) => {
                    const input = e.currentTarget.form?.elements.namedItem("email") as HTMLInputElement | null;
                    void forgot(input?.value.trim() ?? "");
                  }}
                >
                  Forgot password?
                </Button>
              )}
            </div>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete={signup ? "new-password" : "current-password"}
              minLength={8}
              required
              placeholder="At least 8 characters"
            />
          </div>
          {error && <p className="field-error" role="alert">{error}</p>}
          {message && <p className="form-message" role="status">{message}</p>}
          <Button type="submit" size="lg" className="w-full" disabled={busy}>
            {signup ? "Create my account" : "Log in"} <ArrowRight />
          </Button>
        </form>
        <p className="auth-links">
          {signup ? (
            <>
              Already have an account? <Link to="/login" search={{ redirect }}>Log in</Link>
            </>
          ) : (
            <>
              New to DailyPeers? <Link to="/signup" search={{ redirect }}>Get started</Link>
            </>
          )}
        </p>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Creating an account does not start a trial, activate calls or sync your local journal. By creating an account, you agree to our terms.
        </p>
        <p className="auth-links">
          <Link to="/terms">Terms of Service</Link> · <Link to="/privacy">Privacy Policy</Link>
        </p>
      </div>
    </Site>
  );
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
            <Button asChild><Link to="/">My daily tools <ArrowRight /></Link></Button>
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
