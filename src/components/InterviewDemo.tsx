import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { candidates, type Candidate } from "@/data/candidates";
import { interviewTurn } from "@/lib/interview.functions";
import { Scorecard, type Feedback } from "@/components/Scorecard";

type Msg = { role: "user" | "assistant"; content: string };

export function InterviewDemo() {
  const run = useServerFn(interviewTurn);
  const [candidate, setCandidate] = useState<Candidate>(candidates[0]!);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [started, setStarted] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  const answered = messages.filter((m) => m.role === "user").length;

  async function start(next: Candidate) {
    setCandidate(next);
    setMessages([]);
    setFeedback(null);
    setStarted(true);
    setBusy(true);
    const res = await run({ data: { candidate: next, messages: [] } });
    setMessages([{ role: "assistant", content: res.reply }]);
    setBusy(false);
  }

  async function send() {
    const text = input.trim();
    if (!text || busy || feedback) return;
    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setBusy(true);
    const res = await run({ data: { candidate, messages: next } });
    setMessages([...next, { role: "assistant", content: res.reply }]);
    if (res.done && "feedback" in res && res.feedback) setFeedback(res.feedback as Feedback);
    setBusy(false);
  }

  return (
    <section id="interview" className="relative border-t border-border py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-primary-glow">
          Live demo
        </p>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-5xl">
          Sit the interview. Get judged.
        </h2>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Pick a cohort graduate. The agent reads their mission history, asks at least eight
          grounded questions, follows up on weak answers, then issues a scorecard.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[300px_1fr]">
          {/* Candidate picker */}
          <div className="space-y-3">
            {candidates.map((c) => {
              const active = c.id === candidate.id;
              return (
                <button
                  key={c.id}
                  onClick={() => start(c)}
                  className={`glass-panel w-full rounded-xl p-4 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                    active && started ? "border-primary/60" : ""
                  }`}
                >
                  <p className="font-display text-sm font-semibold">{c.member.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {c.member.jobRole} · {c.member.yearsExperience}y
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {c.commitDays}/31 days · {c.missionsFirstTry} first-try
                  </p>
                </button>
              );
            })}
          </div>

          {/* Terminal-style interview panel */}
          <div className="glass-panel overflow-hidden rounded-2xl">
            <div className="flex items-center justify-between border-b border-border px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-ember/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-teal/70" />
                <span className="ml-3 font-mono text-xs text-muted-foreground">
                  interviewx://session/{candidate.id}
                </span>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {Math.min(answered, 8)}/8 answered
              </span>
            </div>

            <div ref={logRef} className="h-[430px] space-y-4 overflow-y-auto px-5 py-6">
              {!started && (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="max-w-sm text-sm text-muted-foreground">
                    Select a candidate to begin. The interviewer only asks about days that
                    appear in their real mission log.
                  </p>
                  <button
                    onClick={() => start(candidate)}
                    className="glow-ring mt-6 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.04]"
                  >
                    Begin interview
                  </button>
                </div>
              )}

              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    m.role === "assistant"
                      ? "bg-secondary text-foreground"
                      : "ml-auto bg-primary/20 text-foreground"
                  }`}
                >
                  <p className="mb-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {m.role === "assistant" ? "Interviewer" : candidate.member.name}
                  </p>
                  {m.content}
                </div>
              ))}

              {busy && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary-glow" />
                  thinking…
                </div>
              )}
            </div>

            {started && !feedback && (
              <div className="flex items-center gap-3 border-t border-border px-5 py-4">
                <span className="font-mono text-sm text-primary-glow">›</span>
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") send();
                  }}
                  placeholder="Type your answer…"
                  disabled={busy}
                  className="flex-1 bg-transparent font-mono text-sm outline-none placeholder:text-muted-foreground disabled:opacity-50"
                />
                <button
                  onClick={send}
                  disabled={busy || input.trim() === ""}
                  className="rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground transition-opacity disabled:opacity-40"
                >
                  Send
                </button>
              </div>
            )}
          </div>
        </div>

        {feedback && <Scorecard feedback={feedback} candidateName={candidate.member.name} />}
      </div>
    </section>
  );
}
