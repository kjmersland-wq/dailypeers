import { useState } from "react";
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
export function Account({ signup = false }: { signup?: boolean }) {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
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
            ? "Make room for a little more friendship."
            : "A little connection is waiting for you."}
        </p>
        <div className="preview-notice">
          Website preview — accounts, payments and phone calls are not active yet. You can explore a
          sample family dashboard.
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            navigate({ to: "/dashboard" });
          }}
        >
          {signup && (
            <>
              <div className="form-field">
                <label htmlFor="name">Your full name</label>
                <input id="name" name="name" autoComplete="name" required placeholder="Full name" />
              </div>
              <div className="form-field">
                <label htmlFor="for">Who is DailyPeers for?</label>
                <select id="for">
                  <option>My parent or someone I care for</option>
                  <option>Myself</option>
                </select>
              </div>
            </>
          )}
          <div className="form-field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
            />
          </div>
          <div className="form-field">
            <div className="flex items-center justify-between">
              <label htmlFor="password">Password</label>
              {!signup && (
                <Button
                  type="button"
                  variant="link"
                  size="sm"
                  onClick={() =>
                    setMessage(
                      "Password reset will be available when real accounts are enabled. No email has been sent.",
                    )
                  }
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
          {signup && (
            <div className="form-field">
              <label htmlFor="plan">Preferred subscription</label>
              <select id="plan">
                <option>Basis — €19 / $19 per month</option>
                <option>Plus — €29 / $29 per month</option>
              </select>
            </div>
          )}
          {message && (
            <p className="form-message" role="status">
              {message}
            </p>
          )}
          <Button type="submit" size="lg" className="w-full">
            Explore the dashboard preview <ArrowRight />
          </Button>
        </form>
        <p className="auth-links">
          {signup ? (
            <>
              Already have an account? <Link to="/login">Log in</Link>
            </>
          ) : (
            <>
              New to DailyPeers? <Link to="/signup">Get started</Link>
            </>
          )}
        </p>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Older adults don’t need an account to answer a call.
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
          <Button variant="outline" onClick={() => setFamily(!family)}>
            <UserPlus /> Add family member
          </Button>
        </div>
        <div className="preview-notice">
          Sample dashboard · All people and activities are examples. Changes last only while this
          page is open. No calls or invitations are sent.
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
            <section className="dashboard-panel">
              <h2>Your subscription</h2>
              <p>Plus · €29 / month</p>
              <p className="text-muted-foreground text-sm mt-2">Sample plan · No payment taken</p>
              <Button variant="link" asChild>
                <Link to="/pricing">
                  Compare subscriptions <ArrowRight />
                </Link>
              </Button>
            </section>
          </div>
        </div>
      </div>
    </Site>
  );
}
